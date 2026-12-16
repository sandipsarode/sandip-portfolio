"use client";

import Image, { getImageProps } from "next/image";
import { useEffect, useRef, useState } from "react";
import type { MotionValue } from "motion/react";

// The portrait, drawn with WebGL so it turns in 3D with the pointer: each pixel
// is shifted by how near it is (from the depth map), so the nose and beard move
// more than the ears and shoulders. The plain <Image> underneath is what loads
// first, carries the alt text, and stays visible if WebGL isn't available.

const VERTEX = `
attribute vec2 aPos;
varying vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`;

const FRAGMENT = `
precision mediump float;
uniform sampler2D uImage;
uniform sampler2D uDepth;
uniform vec2 uMouse;
uniform float uStrength;
varying vec2 vUv;
void main() {
  // A few refinement steps keep near features from smearing over far ones.
  vec2 uv = vUv;
  for (int i = 0; i < 4; i++) {
    float d = texture2D(uDepth, uv).r;
    uv = vUv - uMouse * (d - 0.45) * uStrength;
  }
  // Clamp so the shoulders, cut at the bottom edge, never open a gap there.
  gl_FragColor = texture2D(uImage, clamp(uv, 0.0, 1.0));
}`;

function loadImage(src: string) {
  return new Promise<HTMLImageElement>((resolve, reject) => {
    const img = new window.Image();
    img.decoding = "async";
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

function compile(gl: WebGLRenderingContext, type: number, source: string) {
  const shader = gl.createShader(type)!;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(shader) ?? "shader");
  return shader;
}

function texture(gl: WebGLRenderingContext, unit: number, img: HTMLImageElement) {
  const tex = gl.createTexture();
  gl.activeTexture(gl.TEXTURE0 + unit);
  gl.bindTexture(gl.TEXTURE_2D, tex);
  // Non-power-of-two images: clamp and no mipmaps (WebGL 1 rules).
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
}

export default function DepthPortrait({
  src,
  depthSrc,
  alt,
  width,
  height,
  mx,
  my,
  strength = 0.034,
  sizes,
  className = "",
}: {
  src: string;
  depthSrc: string;
  alt: string;
  width: number;
  height: number;
  /** Pointer position, -1 (left/top) to 1 (right/bottom), already smoothed. */
  mx: MotionValue<number>;
  my: MotionValue<number>;
  /** How far the nearest pixels move, as a fraction of the image width. */
  strength?: number;
  sizes: string;
  className?: string;
}) {
  const imgRef = useRef<HTMLImageElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false);

  // The depth map only needs to be small; let next/image resize it.
  const depthUrl = getImageProps({ src: depthSrc, alt: "", width: 512, height: Math.round((512 * height) / width) })
    .props.src;

  useEffect(() => {
    const canvas = canvasRef.current;
    const imgEl = imgRef.current;
    if (!canvas || !imgEl) return;
    const gl = canvas.getContext("webgl", { premultipliedAlpha: true, alpha: true, antialias: false });
    if (!gl) return; // no WebGL: the static image stays

    let cancelled = false;
    let frame = 0;
    const cleanups: (() => void)[] = [];

    const waitForImg = () =>
      imgEl.complete && imgEl.naturalWidth
        ? Promise.resolve()
        : new Promise<void>((resolve) => imgEl.addEventListener("load", () => resolve(), { once: true }));

    (async () => {
      await waitForImg();
      // Reuse the exact file the <img> already downloaded (right size, cached).
      const [colour, depth] = await Promise.all([loadImage(imgEl.currentSrc || imgEl.src), loadImage(depthUrl)]);
      if (cancelled) return;

      const program = gl.createProgram()!;
      gl.attachShader(program, compile(gl, gl.VERTEX_SHADER, VERTEX));
      gl.attachShader(program, compile(gl, gl.FRAGMENT_SHADER, FRAGMENT));
      gl.linkProgram(program);
      gl.useProgram(program);

      const buf = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
      const aPos = gl.getAttribLocation(program, "aPos");
      gl.enableVertexAttribArray(aPos);
      gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
      gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
      texture(gl, 0, colour);
      texture(gl, 1, depth);
      gl.uniform1i(gl.getUniformLocation(program, "uImage"), 0);
      gl.uniform1i(gl.getUniformLocation(program, "uDepth"), 1);
      gl.uniform1f(gl.getUniformLocation(program, "uStrength"), strength);
      const uMouse = gl.getUniformLocation(program, "uMouse");

      const draw = () => {
        frame = 0;
        // Pointer right → near features shift right; WebGL's y axis points up.
        // Vertical movement is damped: heads turn side to side more than they nod.
        gl.uniform2f(uMouse, mx.get(), -my.get() * 0.6);
        gl.clearColor(0, 0, 0, 0);
        gl.clear(gl.COLOR_BUFFER_BIT);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      };
      const schedule = () => {
        if (!frame) frame = requestAnimationFrame(draw);
      };

      const resize = () => {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = Math.round(canvas.clientWidth * dpr);
        canvas.height = Math.round(canvas.clientHeight * dpr);
        gl.viewport(0, 0, canvas.width, canvas.height);
        schedule();
      };
      const ro = new ResizeObserver(resize);
      ro.observe(canvas);
      resize();

      cleanups.push(mx.on("change", schedule), my.on("change", schedule), () => ro.disconnect());
      draw();
      setReady(true);
    })().catch(() => {
      // Any failure (shader, image load) leaves the static image in place.
    });

    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
      cleanups.forEach((fn) => fn());
    };
  }, [depthUrl, mx, my, strength]);

  return (
    <div className={`relative ${className}`} style={{ aspectRatio: `${width} / ${height}` }}>
      <Image
        ref={imgRef}
        src={src}
        alt={alt}
        width={width}
        height={height}
        preload
        fetchPriority="high"
        quality={85}
        sizes={sizes}
        className={`absolute inset-0 h-full w-full transition-opacity duration-300 ${ready ? "opacity-0" : "opacity-100"}`}
      />
      <canvas
        ref={canvasRef}
        aria-hidden
        className={`absolute inset-0 h-full w-full transition-opacity duration-300 ${ready ? "opacity-100" : "opacity-0"}`}
      />
    </div>
  );
}

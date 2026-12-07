import fs from "node:fs";
import path from "node:path";
import Image from "next/image";
import { imageSize as sizeOf } from "image-size";

// Reads an image's size from /public once and caches it, so the file read stays
// out of the prerender (Cache Components flags uncached file reads).
async function getImageSize(src: string): Promise<{ width: number; height: number } | null> {
  "use cache";
  const file = path.join(process.cwd(), "public", src);
  if (!fs.existsSync(file)) return null;
  try {
    const d = sizeOf(fs.readFileSync(file));
    return d.width && d.height ? { width: d.width, height: d.height } : null;
  } catch {
    return null;
  }
}

// Shows a Figma export from /public. If the file isn't there yet, shows a
// placeholder naming the Figma frame to export, so the page still looks finished.
export default async function ScreenImage({
  src,
  alt,
  frame,
  caption,
  tall = false,
  mobile = false,
  link = true,
  priority = false,
  className = "",
}: {
  src: string;
  alt: string;
  frame: string;
  caption?: string;
  tall?: boolean;
  /** A phone screen: shown at phone width inside a taller frame instead of stretched. */
  mobile?: boolean;
  /** Link the image to its full-size file. Turn off when it already sits inside a link. */
  link?: boolean;
  priority?: boolean;
  className?: string;
}) {
  const dims = await getImageSize(src);
  const exists = dims !== null;

  // Images wider than the frame (diagrams, covers) show whole at their own shape;
  // cropping would cut off their edges. Taller images crop from the top as before.
  const frameRatio = mobile ? 4 / 5 : tall ? 16 / 11 : 16 / 10;
  const wide = !mobile && dims !== null && dims.width / dims.height > frameRatio * 1.02;
  const aspect = wide ? "" : mobile ? "aspect-[4/5]" : tall ? "aspect-[16/11]" : "aspect-[16/10]";
  const imageClass = mobile
    ? "mx-auto mt-6 h-auto w-[min(56%,300px)] rounded-xl border border-line shadow-2xl"
    : wide
      ? "h-auto w-full"
      : "h-full w-full object-cover object-top";

  const Wrapper = link ? "a" : "div";
  const wrapperProps = link
    ? { href: src, target: "_blank", rel: "noreferrer", "aria-label": `Open full image: ${alt}` }
    : {};

  return (
    <figure className={className}>
      <div className={`group relative overflow-hidden rounded-2xl border border-line bg-ink-2 ${aspect}`}>
        {exists && dims ? (
          <Wrapper {...wrapperProps}>
            <Image
              src={src}
              alt={alt}
              width={dims.width}
              height={dims.height}
              priority={priority}
              sizes={mobile ? "300px" : "(min-width: 1024px) 960px, 100vw"}
              className={`${imageClass} transition duration-500 group-hover:scale-[1.015]`}
            />
            {link && (tall || mobile) && !wide && (
              <span className="absolute bottom-3 right-3 rounded-full bg-ink/80 px-3 py-1 text-xs text-fg opacity-0 backdrop-blur transition group-hover:opacity-100">
                Open full screen ↗
              </span>
            )}
          </Wrapper>
        ) : (
          <div className="flex h-full flex-col items-center justify-center gap-2 p-6 text-center">
            <span className="rounded-full border border-dashed border-line px-3 py-1 font-mono text-xs text-dim">
              Figma export pending
            </span>
            <span className="text-sm text-muted">{frame}</span>
            <span className="font-mono text-xs text-dim">public{src}</span>
          </div>
        )}
      </div>
      {caption && <figcaption className="mt-3 text-sm text-muted">{caption}</figcaption>}
    </figure>
  );
}

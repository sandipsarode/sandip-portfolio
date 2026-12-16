"use client";

import Image, { type ImageProps } from "next/image";
import { useState } from "react";

// next/image with a skeleton shimmer (.sk in globals.css) that shows until the
// picture has loaded, then goes away (so it never keeps animating behind an
// image with transparent parts). For screenshots and mockups. `fill` images
// sit in their own positioned frame; sized ones get a relative wrapper.
export default function ShimmerImage({ dark = false, onLoad, ...props }: ImageProps & { dark?: boolean }) {
  const [loaded, setLoaded] = useState(false);
  const shimmer = !loaded && (
    <span aria-hidden className={`sk ${dark ? "sk-dark" : ""} pointer-events-none absolute inset-0 rounded-none`} />
  );
  const image = (
    // eslint-disable-next-line jsx-a11y/alt-text -- alt is passed through in props
    <Image
      {...props}
      onLoad={(e) => {
        setLoaded(true);
        onLoad?.(e);
      }}
    />
  );
  if (props.fill)
    return (
      <>
        {shimmer}
        {image}
      </>
    );
  return (
    <span className="relative block">
      {shimmer}
      {image}
    </span>
  );
}

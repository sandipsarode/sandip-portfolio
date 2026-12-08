import fs from "node:fs";
import path from "node:path";
import { imageSize as sizeOf } from "image-size";

// Reads an image's size from /public once and caches it, so the file read stays
// out of the prerender (Cache Components flags uncached file reads).
// Restart the dev server after replacing an image with one of a different size.
export async function getImageSize(src: string): Promise<{ width: number; height: number } | null> {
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

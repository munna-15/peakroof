import fs from "node:fs";
import path from "node:path";

/** Every raster format the site accepts. Drop a file in /public with any of these extensions. */
const EXTS = ["jpg", "jpeg", "png", "webp", "avif", "gif"];

/**
 * Finds the real file for a slot. "images/hero-left.webp" also matches
 * hero-left.webp, hero-left.webp, HERO-LEFT.JPEG and so on.
 * Returns the path relative to /public, or null when nothing is there yet.
 */
export function resolveImage(src: string): string | null {
  const publicDir = path.join(process.cwd(), "public");
  const dir = path.dirname(src);
  const stem = path
    .basename(src)
    .replace(/\.[^./]+$/, "")
    .toLowerCase();
  let files: string[];
  try {
    files = fs.readdirSync(path.join(publicDir, dir));
  } catch {
    return null;
  }
  const hit = files.find((f) => {
    const ext = path.extname(f).slice(1).toLowerCase();
    return (
      EXTS.includes(ext) &&
      path.basename(f, path.extname(f)).toLowerCase() === stem
    );
  });
  return hit ? `${dir === "." ? "" : dir + "/"}${hit}` : null;
}

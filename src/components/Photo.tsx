import Image from "next/image";
import { resolveImage } from "@/lib/images";

interface Props {
  /** Path relative to /public, e.g. "images/hero-left.webp" */
  src: string;
  alt: string;
  /** Hint shown on the empty box in development only */
  spec?: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
  /** Tone of the empty box: "light" on white sections, "dark" on blue sections */
  tone?: "light" | "dark";
}

/** Shows the photo when the file exists in /public (any of jpg, jpeg, png, webp, avif, gif). Otherwise an empty box that keeps the layout intact. */
export default function Photo({
  src,
  alt,
  spec,
  className = "",
  sizes = "100vw",
  priority = false,
  tone = "light",
}: Props) {
  const pos = /\b(absolute|fixed)\b/.test(className) ? "" : "relative";
  const found = resolveImage(src);
  if (found) {
    return (
      <div className={`${pos} overflow-hidden ${className}`}>
        <Image
          src={`/${found}`}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover"
        />
      </div>
    );
  }
  const dev = process.env.NODE_ENV !== "production";
  return (
    <div
      role="img"
      aria-label={alt || "Image placeholder"}
      className={`${pos} overflow-hidden ${tone === "dark" ? "bg-white/10" : "bg-mist-200"} ${className}`}
    >
      {dev && (
        <div className="absolute inset-0 grid place-items-center p-3 text-center">
          <span
            className={`text-xs leading-snug ${tone === "dark" ? "text-white/60" : "text-ink-700/60"}`}
          >
            <code className="block break-all">{src}</code>
            {spec}
          </span>
        </div>
      )}
    </div>
  );
}

import { resolveImage } from "../data/assets";

/** Renders a bundled/uploaded/remote image, or a neutral placeholder when there isn't one. */
export default function Picture({ src, alt = "", className = "" }) {
  const url = resolveImage(src);
  if (!url) {
    return (
      <div
        role="img"
        aria-label={alt || "No image"}
        className={`flex items-center justify-center bg-surface-2 text-5xl font-black text-fg/10 ${className}`}
      >
        {(alt || "?").trim().charAt(0).toUpperCase()}
      </div>
    );
  }
  return <img src={url} alt={alt} loading="lazy" className={className} />;
}

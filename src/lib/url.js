/** Only http(s) links and same-site paths may be used as hrefs. */
export function safeHref(value) {
  if (typeof value !== "string") return "";
  const v = value.trim();
  if (/^https?:\/\//i.test(v)) return v;
  if (v.startsWith("/") && !v.startsWith("//")) return v;
  return "";
}

/** Same as safeHref, plus image data URIs (used for uploaded pictures). */
export function safeImageSrc(value) {
  if (typeof value !== "string") return "";
  const v = value.trim();
  if (/^data:image\/(png|jpe?g|webp|gif);base64,/i.test(v)) return v;
  return safeHref(v);
}

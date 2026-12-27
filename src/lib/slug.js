export function slugify(text) {
  return text
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/** slugify + numeric suffix until it doesn't collide with `taken`. */
export function uniqueSlug(text, taken) {
  const base = slugify(text) || "item";
  let slug = base;
  let n = 2;
  while (taken.includes(slug)) slug = `${base}-${n++}`;
  return slug;
}

/** Short random id; works on non-HTTPS origins where crypto.randomUUID is unavailable. */
export function shortId() {
  const id = globalThis.crypto?.randomUUID?.() ?? `${Date.now().toString(36)}${Math.random().toString(36).slice(2)}`;
  return id.replace(/-/g, "").slice(0, 8);
}

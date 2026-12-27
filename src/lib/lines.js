// Textarea <-> list helpers (one item per line).
export const toLines = (arr) => (arr ?? []).join("\n");
export const fromLines = (text) =>
  text
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean);

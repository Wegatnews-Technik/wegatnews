export function createSlug(value) {
  return String(value ?? "")
    .toLowerCase()
    .trim()
    .replace(/ä/g, "ae")
    .replace(/ö/g, "oe")
    .replace(/ü/g, "ue")
    .replace(/ß/g, "ss")
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

export function resolvePostSlug(fileName, data) {
  if (data.slug) return data.slug;
  if (data.title) return createSlug(data.title);
  return fileName.replace(/\.md$/, "");
}

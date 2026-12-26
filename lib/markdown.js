export const TITLE_LIMIT = 70;
export const PREVIEW_LIMIT = 120;

// Keep field values on one line. Markdown indentation and line breaks carry meaning.
export function normalizeSingleLine(value) {
  return String(value ?? "")
    .replace(/[\u200B-\u200D\uFEFF\u2060\u00AD]/g, "")
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .replace(/[\s\u180E]+/g, " ");
}

export function createSlug(value) {
  return normalizeSingleLine(value)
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

function markdownToPlainText(markdown) {
  return String(markdown ?? "")
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/`[^`]*`/g, " ")
    .replace(/!\[[^\]]*]\([^)]*\)/g, " ")
    .replace(/\[[^\]]*]\([^)]*\)/g, " ")
    .replace(/[#>*_~`[\]()\-+.!|]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function validatePost({
  title,
  preview,
  articleNumber,
  date,
  author,
  slug,
  contentMarkdown,
}) {
  const titleTooLong = title.length > TITLE_LIMIT;
  const previewTooLong = preview.length > PREVIEW_LIMIT;
  const articleNumberValid = /^\d+$/.test(articleNumber.trim());

  const canDownload = Boolean(
    title.trim() &&
    !titleTooLong &&
    articleNumberValid &&
    date.trim() &&
    preview.trim() &&
    !previewTooLong &&
    author.trim() &&
    slug.trim() &&
    markdownToPlainText(contentMarkdown),
  );

  return { titleTooLong, previewTooLong, articleNumberValid, canDownload };
}

// JSON string quoting is valid YAML and escapes both quotes and backslashes.
function yamlString(value) {
  return JSON.stringify(normalizeSingleLine(value).trim());
}

export function serializePost({
  title,
  articleNumber,
  slug,
  date,
  author,
  imageSource,
  preview,
  tags,
  contentMarkdown,
}) {
  return [
    "---",
    `title: ${yamlString(title)}`,
    `articleNumber: ${yamlString(articleNumber)}`,
    `slug: ${yamlString(slug)}`,
    `date: ${yamlString(date)}`,
    `author: ${yamlString(author)}`,
    `image: ${yamlString(`/article-images/${articleNumber.trim()}.webp`)}`,
    `image_source: ${yamlString(imageSource)}`,
    `preview: ${yamlString(preview)}`,
    `tags: [${tags.map(yamlString).join(", ")}]`,
    "---",
    "",
    contentMarkdown,
  ].join("\n");
}

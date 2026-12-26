import { readFileSync, readdirSync, statSync } from "node:fs";
import { basename, join } from "node:path";
import matter from "gray-matter";
import { getCategoryPath } from "./categories.js";
import { resolvePostSlug } from "./slug.js";

function hasText(value) {
  return typeof value === "string" && value.trim().length > 0;
}

function isValidDate(value) {
  if (!hasText(value) || !/^\d{4}-\d{2}-\d{2}(T.+)?$/.test(value)) return false;
  // Date.parse rolls e.g. February 30 into March. Check the calendar day
  // separately so timezone offsets on timestamps do not change the result.
  const day = value.slice(0, 10);
  return Number.isFinite(Date.parse(value)) && new Date(day).toISOString().startsWith(day);
}

function checkUnique(seen, field, value, file, errors) {
  if (seen.has(value)) {
    errors.push(`${file}: ${field} "${value}" bereits in ${seen.get(value)} vergeben.`);
  } else {
    seen.set(value, file);
  }
}

export function validatePosts(root = process.cwd()) {
  const files = readdirSync(join(root, "posts"))
    .filter((name) => name.endsWith(".md"))
    .sort();
  const errors = [];
  const warnings = [];
  const numbers = new Map();
  const slugs = new Map();

  for (const name of files) {
    const file = `posts/${name}`;
    const error = (message) => errors.push(`${file}: ${message}`);
    let post;
    try {
      post = matter(readFileSync(join(root, file), "utf8"));
    } catch (cause) {
      error(cause.message);
      continue;
    }

    const { data, content } = post;
    const isPoster = data.type === "poster";
    for (const field of ["title", "author"]) {
      if (!hasText(data[field])) error(`${field} fehlt oder ist leer.`);
    }
    if (!isPoster && !hasText(data.preview)) error("preview fehlt oder ist leer.");
    if (!isPoster && !content.trim()) error("Artikeltext fehlt.");
    if (!isValidDate(data.date)) {
      error('date muss ein gültiges ISO-Datum in Anführungszeichen sein, z. B. "2026-03-01".');
    }

    const rawNumber = data.articleNumber ?? basename(name, ".md");
    const number = typeof rawNumber === "number" ? String(rawNumber) : rawNumber;
    if (!hasText(number) || !/^\d+$/.test(number) || !Number.isSafeInteger(Number(number))) {
      error("articleNumber muss eine gültige Nummer aus Ziffern sein.");
    } else {
      checkUnique(numbers, "articleNumber", Number(number), file, errors);
      if (name !== `${number}.md`) error(`Dateiname muss ${number}.md sein.`);
      const image = `/article-images/${number}.webp`;
      if (data.image !== image) {
        error(`image muss "${image}" sein.`);
      } else if (!statSync(join(root, "public", image), { throwIfNoEntry: false })?.isFile()) {
        error(`Bild public${image} fehlt.`);
      }
    }

    const slug =
      data.slug === undefined && hasText(data.title) ? resolvePostSlug(name, data) : data.slug;
    if (!hasText(slug)) error("slug fehlt oder ist leer.");
    else checkUnique(slugs, "slug", slug, file, errors);

    if (!Array.isArray(data.tags) || !data.tags.every(hasText)) {
      error('tags muss eine Liste von Texten sein, z. B. ["Informativ"] oder [].');
    } else {
      for (const tag of data.tags) {
        if (!getCategoryPath(tag)) {
          warnings.push(`${file}: Tag "${tag}" hat keine eigene Kategorieseite.`);
        }
      }
    }
  }

  return { count: files.length, errors, warnings };
}

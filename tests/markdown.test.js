import assert from "node:assert/strict";
import test from "node:test";
import matter from "gray-matter";
import { createSlug, resolvePostSlug } from "../lib/slug.js";
import { serializePost, validatePost } from "../lib/markdown.js";

const draft = {
  title: 'Musik\\Kunst: "Vorhang auf!"',
  articleNumber: "007",
  slug: "musikkunst-vorhang-auf",
  date: "2026-04-15",
  author: "Redaktion",
  imageSource: "Eigene Aufnahmen",
  preview: "Ein Blick hinter die Kulissen.",
  tags: ["Informativ", 'Theater "AG"\\neu'],
  contentMarkdown: "Ein langer Abend.",
};

test("front matter round-trips quotes, backslashes, dates and article numbers as strings", () => {
  const { data } = matter(serializePost(draft));
  assert.deepEqual(data, {
    title: draft.title,
    articleNumber: "007",
    slug: draft.slug,
    date: draft.date,
    author: draft.author,
    image: "/article-images/007.webp",
    image_source: draft.imageSource,
    preview: draft.preview,
    tags: draft.tags,
  });
});

test("only metadata is collapsed to a single line, preserving Markdown indentation and hard breaks", () => {
  const contentMarkdown = "- Liste\n  - Unterpunkt  \n    Fortsetzung\n\n\n    eingerückt\n";
  const { data, content } = matter(
    serializePost({
      ...draft,
      author: "  Eine\t\n Klasse  ",
      tags: [],
      contentMarkdown,
    }),
  );
  assert.equal(data.author, "Eine Klasse");
  assert.deepEqual(data.tags, []);
  assert.equal(content, "\n" + contentMarkdown);
});

test("editor and article loader agree on slug rules and preserve existing URLs", () => {
  assert.equal(resolvePostSlug("39.md", { title: "Auf in's SLZ" }), "auf-ins-slz");
  assert.equal(
    resolvePostSlug("39.md", { title: "New title", slug: "original-url" }),
    "original-url",
  );
  assert.equal(createSlug(" Auf in's SLZ "), "auf-ins-slz");
  assert.equal(createSlug("Über die Straße – 15.04"), "ueber-die-strasse-1504");
});

test("the editor checks required fields and length limits before download", () => {
  const canDownload = (changes) => validatePost({ ...draft, ...changes }).canDownload;
  assert.equal(canDownload({ title: "x".repeat(70), preview: "x".repeat(120), tags: [] }), true);
  assert.equal(canDownload({ title: "x".repeat(71) }), false);
  assert.equal(canDownload({ preview: "x".repeat(121) }), false);
  assert.equal(canDownload({ articleNumber: "7a" }), false);
  assert.equal(canDownload({ contentMarkdown: "** **\n![Bild](bild.webp)" }), false);

  for (const field of [
    "title",
    "preview",
    "date",
    "author",
    "slug",
    "articleNumber",
    "contentMarkdown",
  ]) {
    assert.equal(canDownload({ [field]: " " }), false, field);
  }
});

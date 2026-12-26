import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import matter from "gray-matter";
import { validatePosts } from "../lib/validate-posts.js";

function fixture(t) {
  const root = mkdtempSync(join(tmpdir(), "wegat-posts-"));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  mkdirSync(join(root, "posts"));
  mkdirSync(join(root, "public/article-images"), { recursive: true });

  function writePost(id, fields = {}, body = "Artikeltext") {
    const data = {
      title: `Artikel ${id}`,
      author: "Redaktion",
      preview: "Vorschau",
      date: "2026-03-01",
      image: `/article-images/${id}.webp`,
      tags: [],
      ...fields,
    };
    writeFileSync(join(root, `posts/${id}.md`), matter.stringify(body, data));
    writeFileSync(join(root, `public/article-images/${id}.webp`), "");
  }

  return { root, writePost };
}

test("accepts legacy filenames, empty tags and timestamps with offsets", (t) => {
  const { root, writePost } = fixture(t);
  writePost(1);
  writePost(2, { date: "2026-03-01T00:15:00+01:00", tags: ["Informativ"] });
  assert.deepEqual(validatePosts(root), { count: 2, errors: [], warnings: [] });
});

test("reports both files for duplicate numbers and resolved slugs", (t) => {
  const { root, writePost } = fixture(t);
  writePost(1);
  writePost(2, { articleNumber: "1", slug: "artikel-1", image: "/article-images/1.webp" });
  const errors = validatePosts(root).errors.join("\n");
  assert.match(errors, /2\.md: articleNumber .*1\.md/);
  assert.match(errors, /2\.md: slug .*1\.md/);
  assert.match(errors, /2\.md: Dateiname .*1\.md/);
});

test("keeps zero-padded filenames but catches the same number written two ways", (t) => {
  const { root, writePost } = fixture(t);
  writePost("007", { articleNumber: "007" });
  assert.deepEqual(validatePosts(root).errors, []);
  writePost(7);
  assert.match(validatePosts(root).errors.join("\n"), /7\.md: articleNumber .*007\.md/);
});

test("distinguishes incorrect image paths from missing image files", (t) => {
  const { root, writePost } = fixture(t);
  writePost(1, { image: "/wrong.webp" });
  writePost(2);
  rmSync(join(root, "public/article-images/2.webp"));
  const errors = validatePosts(root).errors.join("\n");
  assert.match(errors, /1\.md: image .*1\.webp/);
  assert.match(errors, /2\.md: .*public\/article-images\/2\.webp/);
});

test("reports invalid YAML, dates, fields and tags together, but allows custom tags", (t) => {
  const { root, writePost } = fixture(t);
  writeFileSync(join(root, "posts/1.md"), "---\ntitle: [\n---\n");
  writePost(2, { date: "2026-02-29", tags: "Informativ", author: "" }, "");
  writePost(3, { tags: ["Theater"] });
  const result = validatePosts(root);
  const errors = result.errors.join("\n");
  assert.match(errors, /1\.md:/);
  for (const field of ["date", "tags", "author", "Artikeltext"]) {
    assert.ok(errors.includes(`2.md: ${field}`));
  }
  assert.doesNotMatch(errors, /3\.md:/);
  assert.match(result.warnings[0], /3\.md: .*Theater/);
});

test("only posters may omit the body and caption", (t) => {
  const { root, writePost } = fixture(t);
  writePost(1, { type: "poster", preview: "" }, "");
  assert.deepEqual(validatePosts(root).errors, []);
  writePost(2, { type: "article", preview: "" }, "");
  const errors = validatePosts(root).errors.join("\n");
  assert.match(errors, /2\.md: preview/);
  assert.match(errors, /2\.md: Artikeltext/);
});

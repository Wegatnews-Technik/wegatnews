import assert from "node:assert/strict";
import test from "node:test";
import { CATEGORIES, CATEGORY_TAGS, getCategoryPath } from "../lib/categories.js";

test("each editor tag links to its registered category, including plural URLs", () => {
  assert.deepEqual(
    CATEGORY_TAGS,
    Object.values(CATEGORIES).map(({ tag }) => tag),
  );
  for (const [slug, { tag }] of Object.entries(CATEGORIES)) {
    assert.equal(getCategoryPath(tag), `/${slug}`);
  }
  assert.equal(getCategoryPath("Umfrage"), "/umfragen");
});

test("custom tags have no category link", () => {
  assert.equal(getCategoryPath("Theater AG"), undefined);
});

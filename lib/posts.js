import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { remark } from "remark";
import html from "remark-html";
import { resolvePostSlug } from "./slug.js";

const postsDirectory = path.join(process.cwd(), "posts");

function getPostFileNames() {
  return fs.readdirSync(postsDirectory).filter((fileName) => fileName.endsWith(".md"));
}

function readPostFile(fileName) {
  const fullPath = path.join(postsDirectory, fileName);
  const fileContents = fs.readFileSync(fullPath, "utf8");
  const { data, content } = matter(fileContents);
  return {
    data: {
      ...data,
      articleNumber: data.articleNumber || path.basename(fileName, ".md"),
      slug: resolvePostSlug(fileName, data),
    },
    content,
  };
}

export function getAllPostSlugs() {
  return getPostFileNames().map((fileName) => readPostFile(fileName).data.slug);
}

export function getAllPosts() {
  return getPostFileNames()
    .map((fileName) => readPostFile(fileName).data)
    .sort((a, b) => new Date(b.date) - new Date(a.date));
}

export async function getPostBySlug(slug) {
  const matchingPost = getPostFileNames()
    .map(readPostFile)
    .find((post) => post.data.slug === slug);

  if (!matchingPost) {
    return null;
  }

  const processedContent = await remark().use(html).process(matchingPost.content);

  return {
    contentHtml: processedContent.toString(),
    ...matchingPost.data,
  };
}

export function getPostsByTag(tag) {
  return getAllPosts().filter((post) => post.tags.includes(tag));
}

export function getNextPostNumber() {
  const numbers = getAllPosts().map((post) => Number(post.articleNumber));
  return String(Math.max(0, ...numbers) + 1);
}

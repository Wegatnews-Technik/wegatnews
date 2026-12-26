import Image from "next/image";
import Link from "next/link";
import ShareButton from "../layout/ShareButton";
import PostTags from "./PostTags";
import { ARTICLE_IMAGE_WIDTH, ARTICLE_IMAGE_HEIGHT } from "../../lib/images";

export default function PostCard({ post }) {
  const href = `/blog/${post.slug}`;

  return (
    <div className="blog-entry">
      <Image
        src={post.image}
        alt={post.title}
        width={ARTICLE_IMAGE_WIDTH}
        height={ARTICLE_IMAGE_HEIGHT}
      />
      <h3>{post.title}</h3>
      <p className="blog-entry-preview">{post.preview}...</p>

      <div className="meta">
        {new Date(post.date).toLocaleDateString("de-DE", {
          day: "numeric",
          month: "long",
          year: "numeric",
        })}{" "}
        · {post.author}
        <PostTags tags={post.tags} />
      </div>

      <div className="blog-entry-actions">
        <Link href={href} className="blog-entry-readmore">
          Artikel lesen
        </Link>

        <ShareButton title={post.title} text={post.preview} href={href} />
      </div>
    </div>
  );
}

import Link from "next/link";
import ShareButton from "../layout/ShareButton";
import Image from "next/image";
import PostTags from "./PostTags";
import { TARGET_WIDTH, TARGET_HEIGHT } from "../../pages/tools/converter";

export default function PostCard({ post }) {
  const href = `/blog/${post.slug}`;

  return (
    <div className="blog-entry">
      <Image src={post.image} alt={post.title} width={TARGET_WIDTH} height={TARGET_HEIGHT} />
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

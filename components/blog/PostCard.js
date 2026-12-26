import Link from "next/link";
import ShareButton from "./ShareButton";
import Image from "next/image";
import { TARGET_WIDTH, TARGET_HEIGHT } from "../../pages/tools/converter";

export default function PostCard({ post }) {
  return (
    <div className="blog-entry">
      <Image
        src={post.image}
        alt={post.title}
        width={TARGET_WIDTH}
        height={TARGET_HEIGHT}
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
        {post.tags.map((tag) =>
          <Link key={tag} className={"tag " + tag} href={"/" + (tag == "Umfrage" ? "umfragen" : tag.toLowerCase())}>
            {tag}
          </Link>)}
      </div>

      <div className="blog-entry-actions">
        <Link href={`/blog/${post.slug}`} className="blog-entry-readmore">
          Artikel lesen
        </Link>

        <ShareButton post={post} />
      </div>
    </div>
  );
}

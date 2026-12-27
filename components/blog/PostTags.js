import Link from "next/link";
import { getCategoryPath } from "../../lib/categories";

export default function PostTags({ tags }) {
  return tags.map((tag) => {
    const href = getCategoryPath(tag);
    return href ? (
      <Link key={tag} className={`tag ${tag}`} href={href}>
        {tag}
      </Link>
    ) : (
      <span key={tag} className="tag">
        {tag}
      </span>
    );
  });
}

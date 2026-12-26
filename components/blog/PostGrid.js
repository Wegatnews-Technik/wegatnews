import PostCard from "./PostCard";
import PosterCard from "./PosterCard";

export default function PostGrid({ posts }) {
  return (
    <div className="blog-container">
      {posts.map((post) =>
        post.type === "poster" ? (
          <PosterCard key={post.slug} post={post} />
        ) : (
          <PostCard key={post.slug} post={post} />
        )
      )}
    </div>
  );
}
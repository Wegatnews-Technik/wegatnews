import PosterCard from "./PosterCard";
import PostCard from "./PostCard";
import Pagination from "./Pagination";

export default function PostListing({ posts, currentPage, pageCount, basePath }) {
  return (
    <>
      <section className="blog-section">
        {posts.map((post) =>
          post.type === "poster" ? (
            <PosterCard key={post.slug} post={post} />
          ) : (
            <PostCard key={post.slug} post={post} />
          ),
        )}
      </section>

      <Pagination currentPage={currentPage} pageCount={pageCount} basePath={basePath} />
    </>
  );
}

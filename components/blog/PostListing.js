import PostCard from "./PostCard";
import Pagination from "./Pagination";

export default function PostListing({ posts, currentPage, pageCount, basePath }) {
  return (
    <>
      <section className="blog-section">
        {posts.map((post) => (
          <PostCard key={post.slug} post={post} />
        ))}
      </section>

      <Pagination currentPage={currentPage} pageCount={pageCount} basePath={basePath} />
    </>
  );
}

import { FiShare2 } from "react-icons/fi";

export default function ShareButton({ post, currentPage = false }) {
  const label = post.type === "poster" ? "Poster" : "Artikel";

  async function handleShare() {
    const url = currentPage ? window.location.href : `${window.location.origin}/blog/${post.slug}`;

    try {
      if (navigator.share) {
        await navigator.share({ title: post.title, text: post.preview, url });
      } else {
        await navigator.clipboard.writeText(url);
        alert("Link kopiert");
      }
    } catch (error) {
      if (error.name !== "AbortError") {
        window.prompt("Link zum Kopieren", url);
      }
    }
  }

  return (
    <button
      type="button"
      onClick={handleShare}
      className="share-button"
      aria-label={`${label} ${post.title} teilen`}
      title={`${label} teilen`}
    >
      <FiShare2 aria-hidden="true" />
    </button>
  );
}

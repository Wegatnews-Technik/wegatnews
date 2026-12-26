import { FiShare2 } from "react-icons/fi";

export default function ShareButton({ title, text, href }) {
  async function handleShare() {
    const url = href ? new URL(href, window.location.origin).href : window.location.href;

    try {
      if (navigator.share) {
        await navigator.share({ title, url, ...(text && { text }) });
      } else {
        await navigator.clipboard.writeText(url);
        alert("Link kopiert");
      }
    } catch (error) {
      if (error.name !== "AbortError") console.error("Teilen fehlgeschlagen:", error);
    }
  }

  return (
    <button
      type="button"
      onClick={handleShare}
      className="share-button"
      aria-label={`Artikel ${title} teilen`}
      title="Artikel teilen"
    >
      <FiShare2 aria-hidden="true" />
    </button>
  );
}

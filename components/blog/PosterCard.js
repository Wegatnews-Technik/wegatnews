import Image from "next/image";
import { useRef } from "react";
import { FiX } from "react-icons/fi";
import ShareButton from "./ShareButton";
import {
  POSTER_WIDTH,
  POSTER_HEIGHT,
} from "../../pages/tools/converter";

export default function PosterCard({ post }) {
  const dialogRef = useRef(null);

  const date = new Date(post.date).toLocaleDateString("de-DE", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <div className="blog-entry blog-entry--poster">
      <figure className="poster-figure">
        <button
          type="button"
          className="poster-trigger"
          aria-label={`Poster vergrößern: ${post.title}`}
          onClick={() => dialogRef.current.showModal()}
        >
          <Image
            src={post.image}
            alt={post.image_alt || post.title}
            width={POSTER_WIDTH}
            height={POSTER_HEIGHT}
          />
        </button>

        <figcaption className="poster-caption">
          {post.preview}
        </figcaption>
      </figure>

      <div className="poster-footer">
        <div className="meta">
          <time dateTime={post.date}>{date}</time>
          {" · "}
          {post.author}
          {post.image_source && <div>Bildquelle: {post.image_source}</div>}
        </div>
        <ShareButton post={post} />
      </div>

      <dialog
        ref={dialogRef}
        className="poster-dialog"
        aria-label={post.title}
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            dialogRef.current.close();
          }
        }}
      >
        <button
          type="button"
          className="poster-close"
          aria-label="Vollbild schließen"
          onClick={() => dialogRef.current.close()}
        >
          <FiX aria-hidden="true" />
        </button>

        <Image
          src={post.image}
          alt={post.image_alt || post.title}
          width={POSTER_WIDTH}
          height={POSTER_HEIGHT}
          className="poster-fullscreen-image"
        />
      </dialog>
    </div>
  );
}

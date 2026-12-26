import Image from "next/image";
import Link from "next/link";
import PostTags from "../../components/blog/PostTags";
import ShareButton from "../../components/layout/ShareButton";
import PostHead from "../../components/seo/PostHead";
import { getAllPostSlugs, getPostBySlug } from "../../lib/posts";
import { ARTICLE_IMAGE_WIDTH, ARTICLE_IMAGE_HEIGHT } from "../../lib/images";

export default function Post({ post }) {
  return (
    <>
      <PostHead post={post} />

      <article className="post">
        <header className="post-hero">
          {post.image ? (
            <div className="post-media">
              <Image
                src={post.image}
                alt={post.title}
                className="post-image"
                width={ARTICLE_IMAGE_WIDTH}
                height={ARTICLE_IMAGE_HEIGHT}
              />
            </div>
          ) : null}

          <div className="post-heading">
            <h1 className="post-title">{post.title}</h1>

            <div className="post-actions">
              <ShareButton title={post.title} />

              <PostTags tags={post.tags} />
            </div>
          </div>
        </header>

        <div className="post-reading-column">
          <div
            className="post-content"
            dangerouslySetInnerHTML={{
              __html: post.contentHtml,
            }}
          />

          <footer className="post-footer">
            <div className="post-meta-block">
              <p>{post.author}</p>
              <small>Bildquelle: {post.image_source}</small>
              <small>Artikelnummer: {post.articleNumber}</small>
            </div>

            <Link href="/" className="button1">
              Zurück zur Homepage
            </Link>
          </footer>
        </div>
      </article>
    </>
  );
}

export async function getStaticPaths() {
  const slugs = getAllPostSlugs();

  return {
    paths: slugs.map((slug) => ({
      params: { slug },
    })),
    fallback: false,
  };
}

export async function getStaticProps({ params }) {
  const post = await getPostBySlug(params.slug);

  return {
    props: { post },
  };
}

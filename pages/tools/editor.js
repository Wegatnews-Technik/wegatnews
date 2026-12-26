import dynamic from "next/dynamic";
import Head from "next/head";
import { useState } from "react";
import { FiAlertTriangle, FiCode, FiDownload, FiEdit3 } from "react-icons/fi";
import MetadataFields from "../../components/editor/MetadataFields";
import TagFields from "../../components/editor/TagFields";
import { createSlug, serializePost, validatePost } from "../../lib/markdown";
import { getHighestPostNumber } from "../../lib/posts";

export async function getStaticProps() {
  const defaultPostNumber = String(Number(getHighestPostNumber()) + 1);
  return { props: { defaultPostNumber } };
}

const MarkdownCkEditor = dynamic(() => import("../../components/MarkdownCkEditor"), {
  ssr: false,
  loading: () => <div className="editor-loading">Editor lädt ...</div>,
});

export default function EditorPage({ defaultPostNumber }) {
  const [fields, setFields] = useState(() => ({
    title: "",
    articleNumber: defaultPostNumber,
    date: new Date().toISOString().split("T")[0],
    author: "",
    imageSource: "",
    preview: "",
  }));
  const [tags, setTags] = useState([]);
  const [contentMarkdown, setContentMarkdown] = useState("");
  const [advancedOpen, setAdvancedOpen] = useState(false);

  const slug = createSlug(fields.title);
  const post = { ...fields, slug, tags, contentMarkdown };
  const validation = validatePost(post);
  const markdown = serializePost(post);

  function updateFields(changes) {
    setFields((current) => ({ ...current, ...changes }));
  }

  function downloadMarkdown() {
    if (!validation.canDownload) return;

    const blob = new Blob([markdown], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${fields.articleNumber.trim()}.md`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  }

  return (
    <>
      <Head>
        <title>Blog Post Editor | WE G(A)T NEWS</title>

        <meta name="description" content="Blog Post Editor für WE G(A)T NEWS" />
      </Head>

      <section className="tool-page editor-page">
        <header className="tool-header">
          <div className="tool-icon" aria-hidden="true">
            <FiEdit3 />
          </div>

          <div>
            <h1>Blog Post Editor</h1>

            <p>
              Metadaten ausfüllen, Artikel schreiben und anschließend als Markdown-Datei
              herunterladen.
            </p>
          </div>
        </header>

        <div className="tool-card editor-card">
          <MetadataFields fields={fields} onChange={updateFields} validation={validation} />
          <TagFields
            tags={tags}
            setTags={setTags}
            slug={slug}
            advancedOpen={advancedOpen}
            onToggleAdvanced={() => setAdvancedOpen((open) => !open)}
          />
        </div>

        <h2>Artikeltext</h2>
        <p>
          Prüfe nach dem Einfügen aus Word besonders Listen sowie Fett- und Kursivformatierungen.
        </p>
        <MarkdownCkEditor value={contentMarkdown} onChange={setContentMarkdown} />

        {!validation.canDownload && (
          <div className="editor-message editor-message-warning">
            <FiAlertTriangle aria-hidden="true" />

            <span>
              Download gesperrt — Titel, Artikelnummer, Datum, Vorschau, Autor und Artikeltext
              prüfen.
            </span>
          </div>
        )}

        <div className="editor-actions-row">
          <button
            type="button"
            onClick={downloadMarkdown}
            disabled={!validation.canDownload}
            className="tool-button editor-download-button"
          >
            <FiDownload aria-hidden="true" />
            Markdown herunterladen
          </button>
        </div>

        {advancedOpen && (
          <div className="editor-markdown-preview">
            <div className="editor-section-heading editor-section-heading-inline">
              <FiCode aria-hidden="true" />

              <h2>Markdown Preview</h2>
            </div>

            <pre className="editor-preview-box">{markdown}</pre>
          </div>
        )}
      </section>
    </>
  );
}

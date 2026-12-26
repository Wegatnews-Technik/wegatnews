import Head from "next/head";
import Image from "next/image";
import { useEffect, useState } from "react";
import {
  FiAlertCircle,
  FiCheckCircle,
  FiDownload,
  FiExternalLink,
  FiImage,
  FiInfo,
  FiUploadCloud,
} from "react-icons/fi";

export const TARGET_WIDTH = 1200;
export const TARGET_HEIGHT = 800;

export const POSTER_WIDTH = 800;
export const POSTER_HEIGHT = 1200;

export default function ImageConverterPage() {
  const [source, setSource] = useState(null);
  const previewUrl = source?.url;

  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const [fileName, setFileName] = useState("");

  const [posterMode, setPosterMode] = useState(false);

  const width = posterMode ? POSTER_WIDTH : TARGET_WIDTH;
  const height = posterMode ? POSTER_HEIGHT : TARGET_HEIGHT;

  const [originalSize, setOriginalSize] = useState([
    TARGET_WIDTH,
    TARGET_HEIGHT,
  ]);

  const fileNameValid = /^\d+$/.test(fileName.trim());

  const canDownload = Boolean(result?.url && fileNameValid);

  const sanitizeFileName = (name) => {
    return name
      .trim()
      .replace(/\.webp$/i, "")
      .replace(/[<>:"/\\|?*\x00-\x1F]/g, "")
      .replace(/\s+/g, "-");
  };

  const handleFileChange = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setSource({ file, url: URL.createObjectURL(file) });
    setResult(null);
    setError(null);
    event.target.value = "";
  };

  useEffect(() => {
    if (previewUrl) return () => URL.revokeObjectURL(previewUrl);
  }, [previewUrl]);

  useEffect(() => {
    if (!source) return;
    let cancelled = false;
    let resultUrl;

    async function convert() {
      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;

      const ctx = canvas.getContext("2d");
      if (!ctx) {
        throw new Error("Canvas konnte nicht erstellt werden.");
      }

      const bitmap = await createImageBitmap(source.file);
      try {
        if (cancelled) return;
        setOriginalSize([bitmap.width, bitmap.height]);

        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, width, height);

        const fit = posterMode ? Math.min : Math.max;
        const scale = fit(width / bitmap.width, height / bitmap.height);
        const drawWidth = bitmap.width * scale;
        const drawHeight = bitmap.height * scale;
        const offsetX = (width - drawWidth) / 2;
        const offsetY = (height - drawHeight) / 2;

        ctx.drawImage(bitmap, offsetX, offsetY, drawWidth, drawHeight);
      } finally {
        bitmap.close();
      }

      const blob = await new Promise((resolve) => {
        canvas.toBlob(resolve, "image/webp", 0.9);
      });

      if (cancelled) return;
      if (!blob) {
        throw new Error("WebP-Konvertierung fehlgeschlagen.");
      }

      resultUrl = URL.createObjectURL(blob);
      setResult({
        url: resultUrl,
        sizeKB: Math.round(blob.size / 1024),
      });
    }

    convert().catch(() => {
      if (!cancelled) setError("Fehler beim Konvertieren.");
    });

    return () => {
      cancelled = true;
      if (resultUrl) URL.revokeObjectURL(resultUrl);
    };
  }, [source, posterMode, width, height]);

  const downloadName = `${sanitizeFileName(fileName)}.webp`;

  return (
    <>
      <Head>
        <title>Bildconverter | WE G(A)T NEWS</title>

        <meta
          name="description"
          content="Bilder für WE G(A)T NEWS ins richtige Format bringen"
        />
      </Head>

      <section className="converter-page">
        <header className="converter-page-header">
          <div className="converter-page-icon" aria-hidden="true">
            <FiImage />
          </div>

          <div>
            <h1>Bildconverter</h1>

            <p>
              {posterMode ? "Poster vollständig einpassen" : "Bilder zuschneiden"}{" "}
              und als WebP mit {width} × {height} px speichern.
            </p>
          </div>
        </header>

        <div className="converter-card">
          <div className="converter-notice">
            <FiInfo aria-hidden="true" />

            <p>
              Bild auswählen, Artikelnummer eingeben und herunterladen. Die
              Bildquelle für den Editor nicht vergessen.
            </p>
          </div>

          <div className="converter-source-links">
            <span>Websites zur Bildsuche:</span>

            <a
              href="https://unsplash.com/de"
              target="_blank"
              rel="noopener noreferrer"
            >
              Unsplash
              <FiExternalLink aria-hidden="true" />
            </a>

            <a
              href="https://www.pexels.com/de-de/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Pexels
              <FiExternalLink aria-hidden="true" />
            </a>

            <a
              href="https://pixabay.com/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Pixabay
              <FiExternalLink aria-hidden="true" />
            </a>
          </div>

          <div className="converter-field">
            <label htmlFor="converter-poster-mode" className="converter-label">
              Poster-Modus
            </label>
            <label className="switch">
              <input
                id="converter-poster-mode"
                type="checkbox"
                checked={posterMode}
                onChange={(event) => {
                  setPosterMode(event.target.checked);
                    setResult(null);
                    setError(null);
                }}
                className="converter-input"
              />
              <span className="slider"></span>
            </label>
          </div>

          <div className="converter-field">
            <label htmlFor="converter-file-name" className="converter-label">
              Artikelnummer
            </label>

            <input
              id="converter-file-name"
              type="text"
              inputMode="numeric"
              pattern="[0-9]*"
              value={fileName}
              onChange={(event) => setFileName(event.target.value)}
              placeholder="z. B. 44"
              className={`converter-input ${
                fileName.trim() && !fileNameValid ? "converter-input-error" : ""
              }`.trim()}
            />
          </div>

          {fileName.trim() && !fileNameValid ? (
            <div className="converter-message converter-message-error">
              <FiAlertCircle aria-hidden="true" />

              <span>Die Artikelnummer darf nur Zahlen enthalten.</span>
            </div>
          ) : null}

          <div className="converter-actions">
            <label className="converter-upload-button">
              <FiUploadCloud aria-hidden="true" />

              <span>Bild auswählen</span>

              <input
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="converter-hidden-input"
              />
            </label>

            <a
              href={canDownload ? result.url : "#"}
              download={canDownload ? downloadName : undefined}
              onClick={(event) => {
                if (!canDownload) {
                  event.preventDefault();
                }
              }}
              aria-disabled={!canDownload}
              className={`converter-download-button ${
                canDownload ? "" : "is-disabled"
              }`.trim()}
            >
              <FiDownload aria-hidden="true" />
              Herunterladen
            </a>
          </div>

          {error ? (
            <div className="converter-message converter-message-error">
              <FiAlertCircle aria-hidden="true" />

              <span>{error}</span>
            </div>
          ) : null}

          {previewUrl || result ? (
            <div className="converter-preview-grid">
              {previewUrl ? (
                <article className="converter-preview-card">
                  <div className="converter-preview-heading">
                    <FiImage aria-hidden="true" />

                    <h2>Original</h2>
                  </div>

                  <Image
                    src={previewUrl}
                    className="converter-image"
                    alt="Originalbild"
                    width={originalSize[0]}
                    height={originalSize[1]}
                  />

                  <p className="converter-image-meta">
                    {originalSize[0]} × {originalSize[1]} px
                  </p>
                </article>
              ) : null}

              {result ? (
                <article className="converter-preview-card">
                  <div className="converter-preview-heading converter-preview-success">
                    <FiCheckCircle aria-hidden="true" />

                    <h2>Konvertiert</h2>
                  </div>

                  <Image
                    src={result.url}
                    className="converter-image"
                    alt="Konvertiertes Bild"
                    width={width}
                    height={height}
                  />

                  <p className="converter-image-meta">
                    {width} × {height} px · {result.sizeKB} KB
                  </p>
                </article>
              ) : null}
            </div>
          ) : (
            <div className="converter-empty-state">
              <FiImage aria-hidden="true" />

              <p>Noch kein Bild ausgewählt.</p>
            </div>
          )}
        </div>
      </section>
    </>
  );
}

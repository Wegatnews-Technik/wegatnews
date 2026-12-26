import { FiAlertTriangle, FiCalendar, FiLink, FiUser } from "react-icons/fi";
import { normalizeSingleLine, PREVIEW_LIMIT, TITLE_LIMIT } from "../../lib/markdown";

function CountedLabel({ htmlFor, length, limit, tooLong, children }) {
  return (
    <div className="editor-label-row">
      <label htmlFor={htmlFor} className="tool-label">
        {children}
      </label>
      <span className={`editor-char-count${tooLong ? " is-error" : ""}`}>
        {length}/{limit}
      </span>
    </div>
  );
}

export default function MetadataFields({ fields, onChange, validation }) {
  const { title, date, articleNumber, author, imageSource, preview } = fields;
  const { titleTooLong, previewTooLong, articleNumberValid } = validation;
  const showNumberError = articleNumber.trim() && !articleNumberValid;

  return (
    <>
      <div className="editor-field">
        <CountedLabel
          htmlFor="editor-title"
          length={title.length}
          limit={TITLE_LIMIT}
          tooLong={titleTooLong}
        >
          Titel
        </CountedLabel>
        <input
          id="editor-title"
          type="text"
          placeholder="Titel des Artikels"
          value={title}
          onChange={(event) => onChange({ title: normalizeSingleLine(event.target.value) })}
          className={`tool-input${titleTooLong ? " tool-input-error" : ""}`}
        />
      </div>

      <div className="editor-field-grid">
        <div className="editor-field">
          <label htmlFor="editor-article-number" className="tool-label">
            Artikelnummer
          </label>
          <input
            id="editor-article-number"
            type="text"
            inputMode="numeric"
            pattern="[0-9]*"
            placeholder="z. B. 44"
            value={articleNumber}
            onChange={(event) =>
              onChange({ articleNumber: normalizeSingleLine(event.target.value).trim() })
            }
            className={`tool-input${showNumberError ? " tool-input-error" : ""}`}
          />
        </div>

        <div className="editor-field">
          <label htmlFor="editor-date" className="tool-label">
            <FiCalendar aria-hidden="true" />
            Datum
          </label>
          <input
            id="editor-date"
            type="date"
            value={date}
            onChange={(event) => onChange({ date: event.target.value })}
            className="tool-input"
          />
        </div>
      </div>

      {showNumberError && (
        <div className="editor-message editor-message-error">
          <FiAlertTriangle aria-hidden="true" />
          <span>Die Artikelnummer darf nur Zahlen enthalten.</span>
        </div>
      )}

      <div className="editor-field-grid">
        <div className="editor-field">
          <label htmlFor="editor-author" className="tool-label">
            <FiUser aria-hidden="true" />
            Autor
          </label>
          <input
            id="editor-author"
            type="text"
            placeholder="Clara, 10. Klasse"
            value={author}
            onChange={(event) => onChange({ author: normalizeSingleLine(event.target.value) })}
            className="tool-input"
          />
        </div>

        <div className="editor-field">
          <label htmlFor="editor-image-source" className="tool-label">
            <FiLink aria-hidden="true" />
            Bildquelle
          </label>
          <input
            id="editor-image-source"
            type="text"
            placeholder="Link zur rechtlichen Bildquelle"
            value={imageSource}
            onChange={(event) => onChange({ imageSource: normalizeSingleLine(event.target.value) })}
            className="tool-input"
          />
        </div>
      </div>

      <div className="editor-field">
        <CountedLabel
          htmlFor="editor-preview"
          length={preview.length}
          limit={PREVIEW_LIMIT}
          tooLong={previewTooLong}
        >
          Vorschautext
        </CountedLabel>
        <textarea
          id="editor-preview"
          rows={3}
          placeholder="Ein kurzer Einstieg, der neugierig macht ..."
          value={preview}
          onChange={(event) => onChange({ preview: normalizeSingleLine(event.target.value) })}
          className={`tool-input editor-textarea${previewTooLong ? " tool-input-error" : ""}`}
        />
      </div>
    </>
  );
}

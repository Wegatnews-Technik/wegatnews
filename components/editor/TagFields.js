import { useState } from "react";
import { FiLink, FiSettings, FiTag, FiX } from "react-icons/fi";
import { normalizeSingleLine } from "../../lib/markdown";

const DEFAULT_TAGS = ["Informativ", "Meinung", "Umfrage", "Buchrezension"];

export default function TagFields({ tags, setTags, slug, advancedOpen, onToggleAdvanced }) {
  const [tagInput, setTagInput] = useState("");

  function addTag(tag) {
    if (!tag) return;
    setTags((current) => (current.includes(tag) ? current : [...current, tag]));
  }

  function addCustomTag() {
    addTag(tagInput.trim());
    setTagInput("");
  }

  function removeTag(tag) {
    setTags((current) => current.filter((value) => value !== tag));
  }

  function handleTagKeyDown(event) {
    if (event.key === "Enter" || event.key === ",") {
      event.preventDefault();
      addCustomTag();
    } else if (event.key === "Backspace" && !tagInput && tags.length) {
      setTags((current) => current.slice(0, -1));
    }
  }

  return (
    <>
      <div className="editor-field">
        <div className="tool-label">
          <FiTag aria-hidden="true" />
          Tags
        </div>

        <div className="editor-tag-defaults">
          {DEFAULT_TAGS.map((tag) => {
            const selected = tags.includes(tag);
            return (
              <button
                key={tag}
                type="button"
                aria-pressed={selected}
                onClick={() => (selected ? removeTag(tag) : addTag(tag))}
                className={`editor-tag-default-button${selected ? " enabled-tag" : ""}`}
              >
                {tag}
              </button>
            );
          })}
        </div>
      </div>

      <button
        type="button"
        onClick={onToggleAdvanced}
        className="editor-advanced-toggle"
        aria-expanded={advancedOpen}
      >
        <FiSettings aria-hidden="true" />
        {advancedOpen ? "Advanced schließen" : "Advanced"}
      </button>

      {advancedOpen && (
        <div className="editor-advanced-panel">
          <div className="editor-field">
            <label htmlFor="editor-custom-tag" className="tool-label">
              <FiTag aria-hidden="true" />
              Eigene Tags
            </label>

            <div className="editor-tags-box">
              {tags.map((tag) => (
                <span key={tag} className="editor-tag-chip">
                  {tag}
                  <button
                    type="button"
                    onClick={() => removeTag(tag)}
                    className="editor-tag-remove"
                    aria-label={`Tag ${tag} entfernen`}
                  >
                    <FiX aria-hidden="true" />
                  </button>
                </span>
              ))}

              <input
                id="editor-custom-tag"
                value={tagInput}
                onChange={(event) => setTagInput(normalizeSingleLine(event.target.value))}
                onKeyDown={handleTagKeyDown}
                onBlur={addCustomTag}
                placeholder="Tag hinzufügen"
                className="editor-tag-input"
              />
            </div>
          </div>

          <div className="editor-field">
            <label htmlFor="editor-slug" className="tool-label">
              <FiLink aria-hidden="true" />
              Slug
            </label>
            <input id="editor-slug" value={slug} readOnly className="tool-input editor-read-only" />
          </div>
        </div>
      )}
    </>
  );
}

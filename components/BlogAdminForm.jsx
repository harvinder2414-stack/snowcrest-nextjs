"use client";

import { useEffect, useRef, useState } from "react";
import { marked } from "marked";
import { slugify, isValidSlug, buildPostMarkdown } from "@/lib/postFormat";

function today() {
  return new Date().toISOString().slice(0, 10);
}

// Shrinks a photo in the browser (max 1600 px wide) so uploads stay small and fast.
async function shrinkPhoto(file) {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, 1600 / bitmap.width);
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  canvas.getContext("2d").drawImage(bitmap, 0, 0, canvas.width, canvas.height);

  const toBlob = (type, quality) => new Promise((resolve) => canvas.toBlob(resolve, type, quality));
  let blob = await toBlob("image/webp", 0.82);
  if (!blob || blob.type !== "image/webp") blob = await toBlob("image/jpeg", 0.82);
  return blob;
}

function blobToBase64(blob) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result).split(",")[1] || "");
    reader.onerror = () => reject(new Error("Could not read the photo."));
    reader.readAsDataURL(blob);
  });
}

export default function BlogAdminForm() {
  const [password, setPassword] = useState("");
  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [slugEdited, setSlugEdited] = useState(false);
  const [date, setDate] = useState(today());
  const [excerpt, setExcerpt] = useState("");
  const [content, setContent] = useState("");
  const [showPreview, setShowPreview] = useState(false);
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState(null); // { type: "ok" | "error", text }
  const [setup, setSetup] = useState(null); // { configured, missing }
  const [photoAlt, setPhotoAlt] = useState("");
  const [photoBusy, setPhotoBusy] = useState(false);
  const contentRef = useRef(null);
  const fileRef = useRef(null);

  // Ask the server which setup steps are still missing (no secrets are returned).
  useEffect(() => {
    fetch("/api/admin/blog")
      .then((res) => res.json())
      .then((data) => setSetup(data))
      .catch(() => setSetup(null));
  }, []);

  function onTitleChange(e) {
    const value = e.target.value;
    setTitle(value);
    if (!slugEdited) setSlug(slugify(value));
  }

  function validate() {
    if (title.trim().length < 3) return "Please add a title.";
    if (!isValidSlug(slug)) return "The web address (slug) must be 3+ characters: small letters, numbers and hyphens only.";
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return "Please pick a date.";
    if (excerpt.trim().length < 10) return "Please add a short summary (at least 10 characters).";
    if (content.trim().length < 50) return "The post text is too short.";
    return null;
  }

  async function handlePublish(e) {
    e.preventDefault();
    const problem = validate();
    if (problem) {
      setStatus({ type: "error", text: problem });
      return;
    }
    if (!password) {
      setStatus({ type: "error", text: "Please enter the admin password." });
      return;
    }

    setBusy(true);
    setStatus(null);
    try {
      const res = await fetch("/api/admin/blog", {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-admin-password": password },
        body: JSON.stringify({ title, slug, date, excerpt, content }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.ok) {
        setStatus({
          type: "ok",
          text: `Published. The website rebuilds automatically; your post will be live at /blog/${slug} in 1-2 minutes.`,
        });
        setTitle("");
        setSlug("");
        setSlugEdited(false);
        setExcerpt("");
        setContent("");
      } else {
        setStatus({ type: "error", text: data.error || "Something went wrong. Please try again." });
      }
    } catch (err) {
      setStatus({ type: "error", text: "Could not reach the server. Check your internet and try again." });
    }
    setBusy(false);
  }

  // Backup option: download the post as a .md file and add it to GitHub by hand
  // (content/blog/<slug>.md). Works even if publishing is not set up yet.
  function handleDownload() {
    const problem = validate();
    if (problem) {
      setStatus({ type: "error", text: problem });
      return;
    }
    const md = buildPostMarkdown({ title, date, excerpt, content });
    const blob = new Blob([md], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${slug}.md`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    setStatus({ type: "ok", text: `Downloaded ${slug}.md. Upload it to the content/blog folder on GitHub to publish.` });
  }

  // Uploads a photo and inserts it into the post text at the cursor.
  async function handlePhoto(e) {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    if (!password) {
      setStatus({ type: "error", text: "Enter the admin password first, then choose the photo." });
      e.target.value = "";
      return;
    }
    setPhotoBusy(true);
    setStatus(null);
    try {
      const blob = await shrinkPhoto(file);
      const data = await blobToBase64(blob);
      const res = await fetch("/api/admin/blog/image", {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-admin-password": password },
        body: JSON.stringify({ name: file.name, data }),
      });
      const result = await res.json().catch(() => ({}));
      if (res.ok && result.ok) {
        const alt = (photoAlt || title || "Photo").replace(/[\[\]]/g, "");
        const snippet = `\n\n![${alt}](${result.url})\n\n`;
        const area = contentRef.current;
        const pos = area ? area.selectionStart : content.length;
        setContent((prev) => prev.slice(0, pos) + snippet + prev.slice(pos));
        setPhotoAlt("");
        setStatus({ type: "ok", text: "Photo added to the post text. It appears on the site after you press Publish and the site rebuilds." });
      } else {
        setStatus({ type: "error", text: result.error || "Could not upload the photo." });
      }
    } catch (err) {
      setStatus({ type: "error", text: "Could not process this photo. Try a JPG or PNG." });
    }
    setPhotoBusy(false);
    e.target.value = "";
  }

  const needsSetup = setup && setup.configured === false;
  const missingNames = setup && setup.missing ? Object.keys(setup.missing).filter((k) => setup.missing[k]) : [];

  return (
    <form onSubmit={handlePublish} noValidate style={{ maxWidth: "46rem" }}>
      {needsSetup && (
        <div className="form-status form-status--error" style={{ marginBottom: "1.25rem" }}>
          Publishing is not set up yet. Missing in Vercel: <strong>{missingNames.join(", ")}</strong>. Add them in Vercel
          &rarr; Settings &rarr; Environment Variables and redeploy (steps are in the README). Until then, write the post
          and use <strong>Download .md file</strong>.
        </div>
      )}

      <div className="field field-light">
        <label htmlFor="admin-password">Admin password</label>
        <input
          id="admin-password"
          type="password"
          autoComplete="current-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </div>

      <div className="field field-light">
        <label htmlFor="post-title">Title</label>
        <input id="post-title" type="text" value={title} onChange={onTitleChange} maxLength={120} />
      </div>

      <div className="form-grid form-grid--2">
        <div className="field field-light">
          <label htmlFor="post-slug">Web address (slug)</label>
          <input
            id="post-slug"
            type="text"
            value={slug}
            onChange={(e) => {
              setSlug(slugify(e.target.value));
              setSlugEdited(true);
            }}
          />
        </div>
        <div className="field field-light">
          <label htmlFor="post-date">Date</label>
          <input id="post-date" type="date" value={date} onChange={(e) => setDate(e.target.value)} />
        </div>
      </div>
      {slug && <p className="admin-hint">This post will be at /blog/{slug}</p>}

      <div className="field field-light">
        <label htmlFor="post-excerpt">Short summary (shown on the journal page and in Google)</label>
        <textarea id="post-excerpt" rows={2} value={excerpt} onChange={(e) => setExcerpt(e.target.value)} maxLength={300} />
      </div>

      <div className="field field-light">
        <label htmlFor="post-content">Post text (Markdown)</label>
        <textarea
          id="post-content"
          ref={contentRef}
          rows={16}
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder={"## A heading\n\nWrite your paragraphs here. Leave a blank line between paragraphs.\n\n- bullet point\n- another point"}
        />
      </div>
      <p className="admin-hint">
        Tips: <code>## Heading</code> for a section heading, <code>**bold**</code>, <code>[link text](https://...)</code>.
        Click inside the text where you want a photo, then add it below.
      </p>

      <div className="admin-photo">
        <div className="field field-light" style={{ marginBottom: "0.5rem" }}>
          <label htmlFor="photo-alt">Photo description (for Google and screen readers)</label>
          <input
            id="photo-alt"
            type="text"
            value={photoAlt}
            onChange={(e) => setPhotoAlt(e.target.value)}
            placeholder="e.g. Khajjiar meadow in the morning"
          />
        </div>
        <input ref={fileRef} type="file" accept="image/jpeg,image/png,image/webp" onChange={handlePhoto} hidden />
        <button type="button" className="btn btn--outline-ink" disabled={photoBusy} onClick={() => fileRef.current && fileRef.current.click()}>
          {photoBusy ? "Uploading photo..." : "Add a photo to the post"}
        </button>
      </div>

      <div className="admin-actions">
        <button type="button" className="btn btn--outline-ink" onClick={() => setShowPreview((v) => !v)}>
          {showPreview ? "Hide preview" : "Preview"}
        </button>
        <button type="button" className="btn btn--outline-ink" onClick={handleDownload}>
          Download .md file
        </button>
        <button type="submit" className="btn btn--copper" disabled={busy}>
          {busy ? "Publishing..." : "Publish"}
        </button>
      </div>

      {status && (
        <div className={`form-status ${status.type === "ok" ? "form-status--ok" : "form-status--error"}`} style={{ marginTop: "1rem" }}>
          {status.text}
        </div>
      )}

      {showPreview && (
        <div className="admin-preview">
          <h2>{title || "Untitled"}</h2>
          <div className="post-body" dangerouslySetInnerHTML={{ __html: marked.parse(content || "") }} />
          <p className="admin-hint">Photos you just added show up in the live post after the site rebuilds.</p>
        </div>
      )}
    </form>
  );
}

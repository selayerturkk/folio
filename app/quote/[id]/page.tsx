"use client";

import { useState, useEffect, use } from "react";
import { useRouter } from "next/navigation";
import Nav from "@/components/Nav";
import CategoryTag from "@/components/CategoryTag";
import type { Quote } from "@/lib/types";
import { DEFAULT_CATEGORIES } from "@/lib/types";

export default function QuoteDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const router = useRouter();
  const [quote, setQuote] = useState<Quote | null>(null);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [imageExpanded, setImageExpanded] = useState(false);

  // Edit fields
  const [editText, setEditText] = useState("");
  const [editAuthor, setEditAuthor] = useState("");
  const [editSource, setEditSource] = useState("");
  const [editCategories, setEditCategories] = useState<string[]>([]);
  const [editNotes, setEditNotes] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetch(`/api/quotes/${id}`)
      .then((r) => r.json())
      .then((data) => {
        setQuote(data);
        setLoading(false);
      });
  }, [id]);

  const startEditing = () => {
    if (!quote) return;
    setEditText(quote.text);
    setEditAuthor(quote.author || "");
    setEditSource(quote.source || "");
    setEditCategories(quote.category || []);
    setEditNotes(quote.notes || "");
    setEditing(true);
  };

  const handleSave = async () => {
    setSaving(true);
    const res = await fetch(`/api/quotes/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        text: editText,
        author: editAuthor || null,
        source: editSource || null,
        category: editCategories,
        notes: editNotes || null,
      }),
    });

    if (res.ok) {
      const updated = await res.json();
      setQuote(updated);
      setEditing(false);
    }
    setSaving(false);
  };

  const handleDelete = async () => {
    setDeleting(true);
    const res = await fetch(`/api/quotes/${id}`, { method: "DELETE" });
    if (res.ok) {
      router.push("/library");
    }
    setDeleting(false);
  };

  const toggleCategory = (cat: string) => {
    if (editCategories.includes(cat)) {
      setEditCategories(editCategories.filter((c) => c !== cat));
    } else if (editCategories.length < 3) {
      setEditCategories([...editCategories, cat]);
    }
  };

  if (loading) {
    return (
      <div style={{ minHeight: "100vh", backgroundColor: "var(--ivory)" }}>
        <Nav />
        <p
          className="text-center py-20"
          style={{ fontStyle: "italic", color: "var(--muted)" }}
        >
          Loading...
        </p>
      </div>
    );
  }

  if (!quote) {
    return (
      <div style={{ minHeight: "100vh", backgroundColor: "var(--ivory)" }}>
        <Nav />
        <p
          className="text-center py-20"
          style={{ fontStyle: "italic", color: "var(--muted)" }}
        >
          Quote not found.
        </p>
      </div>
    );
  }

  const date = new Date(quote.created_at).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  return (
    <div style={{ minHeight: "100vh", backgroundColor: "var(--ivory)" }}>
      <Nav />
      <main className="max-w-2xl mx-auto px-6 py-8">
        {/* Back link */}
        <button
          onClick={() => router.push("/library")}
          className="mb-8 cursor-pointer"
          style={{
            background: "none",
            border: "none",
            color: "var(--muted)",
            fontSize: "0.85rem",
            fontFamily: "var(--font-source-serif), 'Source Serif 4', Georgia, serif",
          }}
        >
          &larr; Back to Library
        </button>

        {/* Quote display */}
        <div
          className="relative"
          style={{
            backgroundColor: "white",
            borderLeft: "4px solid var(--terracotta)",
            padding: "2.5rem",
            borderRadius: "4px",
            boxShadow: "0 3px 20px rgba(44,34,24,0.06)",
          }}
        >
          {/* Decorative quote mark */}
          <span
            className="absolute select-none pointer-events-none"
            style={{
              fontFamily: "var(--font-lora), Lora, Georgia, serif",
              fontStyle: "italic",
              color: "var(--terracotta)",
              opacity: 0.1,
              fontSize: "12rem",
              lineHeight: 1,
              top: "-1rem",
              right: "1rem",
            }}
          >
            &ldquo;
          </span>

          {editing ? (
            /* Edit mode */
            <div className="relative">
              <textarea
                value={editText}
                onChange={(e) => setEditText(e.target.value)}
                rows={5}
                className="w-full outline-none resize-y mb-4"
                style={{
                  background: "transparent",
                  border: "none",
                  borderBottom: "1.5px solid var(--dust)",
                  fontFamily: "var(--font-lora), Lora, Georgia, serif",
                  fontStyle: "italic",
                  fontSize: "1.4rem",
                  color: "var(--ink)",
                  lineHeight: 1.6,
                }}
              />

              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <label
                    className="block mb-1"
                    style={{ fontSize: "0.7rem", color: "var(--muted)", textTransform: "uppercase", letterSpacing: "0.1em" }}
                  >
                    Author
                  </label>
                  <input
                    type="text"
                    value={editAuthor}
                    onChange={(e) => setEditAuthor(e.target.value)}
                    className="w-full outline-none"
                    style={{
                      background: "transparent",
                      border: "none",
                      borderBottom: "1.5px solid var(--dust)",
                      padding: "0.4rem 0",
                      fontFamily: "var(--font-source-serif), 'Source Serif 4', Georgia, serif",
                      fontSize: "0.9rem",
                      color: "var(--ink)",
                    }}
                  />
                </div>
                <div>
                  <label
                    className="block mb-1"
                    style={{ fontSize: "0.7rem", color: "var(--muted)", textTransform: "uppercase", letterSpacing: "0.1em" }}
                  >
                    Source
                  </label>
                  <input
                    type="text"
                    value={editSource}
                    onChange={(e) => setEditSource(e.target.value)}
                    className="w-full outline-none"
                    style={{
                      background: "transparent",
                      border: "none",
                      borderBottom: "1.5px solid var(--dust)",
                      padding: "0.4rem 0",
                      fontFamily: "var(--font-source-serif), 'Source Serif 4', Georgia, serif",
                      fontSize: "0.9rem",
                      color: "var(--ink)",
                    }}
                  />
                </div>
              </div>

              <label
                className="block mb-2"
                style={{ fontSize: "0.7rem", color: "var(--muted)", textTransform: "uppercase", letterSpacing: "0.1em" }}
              >
                Categories
              </label>
              <div className="flex flex-wrap gap-2 mb-4">
                {DEFAULT_CATEGORIES.map((cat) => (
                  <CategoryTag
                    key={cat}
                    label={cat}
                    active={editCategories.includes(cat)}
                    onClick={() => toggleCategory(cat)}
                  />
                ))}
              </div>

              <label
                className="block mb-1"
                style={{ fontSize: "0.7rem", color: "var(--muted)", textTransform: "uppercase", letterSpacing: "0.1em" }}
              >
                Notes
              </label>
              <textarea
                value={editNotes}
                onChange={(e) => setEditNotes(e.target.value)}
                placeholder="Add a personal note…"
                rows={2}
                className="w-full outline-none mb-4 resize-y"
                style={{
                  background: "transparent",
                  border: "none",
                  borderBottom: "1.5px solid var(--dust)",
                  padding: "0.4rem 0",
                  fontFamily: "var(--font-source-serif), 'Source Serif 4', Georgia, serif",
                  fontStyle: "italic",
                  fontSize: "0.85rem",
                  color: "var(--ink)",
                }}
              />

              <div className="flex gap-3">
                <button
                  onClick={handleSave}
                  disabled={saving}
                  className="cursor-pointer"
                  style={{
                    backgroundColor: "var(--ink)",
                    color: "var(--ivory)",
                    border: "none",
                    padding: "0.6rem 1.5rem",
                    fontFamily: "var(--font-source-serif), 'Source Serif 4', Georgia, serif",
                    fontSize: "0.8rem",
                    borderRadius: "4px",
                  }}
                >
                  {saving ? "Saving…" : "Save Changes"}
                </button>
                <button
                  onClick={() => setEditing(false)}
                  className="cursor-pointer"
                  style={{
                    background: "none",
                    border: "1.5px solid var(--dust)",
                    color: "var(--muted)",
                    padding: "0.6rem 1.5rem",
                    fontFamily: "var(--font-source-serif), 'Source Serif 4', Georgia, serif",
                    fontSize: "0.8rem",
                    borderRadius: "4px",
                  }}
                >
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            /* View mode */
            <div className="relative">
              <p
                style={{
                  fontFamily: "var(--font-lora), Lora, Georgia, serif",
                  fontStyle: "italic",
                  fontSize: "1.4rem",
                  color: "var(--ink)",
                  lineHeight: 1.6,
                  marginBottom: "1.5rem",
                }}
              >
                {quote.text}
              </p>

              {/* Author & Source */}
              <div className="mb-4">
                {quote.author && (
                  <p
                    style={{
                      fontFamily: "var(--font-lora), Lora, Georgia, serif",
                      fontWeight: 700,
                      color: "var(--rust)",
                      fontSize: "1rem",
                    }}
                  >
                    {quote.author}
                  </p>
                )}
                {quote.source && (
                  <p style={{ color: "var(--muted)", fontSize: "0.85rem", fontStyle: "italic" }}>
                    {quote.source}
                  </p>
                )}
              </div>

              {/* Categories */}
              {quote.category && quote.category.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-4">
                  {quote.category.map((cat) => (
                    <CategoryTag key={cat} label={cat} />
                  ))}
                </div>
              )}

              {/* Notes */}
              {quote.notes && (
                <p
                  className="mb-4"
                  style={{
                    color: "var(--ink2)",
                    fontSize: "0.85rem",
                    fontStyle: "italic",
                    borderTop: "1px solid var(--dust)",
                    paddingTop: "0.75rem",
                  }}
                >
                  {quote.notes}
                </p>
              )}

              {/* Date */}
              <p style={{ color: "var(--muted)", fontSize: "0.75rem", fontStyle: "italic" }}>
                Added {date}
              </p>
            </div>
          )}
        </div>

        {/* Screenshot thumbnail */}
        {quote.image_url && (
          <div className="mt-6">
            <p
              className="mb-2"
              style={{ fontSize: "0.7rem", color: "var(--muted)", textTransform: "uppercase", letterSpacing: "0.1em" }}
            >
              Original Screenshot
            </p>
            <button
              onClick={() => setImageExpanded(!imageExpanded)}
              className="cursor-pointer"
              style={{ background: "none", border: "none", padding: 0 }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`/api/image/${quote.image_url}`}
                alt="Original screenshot"
                className="rounded"
                style={{
                  maxWidth: imageExpanded ? "100%" : "150px",
                  border: "1px solid var(--dust)",
                  transition: "max-width 0.3s ease",
                }}
              />
            </button>
          </div>
        )}

        {/* Actions */}
        {!editing && (
          <div className="flex gap-3 mt-6">
            <button
              onClick={startEditing}
              className="cursor-pointer transition-all duration-200"
              style={{
                backgroundColor: "var(--ink)",
                color: "var(--ivory)",
                border: "none",
                padding: "0.6rem 1.5rem",
                fontFamily: "var(--font-source-serif), 'Source Serif 4', Georgia, serif",
                fontSize: "0.8rem",
                borderRadius: "4px",
              }}
            >
              Edit
            </button>
            {showDeleteConfirm ? (
              <div className="flex gap-2 items-center">
                <span
                  style={{
                    fontSize: "0.8rem",
                    fontStyle: "italic",
                    color: "var(--ink2)",
                  }}
                >
                  Remove this quote from your collection?
                </span>
                <button
                  onClick={handleDelete}
                  disabled={deleting}
                  className="cursor-pointer"
                  style={{
                    backgroundColor: "#c44",
                    color: "white",
                    border: "none",
                    padding: "0.5rem 1rem",
                    fontSize: "0.75rem",
                    borderRadius: "4px",
                  }}
                >
                  {deleting ? "..." : "Yes, remove"}
                </button>
                <button
                  onClick={() => setShowDeleteConfirm(false)}
                  className="cursor-pointer"
                  style={{
                    background: "none",
                    border: "1.5px solid var(--dust)",
                    color: "var(--muted)",
                    padding: "0.5rem 1rem",
                    fontSize: "0.75rem",
                    borderRadius: "4px",
                  }}
                >
                  Cancel
                </button>
              </div>
            ) : (
              <button
                onClick={() => setShowDeleteConfirm(true)}
                className="cursor-pointer"
                style={{
                  background: "none",
                  border: "1.5px solid var(--dust)",
                  color: "var(--muted)",
                  padding: "0.6rem 1.5rem",
                  fontFamily: "var(--font-source-serif), 'Source Serif 4', Georgia, serif",
                  fontSize: "0.8rem",
                  borderRadius: "4px",
                }}
              >
                Delete
              </button>
            )}
          </div>
        )}
      </main>
    </div>
  );
}

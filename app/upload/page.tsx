"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Nav from "@/components/Nav";
import UploadZone from "@/components/UploadZone";
import CategoryTag from "@/components/CategoryTag";
import { DEFAULT_CATEGORIES } from "@/lib/types";

type Step = "upload" | "review" | "saved";

export default function UploadPage() {
  const router = useRouter();
  const [step, setStep] = useState<Step>("upload");
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [extracting, setExtracting] = useState(false);

  // Review fields
  const [text, setText] = useState("");
  const [author, setAuthor] = useState("");
  const [source, setSource] = useState("");
  const [categories, setCategories] = useState<string[]>([]);
  const [notes, setNotes] = useState("");
  const [imageUrl, setImageUrl] = useState<string | null>(null);

  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);

  const handleFileSelected = (f: File) => {
    setFile(f);
    const reader = new FileReader();
    reader.onload = (e) => setPreview(e.target?.result as string);
    reader.readAsDataURL(f);
  };

  const handleExtract = async () => {
    if (!file) return;
    setExtracting(true);

    const formData = new FormData();
    formData.append("image", file);

    const res = await fetch("/api/extract", {
      method: "POST",
      body: formData,
    });

    const data = await res.json();
    setText(data.text || "");
    setAuthor(data.author || "");
    setImageUrl(data.image_url || null);
    if (data.categories?.length) {
      setCategories(data.categories);
    }
    setExtracting(false);
    setStep("review");
  };

  const toggleCategory = (cat: string) => {
    if (categories.includes(cat)) {
      setCategories(categories.filter((c) => c !== cat));
    } else if (categories.length < 3) {
      setCategories([...categories, cat]);
    }
  };

  const handleSave = async () => {
    setSaving(true);
    setSaveError(null);
    try {
      const res = await fetch("/api/quotes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text,
          author: author || null,
          source: source || null,
          category: categories,
          image_url: imageUrl,
          notes: notes || null,
        }),
      });

      if (res.ok) {
        setStep("saved");
      } else {
        const data = await res.json().catch(() => null);
        setSaveError(data?.error || "Something went wrong. Please try again.");
      }
    } catch {
      setSaveError("Could not reach the server. Please check your connection.");
    }
    setSaving(false);
  };

  const resetForm = () => {
    setStep("upload");
    setFile(null);
    setPreview(null);
    setText("");
    setAuthor("");
    setSource("");
    setCategories([]);
    setNotes("");
    setImageUrl(null);
  };

  return (
    <div style={{ minHeight: "100vh", backgroundColor: "var(--ivory)" }}>
      <Nav />
      <main className="max-w-xl mx-auto px-6 py-8">
        <h1
          className="mb-8"
          style={{
            fontFamily: "var(--font-lora), Lora, Georgia, serif",
            fontStyle: "italic",
            fontSize: "1.8rem",
            fontWeight: 400,
            color: "var(--ink)",
          }}
        >
          Add a Quote
        </h1>

        {/* Step 1: Upload */}
        {step === "upload" && (
          <div className="animate-fade-in">
            <UploadZone
              onFileSelected={handleFileSelected}
              preview={preview}
              fileName={file?.name || null}
            />
            {preview && (
              <button
                onClick={handleExtract}
                disabled={extracting}
                className="w-full mt-6 cursor-pointer transition-all duration-200"
                style={{
                  backgroundColor: "var(--ink)",
                  color: "var(--ivory)",
                  border: "none",
                  padding: "0.85rem",
                  fontFamily: "var(--font-source-serif), 'Source Serif 4', Georgia, serif",
                  fontSize: "0.9rem",
                  borderRadius: "4px",
                  opacity: extracting ? 0.6 : 1,
                }}
                onMouseEnter={(e) => {
                  if (!extracting) e.currentTarget.style.backgroundColor = "var(--terracotta)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = "var(--ink)";
                }}
              >
                {extracting ? "Reading your screenshot…" : "Extract Text"}
              </button>
            )}

            {/* Manual entry option */}
            <div className="mt-8 text-center">
              <p style={{ fontSize: "0.8rem", color: "var(--faint)", marginBottom: "0.5rem" }}>or</p>
              <button
                onClick={() => setStep("review")}
                className="cursor-pointer"
                style={{
                  background: "none",
                  border: "none",
                  color: "var(--terracotta)",
                  fontSize: "0.85rem",
                  fontStyle: "italic",
                  fontFamily: "var(--font-source-serif), 'Source Serif 4', Georgia, serif",
                  textDecoration: "underline",
                  textUnderlineOffset: "3px",
                }}
              >
                Type a quote manually
              </button>
            </div>
          </div>
        )}

        {/* Step 2: Review */}
        {step === "review" && (
          <div className="animate-fade-in">
            {/* Extracted text */}
            <div
              className="relative mb-6"
              style={{
                backgroundColor: "white",
                borderLeft: "4px solid var(--terracotta)",
                padding: "1.5rem",
                borderRadius: "4px",
                boxShadow: "0 3px 20px rgba(44,34,24,0.06)",
              }}
            >
              <textarea
                value={text}
                onChange={(e) => setText(e.target.value)}
                rows={5}
                className="w-full outline-none resize-y"
                style={{
                  background: "transparent",
                  border: "none",
                  fontFamily: "var(--font-source-serif), 'Source Serif 4', Georgia, serif",
                  fontStyle: "italic",
                  fontSize: "1rem",
                  color: "var(--ink)",
                  lineHeight: 1.7,
                }}
              />
            </div>

            {/* Author & Source */}
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div>
                <label
                  className="block mb-1"
                  style={{ fontSize: "0.75rem", color: "var(--muted)", textTransform: "uppercase", letterSpacing: "0.1em" }}
                >
                  Author
                </label>
                <input
                  type="text"
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                  placeholder="Optional"
                  className="w-full outline-none"
                  style={{
                    background: "transparent",
                    border: "none",
                    borderBottom: "1.5px solid var(--dust)",
                    padding: "0.5rem 0",
                    fontFamily: "var(--font-source-serif), 'Source Serif 4', Georgia, serif",
                    fontStyle: "italic",
                    fontSize: "0.9rem",
                    color: "var(--ink)",
                  }}
                />
              </div>
              <div>
                <label
                  className="block mb-1"
                  style={{ fontSize: "0.75rem", color: "var(--muted)", textTransform: "uppercase", letterSpacing: "0.1em" }}
                >
                  Source
                </label>
                <input
                  type="text"
                  value={source}
                  onChange={(e) => setSource(e.target.value)}
                  placeholder="Optional"
                  className="w-full outline-none"
                  style={{
                    background: "transparent",
                    border: "none",
                    borderBottom: "1.5px solid var(--dust)",
                    padding: "0.5rem 0",
                    fontFamily: "var(--font-source-serif), 'Source Serif 4', Georgia, serif",
                    fontStyle: "italic",
                    fontSize: "0.9rem",
                    color: "var(--ink)",
                  }}
                />
              </div>
            </div>

            {/* Categories */}
            <label
              className="block mb-2"
              style={{ fontSize: "0.75rem", color: "var(--muted)", textTransform: "uppercase", letterSpacing: "0.1em" }}
            >
              Categories (max 3)
            </label>
            <div className="flex flex-wrap gap-2 mb-6">
              {DEFAULT_CATEGORIES.map((cat) => (
                <CategoryTag
                  key={cat}
                  label={cat}
                  active={categories.includes(cat)}
                  onClick={() => toggleCategory(cat)}
                />
              ))}
            </div>

            {/* Notes */}
            <label
              className="block mb-1"
              style={{ fontSize: "0.75rem", color: "var(--muted)", textTransform: "uppercase", letterSpacing: "0.1em" }}
            >
              Notes
            </label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Add a personal note…"
              rows={2}
              className="w-full outline-none mb-6 resize-y"
              style={{
                background: "transparent",
                border: "none",
                borderBottom: "1.5px solid var(--dust)",
                padding: "0.5rem 0",
                fontFamily: "var(--font-source-serif), 'Source Serif 4', Georgia, serif",
                fontStyle: "italic",
                fontSize: "0.9rem",
                color: "var(--ink)",
              }}
            />

            {/* Save */}
            <button
              onClick={handleSave}
              disabled={saving || !text.trim()}
              className="w-full cursor-pointer transition-all duration-200"
              style={{
                backgroundColor: "var(--ink)",
                color: "var(--ivory)",
                border: "none",
                padding: "0.85rem",
                fontFamily: "var(--font-source-serif), 'Source Serif 4', Georgia, serif",
                fontSize: "0.9rem",
                borderRadius: "4px",
                opacity: saving || !text.trim() ? 0.6 : 1,
              }}
              onMouseEnter={(e) => {
                if (!saving) e.currentTarget.style.backgroundColor = "var(--terracotta)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = "var(--ink)";
              }}
            >
              {saving ? "Saving…" : "Save to Folio"}
            </button>

            {saveError && (
              <p
                className="mt-3 text-center"
                style={{
                  color: "#c44",
                  fontSize: "0.8rem",
                  fontStyle: "italic",
                }}
              >
                {saveError}
              </p>
            )}
          </div>
        )}

        {/* Step 3: Saved */}
        {step === "saved" && (
          <div className="text-center py-12 animate-fade-in">
            <div className="inline-block px-8 py-6 rounded" style={{ backgroundColor: "var(--parchment)" }}>
              {/* Checkmark */}
              <div
                className="mb-3"
                style={{
                  fontSize: "2.5rem",
                  color: "var(--terracotta)",
                  lineHeight: 1,
                }}
              >
                &#10003;
              </div>
              <p
                className="mb-2"
                style={{
                  fontFamily: "var(--font-lora), Lora, Georgia, serif",
                  fontStyle: "italic",
                  fontSize: "1.5rem",
                  color: "var(--ink)",
                }}
              >
                Saved.
              </p>
              <p
                className="mb-6"
                style={{
                  fontSize: "0.8rem",
                  fontStyle: "italic",
                  color: "var(--muted)",
                }}
              >
                Your quote has been added to the collection.
              </p>
              <div className="flex gap-4 justify-center">
                <button
                  onClick={resetForm}
                  className="cursor-pointer transition-all duration-200"
                  style={{
                    backgroundColor: "var(--terracotta)",
                    color: "var(--ivory)",
                    border: "none",
                    padding: "0.7rem 1.5rem",
                    fontFamily: "var(--font-source-serif), 'Source Serif 4', Georgia, serif",
                    fontSize: "0.85rem",
                    borderRadius: "4px",
                  }}
                >
                  Add Another
                </button>
                <button
                  onClick={() => router.push("/library")}
                  className="cursor-pointer transition-all duration-200"
                  style={{
                    background: "none",
                    border: "1.5px solid var(--dust)",
                    color: "var(--ink)",
                    padding: "0.7rem 1.5rem",
                    fontFamily: "var(--font-source-serif), 'Source Serif 4', Georgia, serif",
                    fontSize: "0.85rem",
                    borderRadius: "4px",
                  }}
                >
                  Go to Library
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

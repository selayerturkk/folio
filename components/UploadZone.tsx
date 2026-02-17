"use client";

import { useCallback, useState, useRef } from "react";

interface UploadZoneProps {
  onFileSelected: (file: File) => void;
  preview: string | null;
  fileName: string | null;
}

export default function UploadZone({ onFileSelected, preview, fileName }: UploadZoneProps) {
  const [isDragOver, setIsDragOver] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragOver(false);
      const file = e.dataTransfer.files[0];
      if (file) onFileSelected(file);
    },
    [onFileSelected]
  );

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) onFileSelected(file);
    },
    [onFileSelected]
  );

  if (preview) {
    return (
      <div className="text-center">
        <div
          className="relative inline-block rounded overflow-hidden mb-3"
          style={{ maxWidth: "300px", maxHeight: "300px" }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={preview}
            alt="Preview"
            className="w-full h-auto rounded"
            style={{ maxHeight: "300px", objectFit: "contain" }}
          />
        </div>
        <p style={{ fontSize: "0.85rem", color: "var(--muted)" }}>{fileName}</p>
        <button
          onClick={() => inputRef.current?.click()}
          className="mt-2 cursor-pointer"
          style={{
            color: "var(--terracotta)",
            fontSize: "0.8rem",
            fontStyle: "italic",
            background: "none",
            border: "none",
            textDecoration: "underline",
          }}
        >
          Re-upload
        </button>
        <input
          ref={inputRef}
          type="file"
          accept="image/png,image/jpeg,image/heic,image/webp"
          onChange={handleChange}
          className="hidden"
        />
      </div>
    );
  }

  return (
    <div
      onClick={() => inputRef.current?.click()}
      onDragOver={(e) => {
        e.preventDefault();
        setIsDragOver(true);
      }}
      onDragLeave={() => setIsDragOver(false)}
      onDrop={handleDrop}
      className="cursor-pointer transition-all duration-200"
      style={{
        border: `1.5px dashed ${isDragOver ? "var(--terracotta)" : "var(--dust)"}`,
        backgroundColor: isDragOver ? "var(--sand-light)" : "var(--parchment)",
        padding: "3rem 2rem",
        borderRadius: "8px",
        textAlign: "center",
        transform: isDragOver ? "scale(1.01)" : "scale(1)",
      }}
    >
      <div style={{ fontSize: "2.5rem", marginBottom: "0.75rem" }}>📷</div>
      <p
        style={{
          fontFamily: "var(--font-lora), Lora, Georgia, serif",
          fontStyle: "italic",
          fontSize: "1.1rem",
          color: "var(--ink)",
          marginBottom: "0.5rem",
        }}
      >
        Drop a screenshot here
      </p>
      <p style={{ fontSize: "0.8rem", color: "var(--muted)" }}>
        PNG, JPG, HEIC &middot; or click to browse
      </p>
      <input
        ref={inputRef}
        type="file"
        accept="image/png,image/jpeg,image/heic,image/webp"
        onChange={handleChange}
        className="hidden"
      />
    </div>
  );
}

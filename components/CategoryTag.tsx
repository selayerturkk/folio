"use client";

interface CategoryTagProps {
  label: string;
  active?: boolean;
  onClick?: () => void;
}

export default function CategoryTag({ label, active = false, onClick }: CategoryTagProps) {
  return (
    <button
      onClick={onClick}
      className="transition-all duration-200 cursor-pointer"
      style={{
        border: `1.5px solid ${active ? "var(--terracotta)" : "var(--dust)"}`,
        color: active ? "var(--rust)" : "var(--muted)",
        backgroundColor: active ? "rgba(184,92,56,0.06)" : "transparent",
        fontFamily: "var(--font-source-serif), 'Source Serif 4', Georgia, serif",
        fontSize: "0.7rem",
        textTransform: "uppercase",
        letterSpacing: "0.12em",
        fontWeight: 600,
        padding: "0.3rem 0.75rem",
        borderRadius: "9999px",
      }}
    >
      {label}
    </button>
  );
}

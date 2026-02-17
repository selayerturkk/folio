import Link from "next/link";

export default function EmptyState() {
  return (
    <div className="text-center py-20">
      <div
        className="mb-4"
        style={{
          fontFamily: "var(--font-lora), Lora, Georgia, serif",
          fontStyle: "italic",
          color: "var(--terracotta)",
          opacity: 0.15,
          fontSize: "6rem",
          lineHeight: 1,
        }}
      >
        &ldquo;
      </div>
      <p
        className="mb-6"
        style={{
          fontFamily: "var(--font-source-serif), 'Source Serif 4', Georgia, serif",
          fontStyle: "italic",
          color: "var(--muted)",
          fontSize: "1.1rem",
        }}
      >
        Your collection is waiting. Add your first quote.
      </p>
      <Link
        href="/upload"
        className="inline-block no-underline transition-all duration-200"
        style={{
          backgroundColor: "var(--ink)",
          color: "var(--ivory)",
          padding: "0.75rem 2rem",
          borderRadius: "4px",
          fontFamily: "var(--font-source-serif), 'Source Serif 4', Georgia, serif",
          fontSize: "0.85rem",
        }}
      >
        Upload a Quote
      </Link>
    </div>
  );
}

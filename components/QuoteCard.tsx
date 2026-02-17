import Link from "next/link";
import type { Quote } from "@/lib/types";
import CategoryTag from "./CategoryTag";

export default function QuoteCard({ quote }: { quote: Quote }) {
  const date = new Date(quote.created_at).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  return (
    <Link href={`/quote/${quote.id}`} className="no-underline block">
      <div
        className="relative transition-all duration-200 hover:-translate-y-0.5"
        style={{
          backgroundColor: "white",
          borderLeft: "4px solid var(--terracotta)",
          padding: "1.8rem 2rem",
          boxShadow: "0 3px 20px rgba(44,34,24,0.06)",
          borderRadius: "4px",
        }}
      >
        {/* Decorative quote mark */}
        <span
          className="absolute top-4 right-6 select-none pointer-events-none"
          style={{
            fontFamily: "var(--font-lora), Lora, Georgia, serif",
            fontStyle: "italic",
            color: "var(--terracotta)",
            opacity: 0.08,
            fontSize: "5rem",
            lineHeight: 1,
          }}
        >
          &ldquo;
        </span>

        {/* Quote text */}
        <p
          className="relative"
          style={{
            fontFamily: "var(--font-source-serif), 'Source Serif 4', Georgia, serif",
            fontStyle: "italic",
            fontSize: "1rem",
            color: "var(--ink)",
            lineHeight: 1.7,
            marginBottom: "1rem",
          }}
        >
          {quote.text.length > 200
            ? quote.text.slice(0, 200) + "..."
            : quote.text}
        </p>

        {/* Tags */}
        {quote.category && quote.category.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-3">
            {quote.category.map((cat) => (
              <CategoryTag key={cat} label={cat} />
            ))}
          </div>
        )}

        {/* Footer */}
        <div className="flex justify-between items-center">
          {quote.author && (
            <span
              style={{
                fontFamily: "var(--font-lora), Lora, Georgia, serif",
                fontWeight: 700,
                color: "var(--rust)",
                fontSize: "0.85rem",
              }}
            >
              {quote.author}
            </span>
          )}
          <span
            className="ml-auto"
            style={{
              fontStyle: "italic",
              color: "var(--muted)",
              fontSize: "0.75rem",
            }}
          >
            {date}
          </span>
        </div>
      </div>
    </Link>
  );
}

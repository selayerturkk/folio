import Link from "next/link";
import type { Quote } from "@/lib/types";

export default function QuoteCardCompact({ quote }: { quote: Quote }) {
  const date = new Date(quote.created_at).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });

  return (
    <Link href={`/quote/${quote.id}`} className="no-underline block">
      <div
        className="transition-all duration-200 hover:bg-parchment/30"
        style={{
          backgroundColor: "white",
          borderLeft: "3px solid var(--terracotta)",
          padding: "0.7rem 0.9rem",
          borderRadius: "2px",
        }}
      >
        <p
          style={{
            fontFamily: "var(--font-source-serif), 'Source Serif 4', Georgia, serif",
            fontStyle: "italic",
            fontSize: "0.78rem",
            color: "var(--ink)",
            lineHeight: 1.5,
            marginBottom: "0.35rem",
          }}
        >
          {quote.text.length > 120
            ? quote.text.slice(0, 120) + "..."
            : quote.text}
        </p>
        <div
          className="flex gap-2 items-center flex-wrap"
          style={{ fontSize: "0.65rem", color: "var(--muted)" }}
        >
          {quote.author && <span>{quote.author}</span>}
          {quote.category?.[0] && (
            <>
              <span>&middot;</span>
              <span>{quote.category[0]}</span>
            </>
          )}
          <span>&middot;</span>
          <span>{date}</span>
        </div>
      </div>
    </Link>
  );
}

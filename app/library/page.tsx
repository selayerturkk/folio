"use client";

import { useState, useEffect, useCallback } from "react";
import Nav from "@/components/Nav";
import QuoteCard from "@/components/QuoteCard";
import CategoryTag from "@/components/CategoryTag";
import EmptyState from "@/components/EmptyState";
import type { Quote } from "@/lib/types";
import { DEFAULT_CATEGORIES } from "@/lib/types";

export default function LibraryPage() {
  const [quotes, setQuotes] = useState<Quote[]>([]);
  const [total, setTotal] = useState(0);
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("");
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const fetchQuotes = useCallback(async () => {
    setLoading(true);
    const params = new URLSearchParams();
    if (search) params.set("search", search);
    if (activeCategory) params.set("category", activeCategory);
    params.set("page", String(page));

    const res = await fetch(`/api/quotes?${params}`);
    const data = await res.json();
    setQuotes(data.quotes || []);
    setTotal(data.total || 0);
    setTotalPages(data.totalPages || 1);
    setLoading(false);
  }, [search, activeCategory, page]);

  useEffect(() => {
    fetchQuotes();
  }, [fetchQuotes]);

  // Debounced search
  const [searchInput, setSearchInput] = useState("");
  useEffect(() => {
    const timer = setTimeout(() => {
      setSearch(searchInput);
      setPage(1);
    }, 400);
    return () => clearTimeout(timer);
  }, [searchInput]);

  // Count unique categories
  const categoryCount = new Set(quotes.flatMap((q) => q.category || [])).size;

  return (
    <div style={{ minHeight: "100vh", backgroundColor: "var(--ivory)" }}>
      <Nav />
      <main className="max-w-4xl mx-auto px-6 py-8">
        {/* Heading */}
        <h1
          className="mb-1"
          style={{
            fontFamily: "var(--font-lora), Lora, Georgia, serif",
            fontStyle: "italic",
            fontSize: "1.8rem",
            fontWeight: 400,
            color: "var(--ink)",
          }}
        >
          Your Collection
        </h1>
        <p
          className="mb-6"
          style={{
            fontStyle: "italic",
            fontSize: "0.85rem",
            color: "var(--muted)",
          }}
        >
          {total} quote{total !== 1 ? "s" : ""} across {categoryCount} categor
          {categoryCount !== 1 ? "ies" : "y"}
        </p>

        {/* Search */}
        <input
          type="text"
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
          placeholder="A word, an author, a feeling…"
          className="w-full mb-5 outline-none"
          style={{
            background: "transparent",
            border: "none",
            borderBottom: "1.5px solid var(--dust)",
            padding: "0.65rem 0",
            fontFamily: "var(--font-source-serif), 'Source Serif 4', Georgia, serif",
            fontStyle: "italic",
            fontSize: "0.95rem",
            color: "var(--ink)",
          }}
        />

        {/* Category filters */}
        <div className="flex flex-wrap gap-2 mb-8">
          <CategoryTag
            label="All"
            active={activeCategory === ""}
            onClick={() => {
              setActiveCategory("");
              setPage(1);
            }}
          />
          {DEFAULT_CATEGORIES.map((cat) => (
            <CategoryTag
              key={cat}
              label={cat}
              active={activeCategory === cat}
              onClick={() => {
                setActiveCategory(activeCategory === cat ? "" : cat);
                setPage(1);
              }}
            />
          ))}
        </div>

        {/* Content */}
        {loading ? (
          <p
            className="text-center py-16"
            style={{ fontStyle: "italic", color: "var(--muted)" }}
          >
            Loading...
          </p>
        ) : quotes.length === 0 ? (
          search || activeCategory ? (
            <p
              className="text-center py-16"
              style={{
                fontStyle: "italic",
                color: "var(--muted)",
                fontSize: "1rem",
              }}
            >
              Nothing found. Try a different word or category.
            </p>
          ) : (
            <EmptyState />
          )
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {quotes.map((quote) => (
                <QuoteCard key={quote.id} quote={quote} />
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex justify-center gap-4 mt-10">
                <button
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={page === 1}
                  className="cursor-pointer"
                  style={{
                    background: "none",
                    border: "none",
                    color: page === 1 ? "var(--faint)" : "var(--terracotta)",
                    fontFamily: "var(--font-source-serif), 'Source Serif 4', Georgia, serif",
                    fontSize: "0.85rem",
                  }}
                >
                  &larr; Previous
                </button>
                <span
                  style={{
                    color: "var(--muted)",
                    fontSize: "0.8rem",
                    alignSelf: "center",
                  }}
                >
                  {page} of {totalPages}
                </span>
                <button
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  disabled={page === totalPages}
                  className="cursor-pointer"
                  style={{
                    background: "none",
                    border: "none",
                    color: page === totalPages ? "var(--faint)" : "var(--terracotta)",
                    fontFamily: "var(--font-source-serif), 'Source Serif 4', Georgia, serif",
                    fontSize: "0.85rem",
                  }}
                >
                  Next &rarr;
                </button>
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
}

"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function PasswordGate() {
  const [password, setPassword] = useState("");
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(false);
  const [shaking, setShaking] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(false);

    const res = await fetch("/api/auth", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });

    if (res.ok) {
      router.push("/library");
    } else {
      setError(true);
      setShaking(true);
      setTimeout(() => setShaking(false), 400);
      setPassword("");
    }
    setLoading(false);
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center px-6"
      style={{ backgroundColor: "var(--ivory)" }}
    >
      <form
        onSubmit={handleSubmit}
        className={`text-center w-full max-w-xs ${shaking ? "animate-shake" : ""}`}
      >
        {/* Logo */}
        <div className="mb-2" style={{ fontSize: "3rem" }}>
          <span
            style={{
              fontFamily: "var(--font-lora), Lora, Georgia, serif",
              fontStyle: "italic",
              fontWeight: 700,
              color: "var(--terracotta)",
            }}
          >
            F
          </span>
          <span
            style={{
              fontFamily: "var(--font-source-serif), 'Source Serif 4', Georgia, serif",
              fontWeight: 300,
              color: "var(--ink)",
            }}
          >
            olio
          </span>
        </div>

        {/* Tagline */}
        <p
          className="mb-10"
          style={{
            fontStyle: "italic",
            color: "var(--muted)",
            fontSize: "0.9rem",
          }}
        >
          Collect. Preserve. Revisit.
        </p>

        {/* Password input */}
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Enter your password…"
          className="w-full mb-4 outline-none"
          style={{
            background: "transparent",
            border: "none",
            borderBottom: `1.5px solid ${error ? "#c44" : "var(--dust)"}`,
            padding: "0.75rem 0",
            fontFamily: "var(--font-source-serif), 'Source Serif 4', Georgia, serif",
            fontStyle: "italic",
            fontSize: "1rem",
            color: "var(--ink)",
            textAlign: "center",
          }}
        />

        {error && (
          <p
            className="mb-4"
            style={{
              color: "#c44",
              fontSize: "0.8rem",
              fontStyle: "italic",
            }}
          >
            That&apos;s not it.
          </p>
        )}

        {/* Submit */}
        <button
          type="submit"
          disabled={loading || !password}
          className="w-full cursor-pointer transition-all duration-200"
          style={{
            backgroundColor: "var(--ink)",
            color: "var(--ivory)",
            border: "none",
            padding: "0.85rem",
            fontFamily: "var(--font-source-serif), 'Source Serif 4', Georgia, serif",
            fontSize: "0.9rem",
            borderRadius: "4px",
            opacity: loading || !password ? 0.6 : 1,
          }}
          onMouseEnter={(e) => {
            if (!loading) e.currentTarget.style.backgroundColor = "var(--terracotta)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = "var(--ink)";
          }}
        >
          {loading ? "..." : "Enter"}
        </button>
      </form>
    </div>
  );
}

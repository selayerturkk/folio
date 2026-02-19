"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createSupabaseBrowser } from "@/lib/supabase-browser";

export default function AuthForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSignUp, setIsSignUp] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [shaking, setShaking] = useState(false);
  const router = useRouter();
  const supabase = createSupabaseBrowser();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    if (isSignUp) {
      const { error: signUpError } = await supabase.auth.signUp({
        email,
        password,
      });
      if (signUpError) {
        setError(signUpError.message);
        setShaking(true);
        setTimeout(() => setShaking(false), 400);
      } else {
        // Auto sign-in after signup (Supabase does this by default if email confirm is off)
        router.push("/library");
        router.refresh();
      }
    } else {
      const { error: signInError } = await supabase.auth.signInWithPassword({
        email,
        password,
      });
      if (signInError) {
        setError("That\u2019s not it. Check your email and password.");
        setShaking(true);
        setTimeout(() => setShaking(false), 400);
      } else {
        router.push("/library");
        router.refresh();
      }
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

        {/* Email input */}
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Your email…"
          className="w-full mb-4 outline-none"
          style={{
            background: "transparent",
            border: "none",
            borderBottom: "1.5px solid var(--dust)",
            padding: "0.75rem 0",
            fontFamily: "var(--font-source-serif), 'Source Serif 4', Georgia, serif",
            fontStyle: "italic",
            fontSize: "1rem",
            color: "var(--ink)",
            textAlign: "center",
          }}
        />

        {/* Password input */}
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password…"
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
            {error}
          </p>
        )}

        {/* Submit */}
        <button
          type="submit"
          disabled={loading || !email || !password}
          className="w-full cursor-pointer transition-all duration-200"
          style={{
            backgroundColor: "var(--ink)",
            color: "var(--ivory)",
            border: "none",
            padding: "0.85rem",
            fontFamily: "var(--font-source-serif), 'Source Serif 4', Georgia, serif",
            fontSize: "0.9rem",
            borderRadius: "4px",
            opacity: loading || !email || !password ? 0.6 : 1,
          }}
          onMouseEnter={(e) => {
            if (!loading) e.currentTarget.style.backgroundColor = "var(--terracotta)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = "var(--ink)";
          }}
        >
          {loading ? "..." : isSignUp ? "Create Account" : "Sign In"}
        </button>

        {/* Toggle */}
        <p className="mt-6" style={{ fontSize: "0.8rem", color: "var(--muted)" }}>
          {isSignUp ? "Already have an account?" : "First time here?"}{" "}
          <button
            type="button"
            onClick={() => {
              setIsSignUp(!isSignUp);
              setError(null);
            }}
            className="cursor-pointer"
            style={{
              background: "none",
              border: "none",
              color: "var(--terracotta)",
              fontStyle: "italic",
              fontSize: "0.8rem",
              textDecoration: "underline",
              textUnderlineOffset: "2px",
            }}
          >
            {isSignUp ? "Sign in" : "Create an account"}
          </button>
        </p>
      </form>
    </div>
  );
}

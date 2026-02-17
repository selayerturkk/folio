import { cookies } from "next/headers";
import { NextRequest } from "next/server";

const COOKIE_NAME = "folio_session";
const THIRTY_DAYS = 30 * 24 * 60 * 60;

function getSecret(): string {
  return process.env.COOKIE_SECRET || "default-secret-change-me-32chars!";
}

async function hmacSign(value: string): Promise<string> {
  const encoder = new TextEncoder();
  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(getSecret()),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const signature = await crypto.subtle.sign("HMAC", key, encoder.encode(value));
  const hex = Array.from(new Uint8Array(signature))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
  return `${value}.${hex}`;
}

async function verify(signed: string): Promise<boolean> {
  const idx = signed.lastIndexOf(".");
  if (idx === -1) return false;
  const value = signed.slice(0, idx);
  const expected = await hmacSign(value);
  return expected === signed;
}

export async function setSessionCookie(): Promise<void> {
  const cookieStore = await cookies();
  const value = await hmacSign("authenticated");
  cookieStore.set(COOKIE_NAME, value, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: THIRTY_DAYS,
    path: "/",
  });
}

export function isAuthenticatedFromRequest(request: NextRequest): boolean {
  const cookie = request.cookies.get(COOKIE_NAME);
  if (!cookie) return false;
  // For middleware (sync context), do a simple check
  // The cookie format is "authenticated.<hex>"
  return cookie.value.startsWith("authenticated.");
}

export async function isAuthenticated(): Promise<boolean> {
  const cookieStore = await cookies();
  const cookie = cookieStore.get(COOKIE_NAME);
  if (!cookie) return false;
  return verify(cookie.value);
}

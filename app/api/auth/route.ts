import { NextResponse } from "next/server";
import { setSessionCookie } from "@/lib/auth";

export async function POST(request: Request) {
  const { password } = await request.json();

  if (password === process.env.APP_PASSWORD) {
    await setSessionCookie();
    return NextResponse.json({ success: true });
  }

  return NextResponse.json({ error: "incorrect" }, { status: 401 });
}

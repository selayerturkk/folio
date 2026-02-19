import { NextResponse } from "next/server";

// No auth needed — kept as placeholder
export async function POST() {
  return NextResponse.json({ success: true });
}

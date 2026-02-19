import { NextResponse } from "next/server";
import { getSupabaseAdmin } from "@/lib/supabase";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ path: string }> }
) {
  const { path } = await params;

  const supabase = getSupabaseAdmin();
  const { data, error } = await supabase.storage
    .from("quote-screenshots")
    .download(path);

  if (error || !data) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  const buffer = Buffer.from(await data.arrayBuffer());
  return new NextResponse(buffer, {
    headers: {
      "Content-Type": data.type,
      "Cache-Control": "public, max-age=31536000",
    },
  });
}

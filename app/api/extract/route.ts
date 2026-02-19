import { NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";
import { getSupabaseAdmin } from "@/lib/supabase";

export async function POST(request: Request) {
  try {
    const anthropic = new Anthropic({
      apiKey: process.env.ANTHROPIC_API_KEY,
    });

    const formData = await request.formData();
    const file = formData.get("image") as File | null;

    if (!file) {
      return NextResponse.json({ error: "No image provided" }, { status: 400 });
    }

    // Convert file to base64
    const bytes = await file.arrayBuffer();
    const base64 = Buffer.from(bytes).toString("base64");

    // Determine media type
    const mediaType = file.type as "image/jpeg" | "image/png" | "image/gif" | "image/webp";

    // Upload to Supabase Storage
    let imageUrl: string | null = null;
    try {
      const supabase = getSupabaseAdmin();
      const fileName = `${Date.now()}-${file.name}`;
      const { error: uploadError } = await supabase.storage
        .from("quote-screenshots")
        .upload(fileName, Buffer.from(bytes), {
          contentType: file.type,
        });
      if (!uploadError) {
        imageUrl = fileName;
      }
    } catch {
      // Storage upload failed — continue without it
    }

    // Send to Claude for extraction
    const response = await anthropic.messages.create({
      model: "claude-sonnet-4-6",
      max_tokens: 1024,
      messages: [
        {
          role: "user",
          content: [
            {
              type: "image",
              source: {
                type: "base64",
                media_type: mediaType,
                data: base64,
              },
            },
            {
              type: "text",
              text: `You are a precise text extractor. Extract ONLY the quote text visible in this image. Return just the text of the quote, nothing else. Do not add quotation marks. If there is an author attribution visible, return it separately. Also suggest 1-2 categories from this list: Family, Friends, Work, Technology, Wisdom, Life, Philosophy, Humor, Love, Nature.

Return your response as JSON: {"text": "the quote text", "author": "author name or null", "categories": ["Category1"]}`,
            },
          ],
        },
      ],
    });

    // Parse the response
    const content = response.content[0];
    if (content.type !== "text") {
      return NextResponse.json({ error: "Unexpected response from Claude" }, { status: 500 });
    }

    try {
      const jsonMatch = content.text.match(/\{[\s\S]*\}/);
      const parsed = JSON.parse(jsonMatch ? jsonMatch[0] : content.text);
      return NextResponse.json({
        text: parsed.text,
        author: parsed.author || null,
        categories: parsed.categories || [],
        image_url: imageUrl,
      });
    } catch {
      return NextResponse.json({
        text: content.text,
        author: null,
        categories: [],
        image_url: imageUrl,
      });
    }
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Internal server error" },
      { status: 500 }
    );
  }
}

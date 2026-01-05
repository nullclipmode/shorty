import { createClient } from "@/lib/supabase/server";
import { NextResponse } from "next/server";
import { generateShortCode } from "@/lib/utils";
import { FREE_LINK_LIMIT } from "@/types";

export async function GET() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { data: links, error } = await supabase
    .from("links")
    .select("*")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ data: links });
}

export async function POST(request: Request) {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json();
  const { destination_url, custom_back_half, title } = body;

  if (!destination_url) {
    return NextResponse.json(
      { error: "Destination URL is required" },
      { status: 400 }
    );
  }

  // Check user's plan and link count
  const { data: profile } = await supabase
    .from("users")
    .select("plan")
    .eq("id", user.id)
    .single();

  if (profile?.plan === "free") {
    const { count } = await supabase
      .from("links")
      .select("*", { count: "exact", head: true })
      .eq("user_id", user.id);

    if (count !== null && count >= FREE_LINK_LIMIT) {
      return NextResponse.json(
        { error: "Free plan limit reached. Upgrade to create more links." },
        { status: 403 }
      );
    }
  }

  // Generate unique short code
  let shortCode = custom_back_half || generateShortCode();
  let attempts = 0;
  const maxAttempts = 5;

  while (attempts < maxAttempts) {
    const { data: existing } = await supabase
      .from("links")
      .select("id")
      .eq("short_code", shortCode)
      .single();

    if (!existing) break;

    if (custom_back_half) {
      return NextResponse.json(
        { error: "This custom back-half is already taken" },
        { status: 400 }
      );
    }

    shortCode = generateShortCode();
    attempts++;
  }

  const { data: link, error } = await supabase
    .from("links")
    .insert({
      user_id: user.id,
      short_code: shortCode,
      destination_url,
      title,
    })
    .select()
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ data: link }, { status: 201 });
}

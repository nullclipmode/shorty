import { NextResponse } from "next/server";
import ogs from "open-graph-scraper";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const url = searchParams.get("url");

  if (!url) {
    return NextResponse.json({ error: "URL is required" }, { status: 400 });
  }

  try {
    const { result } = await ogs({ url });

    return NextResponse.json({
      title: result.ogTitle || result.twitterTitle || null,
      description: result.ogDescription || result.twitterDescription || null,
      image:
        result.ogImage?.[0]?.url || result.twitterImage?.[0]?.url || null,
      siteName: result.ogSiteName || null,
      url: result.ogUrl || url,
    });
  } catch {
    // Return fallback data
    const domain = new URL(url).hostname;
    return NextResponse.json({
      title: domain,
      description: null,
      image: null,
      siteName: null,
      url: url,
    });
  }
}

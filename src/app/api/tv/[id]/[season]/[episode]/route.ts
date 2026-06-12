import { NextRequest, NextResponse } from "next/server";

const ENC_DEC_URL = "https://enc-dec.app/api/enc-vidlink";
const VIDLINK_BASE = "https://vidlink.pro/api/b/tv";

const HEADERS = {
  "User-Agent":
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125.0.0.0 Safari/537.36",
  Accept: "application/json",
  "Accept-Language": "en-US,en;q=0.9",
  Referer: "https://vidlink.pro/",
  Origin: "https://vidlink.pro",
};

export async function GET(
  request: NextRequest,
  {
    params,
  }: { params: Promise<{ id: string; season: string; episode: string }> }
) {
  try {
    const { id, season, episode } = await params;

    if (!id || isNaN(Number(id))) {
      return NextResponse.json(
        { error: "Invalid TMDB ID. Must be a numeric value." },
        { status: 400 }
      );
    }
    if (!season || isNaN(Number(season))) {
      return NextResponse.json(
        { error: "Invalid season number. Must be a numeric value." },
        { status: 400 }
      );
    }
    if (!episode || isNaN(Number(episode))) {
      return NextResponse.json(
        { error: "Invalid episode number. Must be a numeric value." },
        { status: 400 }
      );
    }

    // Step 1: Encode the TMDB ID
    const encRes = await fetch(`${ENC_DEC_URL}?text=${id}`, {
      headers: HEADERS,
    });
    if (!encRes.ok) {
      return NextResponse.json(
        { error: "Failed to encode TMDB ID", status: encRes.status },
        { status: 502 }
      );
    }

    const encData = await encRes.json();

    if (encData.status !== 200 || !encData.result) {
      return NextResponse.json(
        {
          error: "Encoding service returned unexpected response",
          details: encData,
        },
        { status: 502 }
      );
    }

    const encodedId = encData.result;

    // Step 2: Fetch TV stream data
    const streamRes = await fetch(
      `${VIDLINK_BASE}/${encodedId}/${season}/${episode}`,
      { headers: HEADERS }
    );
    if (!streamRes.ok) {
      const errorText = await streamRes.text().catch(() => "");
      return NextResponse.json(
        {
          error: "Failed to fetch TV stream",
          status: streamRes.status,
          details: errorText,
        },
        { status: 502 }
      );
    }

    const streamData = await streamRes.json();

    return NextResponse.json(streamData);
  } catch (error) {
    console.error("TV API error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

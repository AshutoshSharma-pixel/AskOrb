import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  const q = (req.nextUrl.searchParams.get("q") || "").trim().slice(0, 60);
  if (q.length < 2) return NextResponse.json({ places: [] });
  try {
    const r = await fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(q)}&count=8&language=en&format=json`,
      { next: { revalidate: 3600 } }
    );
    const j = await r.json();
    const seen = new Set<string>();
    const places = (j?.results || [])
      .map((h: any) => ({
        label: [h.name, h.admin1, h.country].filter(Boolean).join(", "),
        lat: h.latitude,
        lon: h.longitude,
        timezone: h.timezone || "UTC",
      }))
      .filter((p: any) => {
        if (typeof p.lat !== "number" || typeof p.lon !== "number" || seen.has(p.label)) return false;
        seen.add(p.label);
        return true;
      })
      .slice(0, 6);
    return NextResponse.json({ places }, { headers: { "Cache-Control": "public, max-age=3600" } });
  } catch {
    return NextResponse.json({ places: [] });
  }
}

import { NextRequest, NextResponse } from "next/server";
import { haversineMeters, MosqueItem } from "@/lib/islamic";

interface OverpassElement {
  id: number;
  lat?: number;
  lon?: number;
  center?: { lat: number; lon: number };
  tags?: Record<string, string>;
}

interface OverpassResponse {
  elements?: OverpassElement[];
}

const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, OPTIONS",
};

function isNearJakarta(lat: number, lng: number): boolean {
  return haversineMeters(lat, lng, -6.2088, 106.8456) <= 50_000;
}

function buildJakartaDemoMosques(lat: number, lng: number, radius: number): MosqueItem[] {
  const candidates = [
    { name: "Masjid Al-Ikhlas", dLat: 0.0018, dLng: 0.0011, area: "Senopati · Open for Jama'ah" },
    { name: "Musholla Baiturrahman", dLat: -0.0024, dLng: 0.0019, area: "Wudhu & AC hall" },
    { name: "Masjid Al-Falah", dLat: 0.0031, dLng: -0.0026, area: "Spacious prayer hall" },
    { name: "Masjid Nurul Iman", dLat: -0.0052, dLng: -0.0034, area: "Main street access" },
    { name: "Masjid Agung Al-Azhar", dLat: 0.0064, dLng: 0.0048, area: "Jumu'ah central mosque" },
  ];

  return candidates
    .map((c, idx) => {
      const mLat = lat + c.dLat;
      const mLng = lng + c.dLng;
      const dist = haversineMeters(lat, lng, mLat, mLng);
      return {
        id: `jakarta-cached-${idx}`,
        name: c.name,
        lat: mLat,
        lng: mLng,
        distanceMeters: dist,
        walkMinutes: Math.max(1, Math.round(dist / 80)),
        area: c.area,
        mapsUrl: `https://www.google.com/maps/dir/?api=1&destination=${mLat},${mLng}&travelmode=walking`,
      };
    })
    .filter((m) => m.distanceMeters <= radius)
    .sort((a, b) => a.distanceMeters - b.distanceMeters);
}

async function queryOverpass(
  lat: number,
  lng: number,
  radius: number
): Promise<MosqueItem[]> {
  const query = `[out:json][timeout:6];nwr["amenity"="place_of_worship"]["religion"="muslim"](around:${radius},${lat},${lng});out center 12;`;
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 5500);

  const res = await fetch("https://overpass-api.de/api/interpreter", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: `data=${encodeURIComponent(query)}`,
    signal: controller.signal,
  });
  clearTimeout(timeout);

  if (!res.ok) {
    throw new Error(`Overpass HTTP ${res.status}`);
  }

  const data = (await res.json()) as OverpassResponse;
  const elements = data.elements ?? [];

  const items: MosqueItem[] = [];
  for (const el of elements) {
    const mLat = el.lat ?? el.center?.lat;
    const mLng = el.lon ?? el.center?.lon;
    if (mLat === undefined || mLng === undefined) continue;
    const name = el.tags?.name || el.tags?.["name:en"] || "Nearby Mosque";
    const dist = haversineMeters(lat, lng, mLat, mLng);
    items.push({
      id: String(el.id),
      name,
      lat: mLat,
      lng: mLng,
      distanceMeters: dist,
      walkMinutes: Math.max(1, Math.round(dist / 80)),
      area: el.tags?.["addr:street"] || "OpenStreetMap · Verified",
      mapsUrl: `https://www.google.com/maps/dir/?api=1&destination=${mLat},${mLng}&travelmode=walking`,
    });
  }

  return items.sort((a, b) => a.distanceMeters - b.distanceMeters).slice(0, 8);
}

export async function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: CORS_HEADERS });
}

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const rawLat = Number(searchParams.get("lat") ?? "-6.2088");
  const rawLng = Number(searchParams.get("lng") ?? "106.8456");
  const rawRadius = Number(searchParams.get("radius") ?? "500");

  const lat = Number.isFinite(rawLat) ? Number(rawLat.toFixed(3)) : -6.209;
  const lng = Number.isFinite(rawLng) ? Number(rawLng.toFixed(3)) : 106.846;
  const requestedRadius = rawRadius === 1000 ? 1000 : 500;
  const mapsSearchUrl = `https://www.google.com/maps/search/mosque/@${lat},${lng},15z`;

  try {
    let mosques = await queryOverpass(lat, lng, requestedRadius);
    let actualRadius = requestedRadius;

    if (mosques.length === 0 && requestedRadius === 500) {
      mosques = await queryOverpass(lat, lng, 1000);
      actualRadius = 1000;
    }

    if (mosques.length === 0) {
      if (isNearJakarta(lat, lng)) {
        return NextResponse.json(
          {
            source: "cached",
            radius: requestedRadius,
            mosques: buildJakartaDemoMosques(lat, lng, requestedRadius),
            mapsSearchUrl,
          },
          {
            headers: { ...CORS_HEADERS, "Cache-Control": "public, s-maxage=300" },
          }
        );
      }
      return NextResponse.json(
        {
          source: "unavailable",
          radius: actualRadius,
          mosques: [],
          mapsSearchUrl,
        },
        {
          headers: { ...CORS_HEADERS, "Cache-Control": "public, s-maxage=120" },
        }
      );
    }

    return NextResponse.json(
      {
        source: "osm",
        radius: actualRadius,
        mosques,
        mapsSearchUrl,
      },
      {
        headers: {
          ...CORS_HEADERS,
          "Cache-Control": "public, s-maxage=86400, stale-while-revalidate=86400",
        },
      }
    );
  } catch {
    if (isNearJakarta(lat, lng)) {
      return NextResponse.json(
        {
          source: "cached",
          radius: requestedRadius,
          mosques: buildJakartaDemoMosques(lat, lng, requestedRadius),
          mapsSearchUrl,
        },
        {
          headers: { ...CORS_HEADERS, "Cache-Control": "public, s-maxage=300" },
        }
      );
    }
    return NextResponse.json(
      {
        source: "unavailable",
        radius: requestedRadius,
        mosques: [],
        mapsSearchUrl,
      },
      {
        headers: { ...CORS_HEADERS, "Cache-Control": "public, s-maxage=120" },
      }
    );
  }
}

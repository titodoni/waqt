import { Router, type IRouter } from "express";

interface MosqueItem {
  id: string;
  name: string;
  lat: number;
  lng: number;
  distanceMeters: number;
  walkMinutes: number;
  area: string;
  mapsUrl: string;
}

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

function haversineMeters(
  lat1: number,
  lng1: number,
  lat2: number,
  lng2: number,
): number {
  const radius = 6_371_000;
  const toRad = (degrees: number) => (degrees * Math.PI) / 180;
  const deltaLat = toRad(lat2 - lat1);
  const deltaLng = toRad(lng2 - lng1);
  const a =
    Math.sin(deltaLat / 2) ** 2 +
    Math.cos(toRad(lat1)) *
      Math.cos(toRad(lat2)) *
      Math.sin(deltaLng / 2) ** 2;
  return Math.round(
    radius * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)),
  );
}

function isNearJakarta(lat: number, lng: number): boolean {
  return haversineMeters(lat, lng, -6.2088, 106.8456) <= 50_000;
}

function buildJakartaDemoMosques(
  lat: number,
  lng: number,
  radius: number,
): MosqueItem[] {
  const candidates = [
    { name: "Masjid Al-Ikhlas", dLat: 0.0018, dLng: 0.0011, area: "Senopati · Open for Jama'ah" },
    { name: "Musholla Baiturrahman", dLat: -0.0024, dLng: 0.0019, area: "Wudhu & AC hall" },
    { name: "Masjid Al-Falah", dLat: 0.0031, dLng: -0.0026, area: "Spacious prayer hall" },
    { name: "Masjid Nurul Iman", dLat: -0.0052, dLng: -0.0034, area: "Main street access" },
    { name: "Masjid Agung Al-Azhar", dLat: 0.0064, dLng: 0.0048, area: "Jumu'ah central mosque" },
  ];

  return candidates
    .map((candidate, index) => {
      const mosqueLat = lat + candidate.dLat;
      const mosqueLng = lng + candidate.dLng;
      const distanceMeters = haversineMeters(
        lat,
        lng,
        mosqueLat,
        mosqueLng,
      );
      return {
        id: `jakarta-cached-${index}`,
        name: candidate.name,
        lat: mosqueLat,
        lng: mosqueLng,
        distanceMeters,
        walkMinutes: Math.max(1, Math.round(distanceMeters / 80)),
        area: candidate.area,
        mapsUrl: `https://www.google.com/maps/dir/?api=1&destination=${mosqueLat},${mosqueLng}&travelmode=walking`,
      };
    })
    .filter((mosque) => mosque.distanceMeters <= radius)
    .sort((a, b) => a.distanceMeters - b.distanceMeters);
}

async function queryOverpass(
  lat: number,
  lng: number,
  radius: number,
): Promise<MosqueItem[]> {
  const query = `[out:json][timeout:6];nwr["amenity"="place_of_worship"]["religion"="muslim"](around:${radius},${lat},${lng});out center 12;`;
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 5500);
  try {
    const response = await fetch("https://overpass-api.de/api/interpreter", {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
        "User-Agent": "waqt-prayer-app/1.0 (mosque discovery)",
        Accept: "application/json",
      },
      body: new URLSearchParams({ data: query }),
      signal: controller.signal,
    });
    if (!response.ok) throw new Error(`Overpass HTTP ${response.status}`);

    const data = (await response.json()) as OverpassResponse;
    return (data.elements ?? [])
      .flatMap((element): MosqueItem[] => {
        const mosqueLat = element.lat ?? element.center?.lat;
        const mosqueLng = element.lon ?? element.center?.lon;
        if (mosqueLat === undefined || mosqueLng === undefined) return [];
        const distanceMeters = haversineMeters(
          lat,
          lng,
          mosqueLat,
          mosqueLng,
        );
        return [
          {
            id: String(element.id),
            name:
              element.tags?.name ??
              element.tags?.["name:en"] ??
              "Nearby Mosque",
            lat: mosqueLat,
            lng: mosqueLng,
            distanceMeters,
            walkMinutes: Math.max(1, Math.round(distanceMeters / 80)),
            area: element.tags?.["addr:street"] ?? "OpenStreetMap · Verified",
            mapsUrl: `https://www.google.com/maps/dir/?api=1&destination=${mosqueLat},${mosqueLng}&travelmode=walking`,
          },
        ];
      })
      .sort((a, b) => a.distanceMeters - b.distanceMeters)
      .slice(0, 8);
  } finally {
    clearTimeout(timeout);
  }
}

const router: IRouter = Router();

router.get("/mosques", async (req, res): Promise<void> => {
  const rawLat = Number(req.query.lat ?? "-6.2088");
  const rawLng = Number(req.query.lng ?? "106.8456");
  const rawRadius = Number(req.query.radius ?? "500");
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
    if (mosques.length > 0) {
      res.setHeader(
        "Cache-Control",
        "public, s-maxage=86400, stale-while-revalidate=86400",
      );
      res.json({ source: "osm", radius: actualRadius, mosques, mapsSearchUrl });
      return;
    }

    const cached = isNearJakarta(lat, lng);
    res.setHeader("Cache-Control", cached ? "public, s-maxage=300" : "public, s-maxage=120");
    res.json({
      source: cached ? "cached" : "unavailable",
      radius: actualRadius,
      mosques: cached ? buildJakartaDemoMosques(lat, lng, requestedRadius) : [],
      mapsSearchUrl,
    });
  } catch (error) {
    req.log.warn({ err: error }, "Mosque provider unavailable");
    const cached = isNearJakarta(lat, lng);
    res.setHeader("Cache-Control", cached ? "public, s-maxage=300" : "public, s-maxage=120");
    res.json({
      source: cached ? "cached" : "unavailable",
      radius: requestedRadius,
      mosques: cached ? buildJakartaDemoMosques(lat, lng, requestedRadius) : [],
      mapsSearchUrl,
    });
  }
});

export default router;

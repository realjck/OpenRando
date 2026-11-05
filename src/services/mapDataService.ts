/**
 * Service to fetch nearby parking spots from the Overpass API.
 */

export interface ParkingPoint {
  id: number;
  lat: number;
  lon: number;
  name: string;
}

/** Thrown when no Overpass instance returned a usable response. */
export class OverpassUnavailableError extends Error {
  constructor(cause: unknown) {
    super("All Overpass API instances failed.", { cause });
    this.name = "OverpassUnavailableError";
  }
}

// One endpoint per operator: free, keyless, worldwide instances listed on
// https://wiki.openstreetmap.org/wiki/Overpass_API. Regional instances are excluded
// because an empty result outside their area would win the race.
const OVERPASS_INSTANCES = [
  "https://overpass-api.de/api/interpreter",
  "https://overpass.private.coffee/api/interpreter",
  "https://maps.mail.ru/osm/tools/overpass/api/interpreter"
];

// Matches the server-side [timeout:30] of the query; slow mirrors can take ~20 s.
const REQUEST_TIMEOUT_MS = 30000;

interface OverpassElement {
  type: string;
  id: number;
  lat?: number;
  lon?: number;
  geometry?: { lat: number; lon: number }[];
  tags?: { name?: string };
}

async function queryInstance(url: string, query: string, signal: AbortSignal): Promise<OverpassElement[]> {
  const response = await fetch(url, { method: "POST", body: query, signal });
  if (!response.ok) throw new Error(`${url} responded ${response.status}`);
  const data = await response.json();
  return data.elements ?? [];
}

/** Reduces nodes and ways to a single point each (ways use the mean of their geometry). */
function toParkingPoints(elements: OverpassElement[]): ParkingPoint[] {
  const points: ParkingPoint[] = [];
  for (const el of elements) {
    let lat: number, lon: number;
    if (el.type === "node" && el.lat !== undefined && el.lon !== undefined) {
      lat = el.lat;
      lon = el.lon;
    } else if (el.geometry?.length) {
      lat = el.geometry.reduce((sum, pt) => sum + pt.lat, 0) / el.geometry.length;
      lon = el.geometry.reduce((sum, pt) => sum + pt.lon, 0) / el.geometry.length;
    } else {
      continue;
    }
    points.push({ id: el.id, lat, lon, name: el.tags?.name || "Parking" });
  }
  return points;
}

/**
 * Queries all Overpass instances in parallel and resolves with the first successful one.
 * Throws OverpassUnavailableError if every instance fails or the timeout elapses.
 */
export async function fetchMapData(
  lat: number,
  lon: number,
  radius: number,
  signal?: AbortSignal
): Promise<ParkingPoint[]> {
  const query = `
    [out:json][timeout:30];
    (
      node["amenity"="parking"](around:${radius}, ${lat}, ${lon});
      way["amenity"="parking"](around:${radius}, ${lat}, ${lon});
    );
    out geom;
  `;

  const controller = new AbortController();
  const onAbort = () => controller.abort();
  signal?.addEventListener("abort", onAbort);
  const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    const elements = await Promise.any(
      OVERPASS_INSTANCES.map(url => queryInstance(url, query, controller.signal))
    );
    return toParkingPoints(elements);
  } catch (err) {
    if (signal?.aborted) throw signal.reason;
    throw new OverpassUnavailableError(err);
  } finally {
    // Cancels the requests still pending once a winner is found.
    controller.abort();
    clearTimeout(timeoutId);
    signal?.removeEventListener("abort", onAbort);
  }
}

const DEMO_STYLE = "https://demotiles.maplibre.org/style.json";
function number(params, key, fallback, min, max) {
  const raw = params.get(key);
  if (!raw?.trim()) return fallback;
  const parsed = Number(raw);
  return Number.isFinite(parsed) ? Math.min(max, Math.max(min, parsed)) : fallback;
}
export function readOptions(params) {
  // Only accept the configured style, not arbitrary URLs from untrusted query parameters.
  return {
    style: DEMO_STYLE,
    center: [number(params, "lng", 0, -180, 180), number(params, "lat", 0, -85.051129, 85.051129)],
    zoom: number(params, "zoom", 1, 0, 22)
  };
}

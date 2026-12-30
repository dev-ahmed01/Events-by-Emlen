// Minimal in-memory sliding-window limiter. Suitable for a single-instance launch
// with honeypot + validation. For multi-instance scale, move to Redis/Upstash.
type Hit = { count: number; reset: number };
const store = new Map<string, Hit>();

const WINDOW_MS = 60 * 60 * 1000;

export function rateLimit(key: string, limit = Number(process.env.ENQUIRY_RATE_LIMIT_PER_HOUR || 10)): { ok: boolean; remaining: number } {
  const now = Date.now();
  const hit = store.get(key);
  if (!hit || now > hit.reset) {
    store.set(key, { count: 1, reset: now + WINDOW_MS });
    return { ok: true, remaining: limit - 1 };
  }
  hit.count += 1;
  return { ok: hit.count <= limit, remaining: Math.max(0, limit - hit.count) };
}

export function clientIp(headers: Headers): string {
  const fwd = headers.get("x-forwarded-for");
  if (fwd) return fwd.split(",")[0].trim();
  return headers.get("x-real-ip") || "unknown";
}

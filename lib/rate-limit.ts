import { createHash } from "node:crypto";

const localWindows = new Map<string, { count: number; resetAt: number }>();

type RateLimitResult =
  | { allowed: true; remaining: number }
  | { allowed: false; retryAfter: number }
  | { allowed: false; unavailable: true };

/**
 * Shared fixed-window limiter using Upstash Redis REST.
 * In development and explicitly opted-in previews, falls back to a process-local map.
 * Production fails closed if the shared store is not configured.
 */
export async function checkRateLimit(
  request: Request,
  scope: string,
  limit = 5,
  windowSeconds = 600
): Promise<RateLimitResult> {
  const forwardedFor = request.headers.get("x-forwarded-for");
  const ip =
    request.headers.get("x-real-ip") ||
    forwardedFor?.split(",")[0]?.trim() ||
    "unknown";
  const digest = createHash("sha256").update(ip).digest("hex").slice(0, 32);
  const key = `ecmoveauto:rate:${scope}:${digest}`;

  const redisUrl = process.env.UPSTASH_REDIS_REST_URL;
  const redisToken = process.env.UPSTASH_REDIS_REST_TOKEN;

  if (redisUrl && redisToken) {
    try {
      const response = await fetch(`${redisUrl.replace(/\/$/, "")}/`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${redisToken}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify([
          "EVAL",
          "local n = redis.call('INCR', KEYS[1]); if n == 1 then redis.call('EXPIRE', KEYS[1], ARGV[1]); end; return n",
          "1",
          key,
          String(windowSeconds),
        ]),
        cache: "no-store",
      });

      if (!response.ok) return { allowed: false, unavailable: true };
      const payload = (await response.json()) as { result?: number };
      if (typeof payload.result !== "number") {
        return { allowed: false, unavailable: true };
      }
      if (payload.result > limit) {
        return { allowed: false, retryAfter: windowSeconds };
      }
      return { allowed: true, remaining: limit - payload.result };
    } catch {
      return { allowed: false, unavailable: true };
    }
  }

  if (process.env.NODE_ENV === "production" && process.env.RATE_LIMIT_ALLOW_IN_MEMORY_PREVIEW !== "true") {
    return { allowed: false, unavailable: true };
  }

  const now = Date.now();
  const current = localWindows.get(key);
  if (!current || current.resetAt <= now) {
    localWindows.set(key, { count: 1, resetAt: now + windowSeconds * 1000 });
    return { allowed: true, remaining: limit - 1 };
  }
  current.count += 1;
  if (current.count > limit) {
    return {
      allowed: false,
      retryAfter: Math.max(1, Math.ceil((current.resetAt - now) / 1000)),
    };
  }
  return { allowed: true, remaining: limit - current.count };
}

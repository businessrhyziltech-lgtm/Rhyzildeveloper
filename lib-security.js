import { Redis } from "@upstash/redis";
import { Ratelimit } from "@upstash/ratelimit";

let redis;
export function getRedis() {
  if (!process.env.UPSTASH_REDIS_REST_URL || !process.env.UPSTASH_REDIS_REST_TOKEN) {
    throw new Error("Rate-limit storage is not configured");
  }
  if (!redis) redis = Redis.fromEnv();
  return redis;
}

export function getClientIp(req) {
  // Vercel's x-real-ip is supplied by the platform; do not trust a client-supplied
  // X-Forwarded-For value as the sole source of identity.
  const ip = req.headers["x-real-ip"];
  return typeof ip === "string" && ip.length <= 64 ? ip : "unknown";
}

export function sameOrigin(req) {
  const origin = req.headers.origin;
  const host = req.headers.host;
  if (!origin || !host) return false;
  try { return new URL(origin).host === host; } catch { return false; }
}

export async function enforceLimit(key, limit, window) {
  const limiter = new Ratelimit({
    redis: getRedis(),
    limiter: Ratelimit.slidingWindow(limit, window),
    analytics: false,
    prefix: "rhyzil:security"
  });
  return limiter.limit(key);
}

export function cleanText(value, maxLength) {
  if (typeof value !== "string") return "";
  return value
    .normalize("NFKC")
    .replace(/<[^>]*>/g, " ")
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, maxLength);
}

export function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, ch => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[ch]);
}

export function json(res, status, body) {
  res.setHeader("Cache-Control", "no-store");
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.status(status).json(body);
}


import { Ratelimit } from "@upstash/ratelimit";
import { createHash } from "node:crypto";
import { redis } from "./redis.js";

const DUPLICATE_WINDOW_SECONDS = 120;

// Maximum 5 requests per IP in 10 minutes
const contactRateLimit = new Ratelimit({
  redis,
  limiter: Ratelimit.slidingWindow(5, "10 m"),
  prefix: "portfolio:contact:rate-limit",
  analytics: false,
});

// Rate limit by IP
export async function checkRateLimit(ip) {
  return contactRateLimit.limit(ip);
}



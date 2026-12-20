
import { Ratelimit } from "@upstash/ratelimit";
import { createHash } from "node:crypto";
import { redis } from "./redis.js";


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

const DUPLICATE_WINDOW_SECONDS = 120;

// Normalize and hash message content
function createMessageHash({ name, email, message }) {
  const normalized = [
    name.trim().toLowerCase(),
    email.trim().toLowerCase(),
    message.trim().toLowerCase(),
  ].join("|");

  return createHash("sha256").update(normalized).digest("hex");
}

function createDuplicateKey(data) {
  const hash = createMessageHash(data);
  return `portfolio:contact:duplicate:${hash}`;
}


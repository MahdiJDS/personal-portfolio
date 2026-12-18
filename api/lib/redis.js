import dotenv from "dotenv";
import { Redis } from "@upstash/redis";

// Load local environment variables
dotenv.config({ path: ".env.local" });

// Initialize Redis
export const redis = Redis.fromEnv();
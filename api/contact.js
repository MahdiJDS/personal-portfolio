import emailjs from "@emailjs/nodejs";
import { z } from "zod";

import {
    checkRateLimit,
    reserveDuplicate,
    releaseDuplicate,
} from "./lib/spam-protection.js";

const MAX_BODY_SIZE = 10 * 1024; // 10 KB

const contactSchema = z.object({
    name: z
        .string()
        .trim()
        .min(2, "Name must contain at least 2 characters.")
        .max(80, "Name is too long."),

    email: z
        .string()
        .trim()
        .email("Invalid email address.")
        .max(254, "Email is too long."),

    message: z
        .string()
        .trim()
        .min(10, "Message must contain at least 10 characters.")
        .max(500, "Message is too long."),

    website: z
        .string()
        .max(200)
        .optional()
        .default(""),
});
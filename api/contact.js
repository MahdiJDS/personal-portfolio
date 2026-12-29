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

async function sendContactEmail({ name, email, message }) {
    const {
        VITE_EMAILJS_SERVICE_ID,
        VITE_EMAILJS_TEMPLATE_ID,
        VITE_EMAILJS_PUBLIC_KEY,
        VITE_EMAILJS_PRIVATE_KEY,
    } = process.env;



    if (
        !VITE_EMAILJS_SERVICE_ID ||
        !VITE_EMAILJS_TEMPLATE_ID ||
        !VITE_EMAILJS_PUBLIC_KEY ||
        !VITE_EMAILJS_PRIVATE_KEY
    ) {
        throw new Error("EmailJS environment variables are missing.");
    }

    await emailjs.send(
        VITE_EMAILJS_SERVICE_ID,
        VITE_EMAILJS_TEMPLATE_ID,
        {
            name,
            email,
            message,
            reply_to: email,
        },
        {
            publicKey: VITE_EMAILJS_PUBLIC_KEY,
            privateKey: VITE_EMAILJS_PRIVATE_KEY,
        }
    );
}

export default async function handler(req, res) {
    res.setHeader("Cache-Control", "no-store");

    if (req.method !== "POST") {
        res.setHeader("Allow", "POST");

        return res.status(405).json({
            success: false,
            message: "Method not allowed.",
        });
    }

    if (
        !req.headers["content-type"]?.includes("application/json")
    ) {
        return res.status(415).json({
            success: false,
            message: "Content-Type must be application/json.",
        });
    }

    const bodySize = Buffer.byteLength(
        typeof req.body === "string"
            ? req.body
            : JSON.stringify(req.body ?? {}),
        "utf8"
    );

    if (bodySize > MAX_BODY_SIZE) {
        return res.status(413).json({
            success: false,
            message: "Request body is too large.",
        });
    }


    const validation = contactSchema.safeParse(req.body);

    if (!validation.success) {
        return res.status(400).json({
            success: false,
            message: "Please check your input.",
            errors: validation.error.flatten().fieldErrors,
        });
    }

    const { name, email, message } = validation.data;

    if (
        typeof req.body.website === "string" &&
        req.body.website.trim() !== ""
    ) {
        return res.status(202).json({
            success: true,
            message: "Message received successfully.",
        });
    }

    function getClientIp(req) {
        const forwardedFor = req.headers["x-forwarded-for"];

        const forwardedIp = Array.isArray(forwardedFor)
            ? forwardedFor[0]?.split(",")[0]?.trim()
            : forwardedFor?.split(",")[0]?.trim();

        if (forwardedIp) {
            return forwardedIp;
        }

        if (process.env.NODE_ENV !== "production") {
            return req.socket?.remoteAddress || "127.0.0.1";
        }

        return null;
    }

    const ip = getClientIp(req);

    if (!ip) {
        return res.status(503).json({
            success: false,
            message: "Unable to process your request right now.",
        });
    }

    try {
        const rateLimit = await checkRateLimit(ip);

        if (!rateLimit.success) {
            return res.status(429).json({
                success: false,
                message: "Too many requests. Please try again later.",
            });
        }
    } catch (error) {
        console.error("Rate limit error:", error);

        return res.status(503).json({
            success: false,
            message: "Service temporarily unavailable.",
        });
    }

    let duplicateReservation;

    try {
        duplicateReservation = await reserveDuplicate({
            name,
            email,
            message,
        });

        if (duplicateReservation.isDuplicate) {
            return res.status(409).json({
                success: false,
                message: "This message has already been submitted.",
            });
        }
    } catch (error) {
        console.error("Duplicate detection error:", error);

        return res.status(503).json({
            success: false,
            message: "Service temporarily unavailable.",
        });
    }

    try {
        await sendContactEmail({
            name,
            email,
            message,
        });

        return res.status(200).json({
            success: true,
            message: "Your message has been sent successfully.",
        });
    } catch (error) {
        console.error("EmailJS sending error:", error);

        try {
            await releaseDuplicate(duplicateReservation?.key);
        } catch (redisError) {
            console.error("Duplicate reservation cleanup error:", redisError);
        }

        return res.status(502).json({
            success: false,
            message: "Unable to send your message. Please try again later.",
        });
    }
}
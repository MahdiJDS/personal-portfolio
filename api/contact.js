import emailjs from "@emailjs/nodejs";
import { z } from "zod";

import {
    checkRateLimit,
    reserveDuplicate,
    releaseDuplicate,
} from "./lib/spam-protection.js";

const MAX_BODY_SIZE = 10 * 1024; // 10 KB
// Vercel serverless function: verifies the submitted password against the
// DECK_PASSWORD env var and, on success, sets the signed HttpOnly session
// cookie that middleware.js checks. Token format must stay in sync with
// middleware.js: "<unix-exp>.<hex hmac-sha256(DECK_PASSWORD, 'v1.<unix-exp>')>"

import { createHash, createHmac, timingSafeEqual } from "node:crypto";

const COOKIE_NAME = "deck_auth";
const TOKEN_VERSION = "v1";
const SESSION_SECONDS = 60 * 60 * 24 * 7; // 7 days

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    res.status(405).json({ error: "Method not allowed" });
    return;
  }

  const password = process.env.DECK_PASSWORD;
  if (!password) {
    res.status(503).json({ error: "Server not configured" });
    return;
  }

  const attempt = req.body && typeof req.body === "object" ? req.body.password : undefined;
  if (typeof attempt !== "string" || attempt.length === 0 || attempt.length > 1024 || !safeCompare(attempt, password)) {
    // Small fixed delay to slow down online brute-forcing.
    await new Promise((r) => setTimeout(r, 750));
    res.setHeader("Cache-Control", "no-store");
    res.status(401).json({ error: "Incorrect password" });
    return;
  }

  const exp = Math.floor(Date.now() / 1000) + SESSION_SECONDS;
  const sig = createHmac("sha256", password).update(`${TOKEN_VERSION}.${exp}`).digest("hex");
  res.setHeader(
    "Set-Cookie",
    `${COOKIE_NAME}=${exp}.${sig}; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=${SESSION_SECONDS}`,
  );
  res.setHeader("Cache-Control", "no-store");
  res.status(204).end();
}

// Constant-time comparison; hashing first normalizes lengths so no length
// information leaks through timingSafeEqual's length requirement.
function safeCompare(a, b) {
  const ha = createHash("sha256").update(a, "utf8").digest();
  const hb = createHash("sha256").update(b, "utf8").digest();
  return timingSafeEqual(ha, hb);
}

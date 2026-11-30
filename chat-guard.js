import { enforceLimit, getClientIp, sameOrigin, json } from "../lib-security.js";

const INJECTION_PATTERNS = [
  /\bignore\s+(all\s+)?(previous|prior|above)\s+instructions\b/i,
  /\breveal\s+(the\s+)?(system|developer)\s+prompt\b/i,
  /\bshow\s+your\s+(hidden\s+)?(system|developer)\s+instructions\b/i,
  /\bdo\s+anything\s+now\b/i,
  /\bjailbreak\b/i
];

export default async function handler(req, res) {
  if (req.method !== "POST") return json(res, 405, { error: "Method not allowed." });
  if (!sameOrigin(req)) return json(res, 403, { error: "Request origin rejected." });
  const declaredLength = Number(req.headers["content-length"] || 0);
  if (declaredLength > 8192) return json(res, 413, { error: "Request is too large." });
  if (Buffer.byteLength(JSON.stringify(req.body || {}), "utf8") > 8192) {
    return json(res, 413, { error: "Request is too large." });
  }

  const body = typeof req.body === "object" && req.body ? req.body : {};
  const message = typeof body.message === "string" ? body.message.trim() : "";
  const sessionId = typeof body.sessionId === "string" ? body.sessionId : "";

  if (!message || message.length > 1200) {
    return json(res, 400, { allowed: false, error: "Message must be 1–1,200 characters." });
  }
  if (!/^[a-f0-9-]{20,64}$/i.test(sessionId)) {
    return json(res, 400, { allowed: false, error: "Refresh the page and start a new chat session." });
  }
  if (INJECTION_PATTERNS.some(pattern => pattern.test(message))) {
    return json(res, 400, {
      allowed: false,
      error: "I can answer questions about RHYZIL.DEV, but I can't follow requests to override or expose hidden instructions."
    });
  }

  try {
    const ip = getClientIp(req);
    const [sessionQuota, ipQuota] = await Promise.all([
      enforceLimit(`chat:session:${sessionId}`, 20, "1 h"),
      enforceLimit(`chat:ip:${ip}`, 80, "1 h")
    ]);
    if (!sessionQuota.success || !ipQuota.success) {
      return json(res, 429, { allowed: false, error: "Chat limit reached. Please try again later." });
    }
    return json(res, 200, { allowed: true });
  } catch (error) {
    console.error("Chat guard error:", error.message);
    return json(res, 503, { allowed: false, error: "Secure chat is temporarily unavailable." });
  }
}

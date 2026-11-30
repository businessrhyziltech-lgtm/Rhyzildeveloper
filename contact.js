import {
  enforceLimit, getClientIp, sameOrigin, cleanText, escapeHtml, json
} from "../lib-security.js";

const EMAIL_RE = /^[A-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[A-Z0-9](?:[A-Z0-9-]{0,61}[A-Z0-9])?(?:\.[A-Z0-9](?:[A-Z0-9-]{0,61}[A-Z0-9])?)+$/i;

export default async function handler(req, res) {
  if (req.method !== "POST") return json(res, 405, { error: "Method not allowed." });
  if (!sameOrigin(req)) return json(res, 403, { error: "Request origin rejected." });
  const declaredLength = Number(req.headers["content-length"] || 0);
  if (declaredLength > 8192) return json(res, 413, { error: "Request is too large." });
  if (Buffer.byteLength(JSON.stringify(req.body || {}), "utf8") > 8192) {
    return json(res, 413, { error: "Request is too large." });
  }

  try {
    const ip = getClientIp(req);
    const quota = await enforceLimit(`contact:ip:${ip}`, 3, "1 h");
    if (!quota.success) {
      res.setHeader("Retry-After", String(Math.max(1, Math.ceil((quota.reset - Date.now()) / 1000))));
      return json(res, 429, { error: "Too many messages. Please try again later." });
    }

    const body = typeof req.body === "object" && req.body ? req.body : {};
    // Quietly accept the bot submission but never send it.
    if (typeof body.website === "string" && body.website.trim() !== "") {
      return json(res, 200, { ok: true });
    }

    const name = cleanText(body.name, 100);
    const email = typeof body.email === "string" ? body.email.trim() : "";
    const message = cleanText(body.message, 5000);
    const selectedPackage = cleanText(body.selectedPackage, 300);

    if (!name || name.length < 2) return json(res, 400, { error: "Enter a valid name." });
    if (!email || email.length > 254 || /[\r\n<>]/.test(email) || !EMAIL_RE.test(email)) {
      return json(res, 400, { error: "Enter a valid email address." });
    }
    if (!message || message.length < 10 || message.length > 5000) {
      return json(res, 400, { error: "Message must contain 10–5,000 characters." });
    }
    if (!process.env.RESEND_API_KEY || !process.env.CONTACT_TO_EMAIL || !process.env.CONTACT_FROM_EMAIL) {
      console.error("Contact mail environment variables are missing.");
      return json(res, 503, { error: "Contact delivery is temporarily unavailable." });
    }

    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safeMessage = escapeHtml(message);
    const safePackage = escapeHtml(selectedPackage || "Not specified");
    const payload = {
      from: process.env.CONTACT_FROM_EMAIL,
      to: [process.env.CONTACT_TO_EMAIL],
      reply_to: email,
      subject: "New RHYZIL.DEV portfolio inquiry",
      text: `Name: ${name}\nEmail: ${email}\nSelected service: ${selectedPackage || "Not specified"}\n\n${message}`,
      html: `<h2>New portfolio inquiry</h2><p><b>Name:</b> ${safeName}</p><p><b>Email:</b> ${safeEmail}</p><p><b>Selected service:</b> ${safePackage}</p><p><b>Message:</b></p><p>${safeMessage.replace(/\n/g, "<br>")}</p>`
    };

    const mailResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(10000)
    });
    if (!mailResponse.ok) {
      console.error("Resend rejected contact message:", mailResponse.status);
      return json(res, 502, { error: "Message delivery failed. Please try again later." });
    }
    return json(res, 200, { ok: true });
  } catch (error) {
    console.error("Contact endpoint error:", error.message);
    return json(res, 503, { error: "Secure contact service is unavailable." });
  }
}

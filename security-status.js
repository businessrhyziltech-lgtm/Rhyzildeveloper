import { json } from "../lib-security.js";

export default function handler(req, res) {
  if (req.method !== "GET") return json(res, 405, { error: "Method not allowed." });
  return json(res, 200, {
    ok: true,
    checks: ["https-at-browser", "csp-response-header", "security-response-headers"],
    note: "The browser verifies response headers on this same-origin endpoint."
  });
}

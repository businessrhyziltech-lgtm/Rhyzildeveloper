# RHYZIL.DEV security layer (Vercel)

## Deploy
1. Keep `index.html`, `api/`, `lib-security.js`, `package.json`, and `vercel.json` at the project root.
2. In Vercel, add the environment variables from `.env.example` for Production, Preview, and Development as appropriate.
3. Create an Upstash Redis database and copy its REST URL/token into Vercel.
4. Verify a sending domain in Resend. Set `CONTACT_FROM_EMAIL` to an address on that verified domain and `CONTACT_TO_EMAIL` to the inbox that should receive inquiries.
5. Deploy with Node.js 20 or newer. Run `npm install` before local development/deployment if your workflow requires a lockfile.

## Endpoints
- `POST /api/contact`: same-origin check, hidden honeypot, server-side validation, HTML stripping, header-injection rejection, 3/IP/hour sliding-window limit, Resend delivery.
- `POST /api/chat-guard`: 1,200-character cap, basic prompt-injection phrase rejection, 20/session/hour and 80/IP/hour limits.
- `GET /api/security-status`: same-origin endpoint whose response headers are inspected by the About widget.

## Important architecture notes
- The current Rhyzil.Dev Assistant remains a deterministic, browser-side FAQ/rule-based assistant. It does not call an LLM and does not execute tools. `/api/chat-guard` protects its usage and blocks obvious override attempts. If an LLM is added later, keep its API key on the server, pass only bounded history, use a system prompt, treat retrieved content as untrusted, and validate tool calls server-side.
- Browser-side validation and the session ID are convenience signals only. The API enforces limits; IP throttling is the stronger cross-session control. Upstash Redis is required; endpoints fail closed if it is unavailable.
- The email and phone buttons delay revealing contact details until clicked. This is obfuscation, not access control: determined scrapers can run JavaScript or inspect the source. Consider a contact form-only approach or a dedicated public alias/VoIP number.
- The CSP uses hashes for the page's exact inline scripts. If you edit any inline script block, regenerate the SHA-256 hashes in `vercel.json` or the browser will block that script. `style-src 'unsafe-inline'` remains for the existing page's many inline style attributes; move styles to a stylesheet and remove inline style attributes to eliminate that allowance.
- `Integrity (SRI)` intentionally says NOT VERIFIED. The existing third-party stylesheets must each have a verified `integrity` hash before the page can honestly report complete SRI coverage.
- The About widget verifies HTTPS at the browser protocol level and checks response headers returned by the same-origin endpoint. It cannot inspect the TLS certificate chain, negotiated TLS version, server configuration beyond exposed headers, or prove absence of vulnerabilities.

## Hosting-specific notes
- The included API source uses Vercel Node.js Functions (`/api/*.js`). `deploy-configs/netlify/_headers` and `deploy-configs/apache/.htaccess` are header examples only; they do not magically run Vercel functions. On Netlify, port the handlers to `netlify/functions` and update the browser fetch URLs, or deploy the API on Vercel. On Apache, implement equivalent PHP/Node endpoints and Redis limits before using the modified form.
- Apache requires `mod_headers` and `AllowOverride` to permit `.htaccess`. Remove `env=HTTPS` from the HSTS line if your Apache deployment uses a different TLS environment variable; send HSTS only over HTTPS.

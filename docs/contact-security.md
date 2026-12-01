# Contact form security setup

The form fails closed until every server-side variable is set. Direct email and LinkedIn links remain usable.

1. Create a managed Cloudflare Turnstile widget for www.xanmoy.dev and xanmoy.dev.
2. Create an Upstash Redis database.
3. Add the following environment variables in Vercel Production (and redeploy):
   - NEXT_PUBLIC_TURNSTILE_SITE_KEY (public widget site key)
   - TURNSTILE_SECRET_KEY (secret)
   - UPSTASH_REDIS_REST_URL
   - UPSTASH_REDIS_REST_TOKEN (read/write secret)
   - CONTACT_RATE_SECRET (random 32-byte secret)
   - RESEND_API_KEY (sending-only key, restricted to sender domain where possible)
4. Revoke a suspected exposed Resend key in Resend, replace it in Vercel, and redeploy. Ensure obsolete deployments cannot use a valid old key.

Server-side protections: same-origin request check, bounded JSON body, honeypot, input validation, selected placeholder/disposable-domain blocklist, Turnstile hostname/action verification, persistent atomic Redis rate limits (3 per IP per rolling-start hour, 2 per address per 24 hours, 20 total per 24 hours), MX lookup and fixed email recipient. Quotas are counted before DNS lookup and delivery, including failures. Rate limits are fixed windows starting at the first counted request. No OTP or verification emails are sent.

A valid MX record and human verification do not prove mailbox ownership. The reply-to address is explicitly unverified. Exact mailbox ownership requires a separate verified identity flow. The blocklist is intentionally limited; not every disposable address can be recognized. MX-only validation can reject legitimate domains that accept mail via fallback A records. The IP header is intended for Vercel deployments; requests without it share a bucket.

Test invalid origin, missing/expired token, replay, blocked domain, malformed email, quota exhaustion, missing configuration and valid submission before enabling production. Never paste server secrets into a public repository.

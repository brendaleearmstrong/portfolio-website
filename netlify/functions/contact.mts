import type { Config, Context } from "@netlify/functions"

// Receives the contact form and forwards it to Zapier (which can route it on
// to HubSpot and/or Notion). The webhook address is a secret: it lives only in
// the CONTACT_WEBHOOK_URL environment variable, never in the browser.

const TOPICS = ["Full-time role", "New project", "Retainer", "eBooks & Guides", "Something else"]
const LIMITS = { name: 120, email: 200, subject: 60, message: 5000 }
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

const reply = (status: number, body: Record<string, unknown>) =>
  Response.json(body, { status, headers: { "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" } })

export default async (req: Request, context: Context) => {
  if (req.method !== "POST") return reply(405, { ok: false, error: "Method not allowed" })
  if (!(req.headers.get("content-type") || "").includes("application/json")) {
    return reply(415, { ok: false, error: "Unsupported content type" })
  }

  let data: Record<string, unknown>
  try {
    const raw = await req.text()
    if (raw.length > 20_000) return reply(413, { ok: false, error: "Message too long" })
    data = JSON.parse(raw)
  } catch {
    return reply(400, { ok: false, error: "Invalid request" })
  }

  const field = (k: keyof typeof LIMITS) => (typeof data[k] === "string" ? (data[k] as string).trim() : "")
  const name = field("name"), email = field("email"), subject = field("subject"), message = field("message")

  // Bots: a hidden field people never see, and a form filled in impossibly fast.
  const honeypot = typeof data.website === "string" ? data.website.trim() : ""
  const elapsed = Number(data.elapsed)
  if (honeypot || !Number.isFinite(elapsed) || elapsed < 3000) {
    return reply(200, { ok: true }) // look successful, send nothing
  }

  if (!name || !email || !message) return reply(400, { ok: false, error: "Please fill in every field" })
  if (!EMAIL.test(email)) return reply(400, { ok: false, error: "Please check your email address" })
  for (const k of Object.keys(LIMITS) as (keyof typeof LIMITS)[]) {
    if (field(k).length > LIMITS[k]) return reply(400, { ok: false, error: "Message too long" })
  }

  const webhook = Netlify.env.get("CONTACT_WEBHOOK_URL")
  if (!webhook) {
    console.error("contact: CONTACT_WEBHOOK_URL is not set")
    return reply(503, { ok: false, error: "The form is not set up yet" })
  }

  const payload = {
    name,
    email,
    topic: TOPICS.includes(subject) ? subject : "Something else",
    message,
    language: data.language === "no" ? "no" : "en",
    page: "brendaarmstrong.ca/contact",
    submitted_at: new Date().toISOString(),
    country: context.geo?.country?.code ?? null,
  }

  try {
    const res = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(10_000),
    })
    if (!res.ok) {
      console.error(`contact: webhook answered ${res.status}`) // no personal data in logs
      return reply(502, { ok: false, error: "Could not send right now" })
    }
  } catch {
    console.error("contact: webhook request failed")
    return reply(502, { ok: false, error: "Could not send right now" })
  }

  return reply(200, { ok: true })
}

export const config: Config = {
  path: "/api/contact",
  method: "POST",
  rateLimit: { action: "rate_limit", aggregateBy: ["ip", "domain"], windowSize: 60, windowLimit: 5 },
}

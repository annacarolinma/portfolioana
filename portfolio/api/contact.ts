/**
 * POST /api/contact
 * Vercel serverless function that receives the contact form and sends it
 * to Ana's inbox through the Resend API. The API key stays on the server.
 *
 * Environment variables (Vercel → Settings → Environment Variables):
 *   RESEND_API_KEY    API key from resend.com (secret, no VITE_ prefix)
 *   CONTACT_TO_EMAIL  inbox that receives the messages
 *   CONTACT_FROM      optional sender, e.g. "Portfolio <contato@seudominio.com>".
 *                     Without a verified domain, Resend only allows
 *                     "onboarding@resend.dev", which delivers to the account owner.
 */

type Req = { method?: string; body?: unknown };
type Res = {
  status: (code: number) => Res;
  json: (data: unknown) => void;
  setHeader: (name: string, value: string) => void;
};

const LIMITS = { name: 100, email: 200, message: 5000 };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function asText(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

export default async function handler(req: Req, res: Res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed" });
  }

  const body = (typeof req.body === "string" ? safeParse(req.body) : req.body) as Record<string, unknown> | null;
  if (!body || typeof body !== "object") {
    return res.status(400).json({ error: "Invalid request" });
  }

  // Honeypot: real people never see or fill this field, bots usually do.
  // Pretend it worked so the bot doesn't retry.
  if (asText(body.company)) {
    return res.status(200).json({ ok: true });
  }

  const name = asText(body.name);
  const email = asText(body.email);
  const message = asText(body.message);

  if (!name || !email || !message) {
    return res.status(400).json({ error: "Please fill in name, email and message." });
  }
  if (!EMAIL_RE.test(email)) {
    return res.status(400).json({ error: "Please use a valid email address." });
  }
  if (name.length > LIMITS.name || email.length > LIMITS.email || message.length > LIMITS.message) {
    return res.status(400).json({ error: "Message is too long." });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM || "Portfolio <onboarding@resend.dev>";

  if (!apiKey || !to) {
    console.error("Missing RESEND_API_KEY or CONTACT_TO_EMAIL");
    return res.status(500).json({ error: "Email service is not configured." });
  }

  const html = `
    <div style="font-family:Inter,Arial,sans-serif;font-size:15px;color:#1a1625;line-height:1.6">
      <h2 style="margin:0 0 16px">New message from your portfolio</h2>
      <p style="margin:0"><strong>Name:</strong> ${escapeHtml(name)}</p>
      <p style="margin:0 0 16px"><strong>Email:</strong> ${escapeHtml(email)}</p>
      <div style="padding:16px;border-radius:8px;background:#f4f1fa;white-space:pre-wrap">${escapeHtml(message)}</div>
    </div>`;

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: email,
        subject: `Portfolio: message from ${name.slice(0, 60)}`,
        html,
        text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
      }),
    });

    if (!response.ok) {
      console.error("Resend error", response.status, await response.text());
      return res.status(502).json({ error: "Could not send the message." });
    }

    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error("Resend request failed", err);
    return res.status(502).json({ error: "Could not send the message." });
  }
}

function safeParse(text: string) {
  try {
    return JSON.parse(text);
  } catch {
    return null;
  }
}

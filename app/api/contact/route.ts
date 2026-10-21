import { NextResponse } from "next/server";

/**
 * Contact form → Brevo transactional email.
 * Sends each submission to the business inbox (pixelestateofficial@gmail.com)
 * with the visitor's address as reply-to.
 * Needs BREVO_API_KEY in the environment; optional BREVO_SENDER_EMAIL
 * (must be a Brevo-verified sender; defaults to the business inbox).
 * Without the key, returns 501 and the form falls back to the mail app.
 */
export async function POST(req: Request) {
  const apiKey = process.env.BREVO_API_KEY;
  if (!apiKey) {
    return NextResponse.json({ error: "not_configured" }, { status: 501 });
  }

  let data: { name?: string; email?: string; message?: string };
  try {
    data = await req.json();
  } catch {
    return NextResponse.json({ error: "bad_request" }, { status: 400 });
  }

  const name = (data.name || "").trim();
  const email = (data.email || "").trim();
  const message = (data.message || "").trim();
  if (!name || !email || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: "invalid_fields" }, { status: 400 });
  }

  const sender = process.env.BREVO_SENDER_EMAIL || "pixelestateofficial@gmail.com";

  const res = await fetch("https://api.brevo.com/v3/smtp/email", {
    method: "POST",
    headers: {
      "api-key": apiKey,
      "content-type": "application/json",
      accept: "application/json",
    },
    body: JSON.stringify({
      sender: { name: "Pixel Estate Media website", email: sender },
      to: [{ email: "pixelestateofficial@gmail.com" }],
      replyTo: { email, name },
      subject: `New enquiry from ${name} — Pixel Estate Media website`,
      textContent: `Name: ${name}\nEmail: ${email}\n\n${message}`,
    }),
  });

  if (!res.ok) {
    return NextResponse.json({ error: "send_failed" }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}

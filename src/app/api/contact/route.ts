import { NextResponse } from "next/server";
import { SITE } from "@/data/site";

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const RATE_LIMIT_MAX = 5;
const ipHits = new Map<string, number[]>();

function clean(value: unknown, maxLen: number): string {
  if (typeof value !== "string") return "";
  return value
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "")
    .trim()
    .slice(0, maxLen);
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const hits = (ipHits.get(ip) ?? []).filter(
    (t) => now - t < RATE_LIMIT_WINDOW_MS
  );
  if (hits.length >= RATE_LIMIT_MAX) {
    ipHits.set(ip, hits);
    return true;
  }
  hits.push(now);
  ipHits.set(ip, hits);
  return false;
}

export async function POST(req: Request) {
  try {
    const ip =
      req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      req.headers.get("x-real-ip") ||
      "unknown";

    if (isRateLimited(ip)) {
      return NextResponse.json(
        { error: "Too many requests. Please try again in a few minutes." },
        { status: 429 }
      );
    }

    const body = (await req.json()) as Record<string, unknown>;

    // Anti-spam honeypot check
    if (clean(body.website_url, 200).length > 0) {
      return NextResponse.json({ ok: true });
    }

    const fullName = clean(body.fullName, 100);
    const email = clean(body.email, 160);
    const company = clean(body.company, 120);
    const phone = clean(body.phone, 40);
    const service = clean(body.service, 100);
    const timeline = clean(body.timeline, 60);
    const details = clean(body.details, 2000);

    if (!fullName || !email || !phone || !service || !details) {
      return NextResponse.json(
        { error: "Please fill in all required fields." },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    const stripEnv = (v: string | undefined) =>
      (v ?? "").trim().replace(/^["']|["']$/g, "");

    const apiKey = stripEnv(process.env.RESEND_API_KEY);
    const toEmail = stripEnv(process.env.CONTACT_TO_EMAIL) || SITE.email;
    const fromEmail =
      stripEnv(process.env.RESEND_FROM_EMAIL) ||
      "Scarab Tec <onboarding@resend.dev>";

    if (!apiKey) {
      return NextResponse.json(
        {
          error:
            "Email service is not configured yet. Please add RESEND_API_KEY to your environment variables.",
        },
        { status: 503 }
      );
    }

    const subject = `New Project Inquiry: ${service} — ${fullName}`;
    const textBody = [
      "New Project Inquiry — Scarab Tec",
      "--------------------------------",
      `Name: ${fullName}`,
      `Email: ${email}`,
      company ? `Company: ${company}` : null,
      `Phone: ${phone}`,
      `Service: ${service}`,
      timeline ? `Timeline: ${timeline}` : null,
      "",
      "Project Details:",
      details,
    ]
      .filter((line) => line !== null)
      .join("\n");

    const htmlBody = `
      <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; max-width: 600px; margin: 0 auto; background: #06090f; color: #f3f6ff; border: 1px solid #1b283d; border-radius: 14px; overflow: hidden;">
        <div style="padding: 20px 24px; background: linear-gradient(135deg, #071929, #0a2540); border-bottom: 1px solid #1b283d;">
          <h2 style="margin: 0; font-size: 18px; color: #3ce7ff;">New Project Inquiry — Scarab Tec</h2>
        </div>
        <div style="padding: 24px; line-height: 1.6; font-size: 14px;">
          <p style="margin: 0 0 8px;"><strong>Name:</strong> ${escapeHtml(fullName)}</p>
          <p style="margin: 0 0 8px;"><strong>Email:</strong> <a href="mailto:${escapeHtml(email)}" style="color: #3ce7ff;">${escapeHtml(email)}</a></p>
          ${company ? `<p style="margin: 0 0 8px;"><strong>Company:</strong> ${escapeHtml(company)}</p>` : ""}
          <p style="margin: 0 0 8px;"><strong>Phone / WhatsApp:</strong> ${escapeHtml(phone)}</p>
          <p style="margin: 0 0 8px;"><strong>Service:</strong> ${escapeHtml(service)}</p>
          ${timeline ? `<p style="margin: 0 0 16px;"><strong>Timeline:</strong> ${escapeHtml(timeline)}</p>` : ""}
          <div style="padding: 14px; background: #0b1220; border: 1px solid #1b283d; border-radius: 10px; white-space: pre-wrap;">${escapeHtml(details)}</div>
        </div>
      </div>
    `;

    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: email,
        subject,
        text: textBody,
        html: htmlBody,
      }),
    });

    if (!res.ok) {
      const errText = await res.text();
      console.error("Resend error:", errText);
      return NextResponse.json(
        { error: "Could not send email right now. Please try WhatsApp instead." },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Contact API error:", err);
    return NextResponse.json(
      { error: "Unexpected error while sending your message." },
      { status: 500 }
    );
  }
}

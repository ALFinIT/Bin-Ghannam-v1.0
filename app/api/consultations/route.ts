import { NextResponse } from "next/server";
import { getServerSupabase } from "@/lib/supabase";

type ConsultationPayload = {
  website?: string; // honeypot — must stay empty for real users
  name?: string;
  email?: string;
  phone?: string;
  service?: string;
  serviceArea?: string;
  company?: string;
  entityType?: string;
  preferredContact?: string;
  consent?: boolean | string;
  message?: string;
};

export async function POST(request: Request) {
  const payload = (await request.json().catch(() => null)) as ConsultationPayload | null;

  // Honeypot: the hidden `website` field is invisible to humans. If it is
  // filled, the request is almost certainly a bot — return a fake success and
  // deliver nothing.
  if (payload?.website) {
    return NextResponse.json({ ok: true });
  }

  if (!payload?.name || !payload?.email) {
    return NextResponse.json({ error: "Name and email are required." }, { status: 400 });
  }

  if (!isValidEmail(payload.email)) {
    return NextResponse.json({ error: "A valid email is required." }, { status: 400 });
  }

  // Best-effort, in-memory rate limit. Per server instance only (resets on
  // cold start, not shared across serverless instances) — the honeypot above
  // is the primary spam defense; this just blunts simple floods.
  if (isRateLimited(getClientIp(request))) {
    return NextResponse.json(
      { error: "Too many requests. Please try again shortly." },
      { status: 429 }
    );
  }

  const record = {
    name: payload.name,
    email: payload.email,
    phone: payload.phone ?? "",
    service: payload.serviceArea ?? payload.service ?? "",
    company: payload.company ?? "",
    entity_type: payload.entityType ?? "",
    preferred_contact: payload.preferredContact ?? "",
    consent: payload.consent === true || payload.consent === "on" || payload.consent === "true",
    message: payload.message ?? "",
    source: "website",
    submitted_at: new Date().toISOString()
  };

  // Deliver to every configured channel. Each is independent: if one is not
  // set up (or fails), the others still run and the submission is not lost.
  const delivered: string[] = [];
  const failed: string[] = [];

  await Promise.all([
    saveToSupabase(record).then(
      () => delivered.push("database"),
      () => failed.push("database")
    ),
    sendToWebhook(record).then(
      (sent) => sent && delivered.push("sheet/email"),
      () => failed.push("sheet/email")
    ),
    sendEmailViaResend(record).then(
      (sent) => sent && delivered.push("email"),
      () => failed.push("email")
    )
  ]);

  if (delivered.length === 0) {
    return NextResponse.json(
      {
        error:
          "The form is not connected to a destination yet. Add Supabase keys, a Google Sheet webhook, or a Resend key (see README)."
      },
      { status: 500 }
    );
  }

  return NextResponse.json({ ok: true, delivered });
}

async function saveToSupabase(record: Record<string, unknown>) {
  // Throws if Supabase env vars are missing — treated as "not configured".
  const supabase = getServerSupabase();
  const { error } = await supabase.from("consultations").insert({
    name: record.name,
    email: record.email,
    phone: record.phone || null,
    service: record.service || null,
    company: record.company || null,
    entity_type: record.entity_type || null,
    preferred_contact: record.preferred_contact || null,
    consent: record.consent,
    message: record.message || null,
    source: record.source
  });
  if (error) throw new Error(error.message);
}

async function sendToWebhook(record: Record<string, unknown>): Promise<boolean> {
  const url = process.env.GOOGLE_SHEET_WEBHOOK_URL;
  if (!url) return false;
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(record)
  });
  if (!res.ok) throw new Error(`Webhook responded ${res.status}`);
  return true;
}

async function sendEmailViaResend(record: Record<string, unknown>): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL ?? "Bin Ghannam Website <onboarding@resend.dev>";
  if (!apiKey || !to) return false;

  const rows = [
    ["Name", record.name],
    ["Email", record.email],
    ["Phone", record.phone],
    ["Company / Entity", record.company],
    ["Entity type", record.entity_type],
    ["Service area", record.service],
    ["Preferred contact", record.preferred_contact],
    ["Message", record.message],
    ["Submitted", record.submitted_at]
  ]
    .filter(([, value]) => value)
    .map(([label, value]) => `<tr><td style="padding:4px 12px 4px 0"><strong>${escapeHtml(label)}</strong></td><td>${escapeHtml(value)}</td></tr>`)
    .join("");

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      from,
      to: to.split(",").map((value) => value.trim()),
      reply_to: record.email,
      subject: `New consultation request — ${record.name}`,
      html: `<h2>New consultation request</h2><table>${rows}</table>`
    })
  });
  if (!res.ok) throw new Error(`Resend responded ${res.status}`);
  return true;
}

const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX = 5;
const rateLimitHits = new Map<string, number[]>();

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return request.headers.get("x-real-ip") ?? "unknown";
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const windowStart = now - RATE_LIMIT_WINDOW_MS;
  const recent = (rateLimitHits.get(ip) ?? []).filter((time) => time > windowStart);
  recent.push(now);
  rateLimitHits.set(ip, recent);
  return recent.length > RATE_LIMIT_MAX;
}

function escapeHtml(value: unknown): string {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

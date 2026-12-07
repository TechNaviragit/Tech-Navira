import { NextRequest, NextResponse } from "next/server";

const ALLOWED_SERVICES = new Set([
  "billing",
  "web",
  "app",
  "automation",
  "cloud",
  "hardware",
  "other",
]);

const ALLOWED_TIMELINES = new Set(["immediate", "quarter", "planning"]);

const MAX_BODY_BYTES = 16_384; // 16 KB cap
const RATE_LIMIT_WINDOW_MS = 60_000; // 1 minute
const RATE_LIMIT_MAX_REQUESTS = 5; // max 5 requests/min per IP

const ipRequestLog = new Map<string, number[]>();

function getClientIp(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  return request.headers.get("x-real-ip")?.trim() || "unknown";
}

function isRateLimited(ip: string): { limited: boolean; retryAfterSec: number } {
  const now = Date.now();
  const windowStart = now - RATE_LIMIT_WINDOW_MS;
  const timestamps = (ipRequestLog.get(ip) || []).filter((t) => t > windowStart);

  if (timestamps.length >= RATE_LIMIT_MAX_REQUESTS) {
    const oldest = timestamps[0] ?? now;
    const retryAfterSec = Math.max(1, Math.ceil((oldest + RATE_LIMIT_WINDOW_MS - now) / 1000));
    ipRequestLog.set(ip, timestamps);
    return { limited: true, retryAfterSec };
  }

  timestamps.push(now);
  ipRequestLog.set(ip, timestamps);

  // Prevent unbounded map growth
  if (ipRequestLog.size > 1000) {
    for (const [key, times] of ipRequestLog.entries()) {
      const fresh = times.filter((t) => t > windowStart);
      if (fresh.length === 0) ipRequestLog.delete(key);
      else ipRequestLog.set(key, fresh);
    }
  }

  return { limited: false, retryAfterSec: 0 };
}

function sanitize(value: unknown): string {
  if (typeof value !== "string") return "";
  return value
    .replace(/<[^>]*>/g, "")
    .replace(/[\u0000-\u001F\u007F]/g, " ")
    .trim();
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export async function POST(request: NextRequest) {
  try {
    const contentType = request.headers.get("content-type") || "";
    if (!contentType.toLowerCase().includes("application/json")) {
      return NextResponse.json(
        { ok: false, error: "Unsupported content type." },
        { status: 415 }
      );
    }

    const clientIp = getClientIp(request);
    const rateCheck = isRateLimited(clientIp);
    if (rateCheck.limited) {
      return NextResponse.json(
        {
          ok: false,
          error: "Too many requests. Please wait a moment before trying again.",
        },
        {
          status: 429,
          headers: { "Retry-After": String(rateCheck.retryAfterSec) },
        }
      );
    }

    const rawText = await request.text();
    if (Buffer.byteLength(rawText, "utf8") > MAX_BODY_BYTES) {
      return NextResponse.json(
        { ok: false, error: "Request payload too large." },
        { status: 413 }
      );
    }

    let body: unknown;
    try {
      body = JSON.parse(rawText);
    } catch {
      return NextResponse.json(
        { ok: false, error: "Invalid JSON payload." },
        { status: 400 }
      );
    }

    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return NextResponse.json(
        { ok: false, error: "Invalid request payload." },
        { status: 400 }
      );
    }

    const record = body as Record<string, unknown>;

    // Honeypot check to silently reject automated bot submissions
    const honeypot = sanitize(record.website);
    if (honeypot.length > 0) {
      return NextResponse.json(
        { ok: true, referenceId: "TN-ACCEPTED" },
        { status: 200 }
      );
    }

    const name = sanitize(record.name);
    const email = sanitize(record.email).toLowerCase();
    const service = sanitize(record.service);
    const timeline = sanitize(record.timeline);
    const message = sanitize(record.message);

    const fieldErrors: Record<string, string> = {};

    if (name.length < 2 || name.length > 100) {
      fieldErrors.name = "Please enter your full name (2–100 characters).";
    }

    if (!EMAIL_REGEX.test(email) || email.length > 160) {
      fieldErrors.email = "Please enter a valid work email address.";
    }

    if (!ALLOWED_SERVICES.has(service)) {
      fieldErrors.service = "Please select a valid service option.";
    }

    if (timeline && !ALLOWED_TIMELINES.has(timeline)) {
      fieldErrors.timeline = "Please select a valid timeline option.";
    }

    if (message.length < 10 || message.length > 2000) {
      fieldErrors.message =
        "Please provide a brief project description (10–2000 characters).";
    }

    if (Object.keys(fieldErrors).length > 0) {
      return NextResponse.json(
        {
          ok: false,
          error: "Please review the highlighted fields.",
          fieldErrors,
        },
        { status: 400 }
      );
    }

    const referenceId = `TN-${Date.now().toString(36).toUpperCase()}`;

    console.info("[TECH NAVIRA Consultation Inquiry]", {
      referenceId,
      name,
      email,
      service,
      timeline: timeline || "not-specified",
      messageLength: message.length,
      receivedAt: new Date().toISOString(),
    });

    return NextResponse.json(
      {
        ok: true,
        referenceId,
        message:
          "Consultation request received. Our engineering lead will respond within one business day.",
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { ok: false, error: "Unable to process your request right now." },
      { status: 500 }
    );
  }
}

import { NextResponse } from "next/server";
import { validateLead, sanitizeLead } from "@/lib/validation";

// Mock in-memory store. Resets on server restart / redeploy — this is
// intentional for the assignment scope (no external DB required). Swap
// this for a real database call in `POST` below to go to production.
const leadsStore = globalThis.__leadsStore ?? [];
globalThis.__leadsStore = leadsStore;

// Simple in-memory rate limit per IP to prevent trivial spamming of
// the mock endpoint (resets on server restart, fine for this scope).
const rateLimitHits = globalThis.__leadsRateLimit ?? new Map();
globalThis.__leadsRateLimit = rateLimitHits;
const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX = 5;

function getClientKey(request) {
  return (
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    "unknown"
  );
}

function isRateLimited(key) {
  const now = Date.now();
  const entry = rateLimitHits.get(key);

  if (!entry || now - entry.windowStart > RATE_LIMIT_WINDOW_MS) {
    rateLimitHits.set(key, { windowStart: now, count: 1 });
    return false;
  }

  entry.count += 1;
  return entry.count > RATE_LIMIT_MAX;
}

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { success: false, message: "Request body must be valid JSON." },
      { status: 400 }
    );
  }

  const clientKey = getClientKey(request);
  if (isRateLimited(clientKey)) {
    return NextResponse.json(
      {
        success: false,
        message: "Too many requests. Please try again in a minute.",
      },
      { status: 429 }
    );
  }

  // Honeypot: a hidden field a bot might fill but a human never will.
  // Silently "succeed" so bots don't learn the field is being checked.
  if (body?.website) {
    return NextResponse.json({
      success: true,
      message: "Lead submitted successfully.",
    });
  }

  const { valid, errors } = validateLead(body);
  if (!valid) {
    return NextResponse.json(
      {
        success: false,
        message: "Please fix the highlighted fields and try again.",
        errors,
      },
      { status: 400 }
    );
  }

  const lead = {
    id: crypto.randomUUID(),
    ...sanitizeLead(body),
    submittedAt: new Date().toISOString(),
  };

  leadsStore.push(lead);

  return NextResponse.json(
    {
      success: true,
      message:
        "Lead submitted successfully. Our enterprise team will reach out within one business day.",
    },
    { status: 201 }
  );
}

// Dev/demo convenience: inspect mock-stored leads without a database.
// Not linked from the UI; safe to remove for a production deployment.
export async function GET() {
  return NextResponse.json({
    success: true,
    count: leadsStore.length,
    leads: leadsStore,
  });
}

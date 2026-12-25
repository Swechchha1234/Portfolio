import { NextRequest, NextResponse } from "next/server";
import { contactPayloadSchema } from "@/lib/validations";
import { sendInquiryEmail } from "@/lib/email";

// Lightweight in-memory rate limit map (per runtime instance)
const rateBuckets = new Map<string, { count: number; resetAt: number }>();
const WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const MAX_REQUESTS = 5;

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = rateBuckets.get(ip);
  if (!entry || entry.resetAt < now) {
    rateBuckets.set(ip, { count: 1, resetAt: now + WINDOW_MS });
    return false;
  }
  if (entry.count >= MAX_REQUESTS) {
    return true;
  }
  entry.count += 1;
  return false;
}

export async function POST(req: NextRequest) {
  try {
    const ip =
      req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      req.headers.get("x-real-ip") ||
      "unknown";

    if (isRateLimited(ip)) {
      return NextResponse.json(
        { error: "Too many inquiries sent recently. Please try again in a few minutes." },
        { status: 429 }
      );
    }

    const body = await req.json();
    const parsed = contactPayloadSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          error: "Please check your form details and try again.",
          issues: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    // Silent drop if honeypot field was filled by a bot
    if (parsed.data.website && parsed.data.website.length > 0) {
      return NextResponse.json({ ok: true });
    }

    const result = await sendInquiryEmail(parsed.data);

    if (!result.configured) {
      return NextResponse.json(
        {
          error:
            "Email delivery isn't configured on this environment yet. Add RESEND_API_KEY in .env.local or email sahuswechchha482@gmail.com directly.",
        },
        { status: 503 }
      );
    }

    if (!result.sent) {
      return NextResponse.json(
        { error: result.error || "Unable to deliver inquiry right now." },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true, message: "Inquiry sent successfully." });
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload. Please try again." },
      { status: 400 }
    );
  }
}

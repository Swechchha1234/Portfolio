import { NextRequest, NextResponse } from "next/server";
import { contactPayloadSchema } from "@/lib/validations";
import { buildInquiryEmail, sendInquiryEmail } from "@/lib/email";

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

    const toEmail = process.env.CONTACT_TO_EMAIL || "sahuswechchha482@gmail.com";
    const result = await sendInquiryEmail(parsed.data);

    // Graceful fallback when RESEND_API_KEY isn't configured yet:
    // return a structured mailto link & copyable summary so visitors are NEVER stuck on a dead-end error!
    if (!result.configured) {
      const built = buildInquiryEmail(parsed.data);
      const mailtoUrl = `mailto:${toEmail}?subject=${encodeURIComponent(
        built.subject
      )}&body=${encodeURIComponent(built.text)}`;

      return NextResponse.json(
        {
          ok: true,
          fallback: "mailto",
          toEmail,
          subject: built.subject,
          text: built.text,
          mailtoUrl,
          message:
            "Your inquiry is validated and ready to send! Click below to open it in your email app or copy it to send directly.",
        },
        { status: 200 }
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

import { NextRequest, NextResponse } from "next/server";
import { contactPayloadSchema } from "@/lib/validations";
import { buildInquiryEmail, sendInquiryEmail } from "@/lib/email";
import { verifyEmailDeliverable } from "@/lib/emailCheckServer";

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

    // Server-side DNS MX check so Swechchha only receives deliverable reply emails
    const senderEmail =
      parsed.data.type === "hiring" ? parsed.data.workEmail : parsed.data.email;
    const emailCheck = await verifyEmailDeliverable(senderEmail);
    if (!emailCheck.valid) {
      return NextResponse.json(
        {
          error: emailCheck.error || "Please provide a valid, deliverable email address.",
          suggestion: emailCheck.suggestion,
        },
        { status: 400 }
      );
    }

    const toEmail = process.env.CONTACT_TO_EMAIL || "swechchhapersonal@gmail.com";
    const result = await sendInquiryEmail(parsed.data);

    // When RESEND_API_KEY isn't configured, return formatted fields so the client
    // relays directly to swechchhapersonal@gmail.com via FormSubmit in the exact same click.
    if (!result.configured) {
      const built = buildInquiryEmail(parsed.data);
      return NextResponse.json(
        {
          ok: true,
          relay: "formsubmit",
          toEmail,
          subject: built.subject,
          replyTo: built.replyTo,
          text: built.text,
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

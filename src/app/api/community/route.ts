import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { Resend } from "resend";
import { checkEmailSyntaxAndDomain } from "@/lib/emailCheck";
import { verifyEmailDeliverable } from "@/lib/emailCheckServer";

const communitySchema = z.object({
  kind: z.enum(["question", "feedback"]),
  author: z.string().trim().min(2, "Please enter your name").max(80),
  email: z
    .string()
    .trim()
    .min(1, "Please enter your email so Swechchha can reply")
    .max(150)
    .superRefine((val, ctx) => {
      const check = checkEmailSyntaxAndDomain(val);
      if (!check.valid) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: check.error || "Please enter a valid email address",
        });
      }
    }),
  role: z.string().trim().max(100).optional().or(z.literal("")),
  rating: z.number().int().min(1).max(5).optional(),
  message: z
    .string()
    .trim()
    .min(5, "Please write at least 5 characters")
    .max(1500, "Please keep it under 1500 characters"),
  website: z.string().max(500).optional(),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = communitySchema.safeParse(body);

    if (!parsed.success) {
      const firstError =
        Object.values(parsed.error.flatten().fieldErrors).flat()[0] ||
        "Please check your submission and try again.";
      return NextResponse.json(
        {
          error: firstError,
          issues: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    if (parsed.data.website && parsed.data.website.length > 0) {
      return NextResponse.json({ ok: true });
    }

    // Verify DNS MX record so Swechchha can reply directly to the sender's real inbox
    const emailCheck = await verifyEmailDeliverable(parsed.data.email);
    if (!emailCheck.valid) {
      return NextResponse.json(
        {
          error: emailCheck.error || "Please enter a valid, deliverable email address.",
          suggestion: emailCheck.suggestion,
        },
        { status: 400 }
      );
    }

    const apiKey = process.env.RESEND_API_KEY;
    const toEmail = process.env.CONTACT_TO_EMAIL || "swechchhapersonal@gmail.com";
    const fromEmail =
      process.env.CONTACT_FROM_EMAIL || "Swechchha Portfolio <onboarding@resend.dev>";

    const subject =
      parsed.data.kind === "question"
        ? `Portfolio Question from ${parsed.data.author}`
        : `Portfolio Feedback (${parsed.data.rating || 5}/5) from ${parsed.data.author}`;
    const text = [
      `Type: ${parsed.data.kind === "question" ? "Private Question" : "Private Feedback"}`,
      `From: ${parsed.data.author}${parsed.data.role ? ` (${parsed.data.role})` : ""}`,
      `Reply Email: ${parsed.data.email}`,
      parsed.data.rating ? `Rating: ${parsed.data.rating}/5` : "",
      "",
      parsed.data.message,
    ]
      .filter(Boolean)
      .join("\n");

    let emailed = false;
    if (apiKey && apiKey !== "re_your_api_key_here") {
      const resend = new Resend(apiKey);
      const { error } = await resend.emails.send({
        from: fromEmail,
        to: [toEmail],
        replyTo: parsed.data.email,
        subject,
        text,
      });
      emailed = !error;
    }

    return NextResponse.json({
      ok: true,
      emailed,
      relay: emailed ? null : "formsubmit",
      toEmail,
      replyTo: parsed.data.email,
      subject,
      text,
    });
  } catch {
    return NextResponse.json(
      { error: "Unable to process submission right now." },
      { status: 400 }
    );
  }
}

import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { Resend } from "resend";

const communitySchema = z.object({
  kind: z.enum(["question", "feedback"]),
  author: z.string().trim().min(2, "Please enter your name").max(80),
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
      return NextResponse.json(
        {
          error: "Please check your submission and try again.",
          issues: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    if (parsed.data.website && parsed.data.website.length > 0) {
      return NextResponse.json({ ok: true });
    }

    const apiKey = process.env.RESEND_API_KEY;
    const toEmail = process.env.CONTACT_TO_EMAIL || "swechchhapersonal@gmail.com";
    const fromEmail =
      process.env.CONTACT_FROM_EMAIL || "Swechchha Portfolio <onboarding@resend.dev>";

    const subject =
      parsed.data.kind === "question"
        ? `New Portfolio Question from ${parsed.data.author}`
        : `New Portfolio Feedback (${parsed.data.rating || 5}/5) from ${parsed.data.author}`;
    const text = [
      `Type: ${parsed.data.kind}`,
      `From: ${parsed.data.author}${parsed.data.role ? ` (${parsed.data.role})` : ""}`,
      parsed.data.rating ? `Rating: ${parsed.data.rating}/5` : "",
      "",
      parsed.data.message,
    ]
      .filter(Boolean)
      .join("\n");

    // Send silently via Resend when RESEND_API_KEY is configured
    let emailed = false;
    if (apiKey && apiKey !== "re_your_api_key_here") {
      const resend = new Resend(apiKey);
      const { error } = await resend.emails.send({
        from: fromEmail,
        to: [toEmail],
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
      subject,
      text,
      entry: {
        id: `entry_${Date.now()}`,
        kind: parsed.data.kind,
        author: parsed.data.author,
        role: parsed.data.role || undefined,
        rating: parsed.data.kind === "feedback" ? parsed.data.rating || 5 : undefined,
        message: parsed.data.message,
        createdAt: new Date().toISOString(),
        votes: 0,
        replies: [],
      },
    });
  } catch {
    return NextResponse.json(
      { error: "Unable to process submission right now." },
      { status: 400 }
    );
  }
}

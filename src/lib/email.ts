import { Resend } from "resend";
import type { ContactPayload } from "./validations";

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function renderRow(label: string, value: string | undefined) {
  if (!value) return "";
  return `
    <tr>
      <td style="padding:10px 14px;border-bottom:1px solid #E8DED1;color:#6B5B56;font-size:13px;width:180px;vertical-align:top;font-weight:600;">${escapeHtml(label)}</td>
      <td style="padding:10px 14px;border-bottom:1px solid #E8DED1;color:#342B29;font-size:14px;line-height:1.5;white-space:pre-wrap;">${escapeHtml(value)}</td>
    </tr>
  `;
}

export function buildInquiryEmail(payload: ContactPayload): {
  subject: string;
  replyTo: string;
  html: string;
  text: string;
} {
  if (payload.type === "hiring") {
    const subject = `Hiring Inquiry: ${payload.jobTitle} at ${payload.companyName}`;
    const rows = [
      renderRow("Inquiry Type", "Full-Time / Hiring Opportunity"),
      renderRow("Recruiter", payload.recruiterName),
      renderRow("Company", payload.companyName),
      renderRow("Work Email", payload.workEmail),
      renderRow("Job Title", payload.jobTitle),
      renderRow("Employment Type", payload.employmentType),
      renderRow("Work Arrangement", payload.workArrangement),
      renderRow("Location", payload.location),
      renderRow("Additional Info", payload.additionalInfo),
    ].join("");

    const text = [
      `Hiring Inquiry — ${payload.companyName}`,
      `Recruiter: ${payload.recruiterName}`,
      `Email: ${payload.workEmail}`,
      `Role: ${payload.jobTitle} (${payload.employmentType}, ${payload.workArrangement})`,
      `Location: ${payload.location}`,
      payload.additionalInfo ? `Details:\n${payload.additionalInfo}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    return {
      subject,
      replyTo: payload.workEmail,
      html: wrapTemplate("New Hiring Opportunity", payload.companyName, rows),
      text,
    };
  }

  const currencyLabel =
    payload.budgetCurrency === "OTHER"
      ? payload.customCurrency || "Other"
      : payload.budgetCurrency;
  const formattedBudget = `${currencyLabel} ${payload.estimatedBudget}`.trim();
  const subject = `Freelance Inquiry: ${payload.projectType} from ${payload.clientName}`;
  const rows = [
    renderRow("Inquiry Type", "Freelance Project Inquiry"),
    renderRow("Client Name", payload.clientName),
    renderRow("Email", payload.email),
    renderRow("Business / Company", payload.businessName),
    renderRow("Project Type", payload.projectType),
    renderRow("Required Services", payload.requiredServices),
    renderRow("Estimated Budget", formattedBudget),
    renderRow("Expected Timeline", payload.expectedTimeline),
    renderRow("Project Description", payload.projectDescription),
    renderRow("Additional Notes", payload.additionalRequirements),
  ].join("");

  const text = [
    `Freelance Inquiry — ${payload.projectType}`,
    `Client: ${payload.clientName}${payload.businessName ? ` (${payload.businessName})` : ""}`,
    `Email: ${payload.email}`,
    `Services: ${payload.requiredServices}`,
    `Budget: ${formattedBudget}`,
    `Timeline: ${payload.expectedTimeline}`,
    `Description:\n${payload.projectDescription}`,
    payload.additionalRequirements ? `Notes:\n${payload.additionalRequirements}` : "",
  ]
    .filter(Boolean)
    .join("\n");

  return {
    subject,
    replyTo: payload.email,
    html: wrapTemplate("New Freelance Project Inquiry", payload.projectType, rows),
    text,
  };
}

function wrapTemplate(heading: string, badge: string, rows: string): string {
  return `
  <div style="background:#FFF8EF;padding:32px 16px;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:#342B29;">
    <div style="max-width:620px;margin:0 auto;background:#FFFFFF;border:1px solid #E8DED1;border-radius:16px;overflow:hidden;">
      <div style="background:#342B29;padding:24px 28px;">
        <div style="display:inline-block;background:#B7654D;color:#FFF8EF;font-size:11px;font-weight:600;letter-spacing:0.08em;text-transform:uppercase;padding:4px 10px;border-radius:999px;margin-bottom:10px;">${escapeHtml(badge)}</div>
        <h1 style="margin:0;color:#FFF8EF;font-size:22px;font-weight:600;">${escapeHtml(heading)}</h1>
      </div>
      <table style="width:100%;border-collapse:collapse;background:#FFFFFF;">
        ${rows}
      </table>
      <div style="padding:16px 28px;background:#FDF2E4;font-size:12px;color:#6B5B56;">
        Sent from Swechchha Sahu's Developer Portfolio
      </div>
    </div>
  </div>`;
}

export async function sendInquiryEmail(payload: ContactPayload): Promise<{
  sent: boolean;
  configured: boolean;
  error?: string;
}> {
  const apiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_TO_EMAIL || "swechchhapersonal@gmail.com";
  const fromEmail =
    process.env.CONTACT_FROM_EMAIL || "Swechchha Portfolio <onboarding@resend.dev>";

  if (!apiKey || apiKey === "re_your_api_key_here") {
    return {
      sent: false,
      configured: false,
      error: "Email service is not configured yet. Set RESEND_API_KEY in .env.local.",
    };
  }

  const resend = new Resend(apiKey);
  const message = buildInquiryEmail(payload);

  const { error } = await resend.emails.send({
    from: fromEmail,
    to: [toEmail],
    replyTo: message.replyTo,
    subject: message.subject,
    html: message.html,
    text: message.text,
  });

  if (error) {
    return {
      sent: false,
      configured: true,
      error: error.message || "Failed to send email.",
    };
  }

  return { sent: true, configured: true };
}

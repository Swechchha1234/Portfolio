import dns from "node:dns/promises";
import { checkEmailSyntaxAndDomain, type EmailCheckResult } from "./emailCheck";

/**
 * Verifies email format, common domain typos, disposable blocklist, AND real DNS MX records
 * so Swechchha receives replies only to deliverable email addresses.
 * Fails open on transient DNS timeouts so offline/sandbox environments never block valid emails.
 */
export async function verifyEmailDeliverable(raw: string): Promise<EmailCheckResult> {
  const basic = checkEmailSyntaxAndDomain(raw);
  if (!basic.valid) return basic;

  const domain = raw.trim().toLowerCase().split("@")[1];
  if (!domain) {
    return { valid: false, error: "Please enter a valid email domain." };
  }

  try {
    const mxRecords = await dns.resolveMx(domain);
    const hasValidMx =
      Array.isArray(mxRecords) &&
      mxRecords.some((rec) => rec.exchange && rec.exchange.trim().length > 0 && rec.exchange !== ".");

    if (!hasValidMx) {
      return {
        valid: false,
        error: `The domain "${domain}" does not appear to accept emails. Please double-check your email address.`,
      };
    }
    return { valid: true };
  } catch (err) {
    const code = (err as NodeJS.ErrnoException)?.code;
    // Domain explicitly does not exist or has no mail records
    if (code === "ENOTFOUND" || code === "ENODATA" || code === "NXDOMAIN") {
      try {
        // RFC 5321 fallback: check A/AAAA record before rejecting
        const a = await dns.resolve4(domain);
        if (Array.isArray(a) && a.length > 0) return { valid: true };
      } catch {
        return {
          valid: false,
          error: `The email domain "${domain}" could not be found. Please check your email address.`,
        };
      }
      return {
        valid: false,
        error: `The email domain "${domain}" does not appear to accept emails. Please check your email address.`,
      };
    }

    // Transient DNS / sandbox network issues: allow syntax-verified email rather than false-blocking
    return { valid: true };
  }
}

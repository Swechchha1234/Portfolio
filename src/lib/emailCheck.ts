const DISPOSABLE_DOMAINS = new Set([
  "mailinator.com",
  "tempmail.com",
  "temp-mail.org",
  "10minutemail.com",
  "10minutemail.net",
  "guerrillamail.com",
  "guerrillamail.net",
  "guerrillamail.org",
  "yopmail.com",
  "yopmail.net",
  "throwaway.email",
  "trashmail.com",
  "getnada.com",
  "sharklasers.com",
  "maildrop.cc",
  "fakeinbox.com",
  "dispostable.com",
  "mintemail.com",
  "moakt.com",
  "emailondeck.com",
]);

const DOMAIN_TYPOS: Record<string, string> = {
  "gmial.com": "gmail.com",
  "gmal.com": "gmail.com",
  "gamil.com": "gmail.com",
  "gnail.com": "gmail.com",
  "gmail.con": "gmail.com",
  "gmail.co": "gmail.com",
  "gmail.cm": "gmail.com",
  "gmail.om": "gmail.com",
  "gmaill.com": "gmail.com",
  "yaho.com": "yahoo.com",
  "yahoo.con": "yahoo.com",
  "yahoo.co": "yahoo.com",
  "yhaoo.com": "yahoo.com",
  "yahooo.com": "yahoo.com",
  "hotmal.com": "hotmail.com",
  "hotmail.con": "hotmail.com",
  "homail.com": "hotmail.com",
  "outlok.com": "outlook.com",
  "outlook.con": "outlook.com",
  "outllok.com": "outlook.com",
  "iclod.com": "icloud.com",
  "icloud.con": "icloud.com",
  "protonmal.com": "protonmail.com",
};

const STRICT_EMAIL_REGEX =
  /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*\.[a-zA-Z]{2,24}$/;

export interface EmailCheckResult {
  valid: boolean;
  error?: string;
  suggestion?: string;
}

export function checkEmailSyntaxAndDomain(raw: string): EmailCheckResult {
  const email = raw.trim().toLowerCase();

  if (!email) {
    return { valid: false, error: "Please enter your email address." };
  }
  if (email.length > 150) {
    return { valid: false, error: "Email address is too long." };
  }
  if (/\s/.test(email)) {
    return { valid: false, error: "Email address cannot contain spaces." };
  }

  const parts = email.split("@");
  if (parts.length !== 2) {
    return { valid: false, error: "Please enter a valid email address." };
  }

  const [local, domain] = parts;
  if (!local || !domain) {
    return { valid: false, error: "Please enter a valid email address." };
  }
  if (local.startsWith(".") || local.endsWith(".") || local.includes("..")) {
    return { valid: false, error: "Email username contains invalid dots." };
  }
  if (domain.includes("..") || !domain.includes(".")) {
    return { valid: false, error: "Please enter a valid email domain (e.g., gmail.com)." };
  }
  if (!STRICT_EMAIL_REGEX.test(email)) {
    return { valid: false, error: "Please enter a valid email address." };
  }

  const corrected = DOMAIN_TYPOS[domain];
  if (corrected) {
    return {
      valid: false,
      suggestion: `${local}@${corrected}`,
      error: `Did you mean ${local}@${corrected}?`,
    };
  }

  if (DISPOSABLE_DOMAINS.has(domain)) {
    return {
      valid: false,
      error: "Temporary or disposable email addresses are not accepted. Please use a real email so Swechchha can reply.",
    };
  }

  return { valid: true };
}

export async function sendViaDirectEmailRelay(params: {
  toEmail: string;
  subject: string;
  replyTo?: string;
  message: string;
}): Promise<{ ok: boolean; needsActivation?: boolean; error?: string }> {
  try {
    const endpoint = `https://formsubmit.co/ajax/${encodeURIComponent(params.toEmail)}`;
    const payload: Record<string, string> = {
      _subject: params.subject,
      _template: "table",
      _captcha: "false",
      message: params.message,
    };
    if (params.replyTo) {
      payload._replyto = params.replyTo;
      payload.email = params.replyTo;
    }

    const res = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(payload),
    });

    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      return {
        ok: false,
        error: data?.message || "Email relay rejected the request.",
      };
    }

    const msg = String(data?.message || "").toLowerCase();
    if (data?.success === "false" || data?.success === false) {
      if (msg.includes("activat") || msg.includes("confirm")) {
        return {
          ok: true,
          needsActivation: true,
        };
      }
      return {
        ok: false,
        error: data?.message || "Could not deliver email right now.",
      };
    }

    return { ok: true };
  } catch {
    return {
      ok: false,
      error: "Network error while sending email. Please try again.",
    };
  }
}

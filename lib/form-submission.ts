/** Shared server-side helpers for the public forms (demo request, contact). */

interface TurnstileVerifyResponse {
  success: boolean;
  "error-codes"?: string[];
}

export interface NotificationEmail {
  replyTo: string;
  subject: string;
  html: string;
}

// Cloudflare's public always-pass test secret; used when no real key is set (dev).
const TURNSTILE_TEST_SECRET = "1x0000000000000000000000000000000AA";

export async function verifyTurnstile(
  token: string,
  ip: string | null
): Promise<boolean> {
  const secret = process.env.TURNSTILE_SECRET_KEY ?? TURNSTILE_TEST_SECRET;
  const body = new URLSearchParams({ secret, response: token });
  if (ip) body.set("remoteip", ip);

  const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
    method: "POST",
    body,
  });
  if (!res.ok) return false;
  const data = (await res.json()) as TurnstileVerifyResponse;
  if (!data.success) {
    console.error("Turnstile verification failed:", data["error-codes"]);
  }
  return data.success;
}

export function isEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

/** Mails the team about a submission. Returns whether Resend accepted it. */
export async function sendNotificationEmail({
  replyTo,
  subject,
  html,
}: NotificationEmail): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.warn("RESEND_API_KEY not configured; no notification sent");
    return false;
  }
  const to = process.env.DEMO_NOTIFY_EMAIL;
  if (!to) {
    console.error("DEMO_NOTIFY_EMAIL not configured; no notification sent");
    return false;
  }

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: process.env.RESEND_FROM ?? "Stegocare <onboarding@resend.dev>",
      to: [to],
      reply_to: replyTo,
      subject: subject.replace(/\s+/g, " "),
      html,
    }),
  });
  if (!res.ok) {
    console.error("Resend error:", res.status, await res.text());
  }
  return res.ok;
}

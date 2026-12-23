import { neon } from "@neondatabase/serverless";
import { NextResponse } from "next/server";
import {
  escapeHtml,
  isEmail,
  sendNotificationEmail,
  verifyTurnstile,
} from "@/lib/form-submission";

interface ContactRequestBody {
  name?: string;
  email?: string;
  organisation?: string;
  subject?: string;
  message?: string;
  turnstileToken?: string;
  /** Honeypot — must stay empty. */
  website?: string;
}

interface ContactMessage {
  name: string;
  email: string;
  organisation: string;
  subject: string;
  message: string;
}

interface ContactSuccessResponse {
  success: true;
}

interface ContactErrorResponse {
  error: string;
}

type ContactResponse = ContactSuccessResponse | ContactErrorResponse;

async function storeMessage(fields: ContactMessage): Promise<boolean> {
  const databaseUrl = process.env.DATABASE_URL;
  if (!databaseUrl) {
    console.error("DATABASE_URL is not configured; contact message not persisted");
    return false;
  }
  try {
    const sql = neon(databaseUrl);
    await sql`
      CREATE TABLE IF NOT EXISTS contact_messages (
        id SERIAL PRIMARY KEY,
        name TEXT NOT NULL,
        email TEXT NOT NULL,
        organisation TEXT,
        subject TEXT NOT NULL,
        message TEXT NOT NULL,
        created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
      )
    `;
    await sql`
      INSERT INTO contact_messages (name, email, organisation, subject, message)
      VALUES (${fields.name}, ${fields.email}, ${fields.organisation}, ${fields.subject}, ${fields.message})
    `;
    return true;
  } catch (error) {
    console.error("Storing contact message failed:", error);
    return false;
  }
}

function mailMessage(fields: ContactMessage): Promise<boolean> {
  return sendNotificationEmail({
    replyTo: fields.email,
    subject: `Contact: ${fields.subject} (${fields.name})`,
    html: `
      <h2>Nieuw bericht via stego.care</h2>
      <table cellpadding="4">
        <tr><td><strong>Naam</strong></td><td>${escapeHtml(fields.name)}</td></tr>
        <tr><td><strong>E-mail</strong></td><td>${escapeHtml(fields.email)}</td></tr>
        <tr><td><strong>Organisatie</strong></td><td>${escapeHtml(fields.organisation) || "-"}</td></tr>
        <tr><td><strong>Onderwerp</strong></td><td>${escapeHtml(fields.subject)}</td></tr>
      </table>
      <p><strong>Bericht:</strong></p>
      <p style="white-space: pre-line">${escapeHtml(fields.message)}</p>
    `,
  }).catch((error: unknown) => {
    console.error("Mailing contact message failed:", error);
    return false;
  });
}

export async function POST(
  request: Request
): Promise<NextResponse<ContactResponse>> {
  try {
    const body = (await request.json()) as ContactRequestBody;

    // Honeypot: real users never fill this hidden field.
    if (body.website) {
      return NextResponse.json({ success: true });
    }

    const fields: ContactMessage = {
      name: (body.name ?? "").trim().slice(0, 200),
      email: (body.email ?? "").trim().slice(0, 200),
      organisation: (body.organisation ?? "").trim().slice(0, 200),
      subject: (body.subject ?? "").trim().slice(0, 200),
      message: (body.message ?? "").trim().slice(0, 5000),
    };

    if (!fields.name || !fields.subject || !fields.message) {
      return NextResponse.json({ error: "missing_fields" }, { status: 400 });
    }
    if (!isEmail(fields.email)) {
      return NextResponse.json({ error: "invalid_email" }, { status: 400 });
    }

    const captchaOk = await verifyTurnstile(
      body.turnstileToken ?? "",
      request.headers.get("x-forwarded-for")
    );
    if (!captchaOk) {
      return NextResponse.json({ error: "captcha_failed" }, { status: 400 });
    }

    // One of the two is enough to reach us; never thank a visitor for a lost message.
    const [stored, mailed] = await Promise.all([
      storeMessage(fields),
      mailMessage(fields),
    ]);
    if (!stored && !mailed) {
      return NextResponse.json({ error: "server_error" }, { status: 500 });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Contact request error:", error);
    return NextResponse.json({ error: "server_error" }, { status: 500 });
  }
}

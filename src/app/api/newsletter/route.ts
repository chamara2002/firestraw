import { NextResponse } from "next/server";
import { EMAIL_RE } from "@/lib/format";

/**
 * Newsletter sign-up endpoint.
 * Validates the email server-side. To actually store subscribers, connect an
 * email provider here (e.g. Mailchimp, Brevo, Resend Audiences) using an API
 * key from Vercel environment variables — see README.
 */
export async function POST(req: Request) {
  let email = "";
  try {
    const body = (await req.json()) as { email?: unknown };
    email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }
  if (!email || email.length > 254 || !EMAIL_RE.test(email)) {
    return NextResponse.json({ ok: false, error: "Please enter a valid email address." }, { status: 422 });
  }
  // TODO: forward `email` to your email marketing provider here.
  return NextResponse.json({ ok: true });
}

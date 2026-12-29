import { Resend } from "resend";

const resend = process.env.RESEND_API_KEY
  ? new Resend(process.env.RESEND_API_KEY)
  : null;

export async function sendVerificationEmail(params: {
  to: string;
  firstName: string;
  verifyUrl: string;
}) {
  if (!resend) {
    console.warn("RESEND_API_KEY missing; skipping verification email");
    return { sent: false };
  }

  const from = process.env.FROM_EMAIL || "BloomWheels <onboarding@resend.dev>";

  const { data, error } = await resend.emails.send({
    from,
    to: params.to,
    subject: "Verify your BloomWheels account",
    html: `
      <div style="font-family:system-ui,sans-serif;background:#0a0a0a;color:#fff;padding:32px;border-radius:12px;">
        <h2 style="color:#d4af37;margin:0 0 12px;">Welcome to BloomWheels, ${params.firstName}</h2>
        <p style="color:#ccc;line-height:1.6;">Confirm your email address to activate full account features.</p>
        <a href="${params.verifyUrl}" style="display:inline-block;margin-top:16px;padding:12px 24px;background:#d4af37;color:#0a0a0a;font-weight:700;text-decoration:none;border-radius:8px;">
          Verify Email
        </a>
      </div>
    `,
  });

  if (error) {
    console.error("Resend verification error:", error);
    return { sent: false, error };
  }

  return { sent: true, id: data?.id };
}
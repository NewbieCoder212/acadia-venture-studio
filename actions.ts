"use server";

import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function sendContactEmail(
  formData: FormData
): Promise<{ success: boolean; error?: string }> {
  const name = (formData.get("name") as string | null)?.trim();
  const company = (formData.get("company") as string | null)?.trim();
  const phoneNumber = (formData.get("phoneNumber") as string | null)?.trim();
  const email = (formData.get("email") as string | null)?.trim();
  const message = (formData.get("message") as string | null)?.trim();

  if (!name || !email || !message) {
    return { success: false, error: "Missing required fields." };
  }

  const toEmail = process.env.CONTACT_TO_EMAIL ?? "jay@acadiaventurestudio.ca";
  const fromEmail =
    process.env.CONTACT_FROM ?? "Acadia Venture Studio <noreply@acadiaventurestudio.ca>";

  try {
    const { error } = await resend.emails.send({
      from: fromEmail,
      to: [toEmail],
      replyTo: email,
      subject: `New Contact — ${name}${company ? ` (${company})` : ""}`,
      html: `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>New Contact</title>
</head>
<body style="margin:0;padding:0;background:#f4f7fb;font-family:Inter,-apple-system,BlinkMacSystemFont,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#f4f7fb;padding:40px 16px;">
    <tr>
      <td align="center">
        <table width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#ffffff;border-radius:16px;overflow:hidden;box-shadow:0 4px 24px rgba(0,0,0,0.06);">
          <tr>
            <td style="background:linear-gradient(135deg,#002855 0%,#1e3a5f 100%);padding:28px 32px;">
              <p style="margin:0;font-size:22px;font-weight:800;color:#ffffff;letter-spacing:-0.5px;">
                Acadia <span style="color:#d4af37;">Venture Studio</span>
              </p>
              <p style="margin:6px 0 0;font-size:13px;color:rgba(255,255,255,0.7);">
                New contact form submission
              </p>
            </td>
          </tr>
          <tr>
            <td style="padding:32px;">
              <table width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;">
                <tr>
                  <td style="padding:12px 0;border-bottom:1px solid #e5e7eb;font-size:12px;font-weight:700;color:#9ca3af;text-transform:uppercase;letter-spacing:0.06em;width:120px;vertical-align:top;">Name</td>
                  <td style="padding:12px 0;border-bottom:1px solid #e5e7eb;font-size:15px;font-weight:700;color:#002855;">${escapeHtml(name)}</td>
                </tr>
                <tr>
                  <td style="padding:12px 0;border-bottom:1px solid #e5e7eb;font-size:12px;font-weight:700;color:#9ca3af;text-transform:uppercase;letter-spacing:0.06em;vertical-align:top;">Company</td>
                  <td style="padding:12px 0;border-bottom:1px solid #e5e7eb;font-size:15px;color:#374151;">${company ? escapeHtml(company) : '<span style="color:#9ca3af;font-style:italic;">Not provided</span>'}</td>
                </tr>
                <tr>
                  <td style="padding:12px 0;border-bottom:1px solid #e5e7eb;font-size:12px;font-weight:700;color:#9ca3af;text-transform:uppercase;letter-spacing:0.06em;vertical-align:top;">Phone</td>
                  <td style="padding:12px 0;border-bottom:1px solid #e5e7eb;font-size:15px;color:#374151;">${phoneNumber ? escapeHtml(phoneNumber) : '<span style="color:#9ca3af;font-style:italic;">Not provided</span>'}</td>
                </tr>
                <tr>
                  <td style="padding:12px 0;border-bottom:1px solid #e5e7eb;font-size:12px;font-weight:700;color:#9ca3af;text-transform:uppercase;letter-spacing:0.06em;vertical-align:top;">Email</td>
                  <td style="padding:12px 0;border-bottom:1px solid #e5e7eb;font-size:15px;"><a href="mailto:${escapeHtml(email)}" style="color:#2563eb;font-weight:600;text-decoration:none;">${escapeHtml(email)}</a></td>
                </tr>
                <tr>
                  <td style="padding:12px 0;font-size:12px;font-weight:700;color:#9ca3af;text-transform:uppercase;letter-spacing:0.06em;vertical-align:top;">Message</td>
                  <td style="padding:12px 0;font-size:15px;color:#374151;line-height:1.6;white-space:pre-wrap;">${escapeHtml(message)}</td>
                </tr>
              </table>
              <div style="margin-top:28px;padding:16px 20px;background:#f4f7fb;border-radius:10px;border:1px solid #dbeafe;">
                <p style="margin:0;font-size:13px;color:#002855;line-height:1.55;">
                  Hit <strong>Reply</strong> to respond directly to <strong>${escapeHtml(name)}</strong>.
                </p>
              </div>
            </td>
          </tr>
          <tr>
            <td style="padding:20px 32px;border-top:1px solid #e5e7eb;background:#f9fafb;">
              <p style="margin:0;font-size:12px;color:#9ca3af;">
                © ${new Date().getFullYear()} Acadia Venture Studio · Dieppe, NB ·
                <a href="https://www.acadiaventurestudio.ca" style="color:#2563eb;text-decoration:none;">acadiaventurestudio.ca</a>
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
      `,
    });

    if (error) {
      console.error("[sendContactEmail] Resend error:", error);
      return { success: false, error: error.message };
    }

    return { success: true };
  } catch (err) {
    console.error("[sendContactEmail] Unexpected error:", err);
    return { success: false, error: "Unexpected server error." };
  }
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#x27;");
}

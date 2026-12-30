import { Resend } from "resend";
import { NextResponse } from "next/server";
import { rateLimit } from "@/lib/rateLimit";
import { contactSchema, parseBody } from "@/lib/validation";

const HTML_ENTITIES: Record<string, string> = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
const escapeHtml = (value: string) => value.replace(/[&<>"']/g, (char) => HTML_ENTITIES[char]);

export async function POST(req: Request) {
  try {
    const limited = await rateLimit("contact", req);
    if (limited) return limited;

    const body = await parseBody(req, contactSchema);
    if (!body.ok) return body.response;
    const { name, email, subject, message } = body.data;

    const resend = new Resend(process.env.RESEND_API_KEY);
    const { error } = await resend.emails.send({
      from: "Portfolio Contact <onboarding@resend.dev>",
      to: "arhamkhalid.portfolio@gmail.com",
      subject: subject || `New message from ${name}`,
      replyTo: email,
      html: `
        <!DOCTYPE html>
        <html>
          <head>
            <meta charset="utf-8">
          </head>
          <body style="margin: 0; padding: 0; background-color: #f3f4f6; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;">
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color: #f3f4f6; padding: 40px 16px;">
              <tr>
                <td align="center">
                  <!-- Main Outer Container -->
                  <table role="presentation" width="100%" max-width="600" cellpadding="0" cellspacing="0" style="max-width: 600px; background-color: #ffffff; border-radius: 24px; border: 2px solid #000000; overflow: hidden; box-shadow: 6px 6px 0px 0px #000000;">
                    
                    <!-- Top Accent Bar -->
                    <tr>
                      <td style="background-color: #d0ff38; padding: 20px 32px; border-bottom: 2px solid #000000;">
                        <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                          <tr>
                            <td>
                              <span style="font-size: 13px; font-weight: 800; text-transform: uppercase; letter-spacing: 1.5px; color: #000000;">
                                ✉️ NEW INBOX MESSAGE
                              </span>
                            </td>
                            <td align="right" style="font-size: 12px; font-weight: 700; color: #000000; font-family: monospace;">
                              PORTFOLIO LEAD
                            </td>
                          </tr>
                        </table>
                      </td>
                    </tr>

                    <!-- Card Body -->
                    <tr>
                      <td style="padding: 32px;">
                        
                        <!-- Header Greeting -->
                        <h2 style="margin: 0 0 24px; font-size: 22px; font-weight: 800; color: #111827; letter-spacing: -0.5px;">
                          You've got a new response!
                        </h2>

                        <!-- Info Grid Table -->
                        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-bottom: 24px;">
                          <!-- Sender Name -->
                          <tr>
                            <td style="padding-bottom: 12px;">
                              <div style="background-color: #f9fafb; border: 1.5px solid #e5e7eb; border-radius: 12px; padding: 12px 16px;">
                                <p style="margin: 0; font-size: 11px; font-weight: 700; color: #6b7280; text-transform: uppercase; letter-spacing: 0.5px;">From Name</p>
                                <p style="margin: 4px 0 0; font-size: 16px; font-weight: 700; color: #111827;">${escapeHtml(name)}</p>
                              </div>
                            </td>
                          </tr>

                          <!-- Sender Email -->
                          <tr>
                            <td style="padding-bottom: 12px;">
                              <div style="background-color: #f9fafb; border: 1.5px solid #e5e7eb; border-radius: 12px; padding: 12px 16px;">
                                <p style="margin: 0; font-size: 11px; font-weight: 700; color: #6b7280; text-transform: uppercase; letter-spacing: 0.5px;">Email Address</p>
                                <p style="margin: 4px 0 0; font-size: 16px; font-weight: 700; color: #111827;">
                                  <a href="mailto:${escapeHtml(encodeURIComponent(email))}" style="color: #2563eb; text-decoration: underline;">${escapeHtml(email)}</a>
                                </p>
                              </div>
                            </td>
                          </tr>

                          <!-- Subject -->
                          <tr>
                            <td>
                              <div style="background-color: #f9fafb; border: 1.5px solid #e5e7eb; border-radius: 12px; padding: 12px 16px;">
                                <p style="margin: 0; font-size: 11px; font-weight: 700; color: #6b7280; text-transform: uppercase; letter-spacing: 0.5px;">Subject</p>
                                <p style="margin: 4px 0 0; font-size: 16px; font-weight: 700; color: #111827;">${escapeHtml(subject || "No Subject")}</p>
                              </div>
                            </td>
                          </tr>
                        </table>

                        <!-- Message Block -->
                        <div>
                          <p style="margin: 0 0 8px; font-size: 12px; font-weight: 700; color: #374151; text-transform: uppercase; letter-spacing: 0.5px;">
                            Message Content:
                          </p>
                          <div style="background-color: #f3f4f6; border: 2px solid #000000; border-radius: 16px; padding: 20px; font-size: 15px; line-height: 1.6; color: #1f2937; font-weight: 500;">
                            ${escapeHtml(message).replace(/\r?\n/g, "<br>")}
                          </div>
                        </div>

                      </td>
                    </tr>

                    <!-- Card Footer -->
                    <tr>
                      <td style="background-color: #fafafa; padding: 16px 32px; text-align: center; border-top: 2px solid #000000;">
                        <p style="margin: 0; font-size: 12px; font-weight: 600; color: #6b7280; font-family: monospace;">
                          SYSTEM NOTIFICATION // ARHAM KHALID PORTFOLIO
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

    // Resend reports failures in the result instead of throwing
    if (error) throw error;

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Resend error:", error);
    return NextResponse.json(
      { error: "Failed to send message" },
      { status: 500 }
    );
  }
}
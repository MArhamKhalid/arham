import { Resend } from "resend";
import { NextResponse } from "next/server";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: Request) {
  try {
    const { name, email, subject, message } = await req.json();

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "All fields are required" },
        { status: 400 }
      );
    }

    const data = await resend.emails.send({
      from: "Portfolio Contact <onboarding@resend.dev>",
      to: "arhamkhalid.portfolio@gmail.com", // yahan apna real email daalein
      subject: subject || `New message from ${name}`,
      replyTo: email,
      html: `
        <tr>
          <td style="padding: 32px 40px; background-color: #e4e1dc; background-image: url('https://arhamkhalid.vercel.app/assets/img/logo_dark_theme.png'); background-repeat: no-repeat; background-position: center; background-size: 120px; position: relative; ">
            
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-bottom: 24px; ">
              <tr>
                <td style="padding: 12px 0; border-bottom: 1px solid #eeeeee;">
                  <p style="margin: 0; font-size: 12px; color: #999999; text-transform: uppercase; letter-spacing: 0.5px;">Name</p>
                  <p style="margin: 4px 0 0; font-size: 16px; color: #946928; font-weight: 600;">${name}</p>
                </td>
              </tr>
              <tr>
                <td style="padding: 12px 0; border-bottom: 1px solid #eeeeee;">
                  <p style="margin: 0; font-size: 12px; color: #999999; text-transform: uppercase; letter-spacing: 0.5px;">Email</p>
                  <p style="margin: 4px 0 0; font-size: 16px; color: #111111; font-weight: 600;">
                    <a href="mailto:${email}" style="color: #946928; text-decoration: none;">${email}</a>
                  </p>
                </td>
              </tr>
              <tr>
                <td style="padding: 12px 0; border-bottom: 1px solid #eeeeee;">
                  <p style="margin: 0; font-size: 12px; color: #999999; text-transform: uppercase; letter-spacing: 0.5px;">Subject</p>
                  <p style="margin: 4px 0 0; font-size: 16px; color: #946928; font-weight: 600;">${subject}</p>
                </td>
              </tr>
            </table>

            <div>
              <p style="margin: 0 0 8px; font-size: 12px; color: #999999; text-transform: uppercase; letter-spacing: 0.5px;">Message</p>
              <div style="background-color: #f9f9fb; border-radius: 8px; padding: 16px 18px; font-size: 15px; line-height: 1.6; color: #333333;">
                ${message}
              </div>
            </div>

          </td>
        </tr>
      `,
    });

    return NextResponse.json({ success: true, data });
  } catch (error) {
    console.error("Resend error:", error);
    return NextResponse.json(
      { error: "Failed to send message" },
      { status: 500 }
    );
  }
}
/**
 * Welcome email template sent when a user's application is approved
 */
import { baseHtmlTemplate } from "./base";
import { EmailTemplate } from "./types";

interface WelcomeEmailOptions {
  firstName: string;
  signInLink: string;
  completeRegistrationUrl: string;
}

export function getWelcomeEmailTemplate(
  options: WelcomeEmailOptions
): EmailTemplate {
  const { firstName, signInLink, completeRegistrationUrl } = options;

  const text = `
Dear ${firstName},

Your application to join The Bond has been approved! We're excited to have you as part of our community.

To complete your registration and set your password, please use the following link:
${signInLink}

If the link above doesn't work, you can copy and paste the following URL into your browser:
${completeRegistrationUrl}

Welcome aboard!

Best regards,
The Bond Crew
  `;

  const content = `
    <p>Dear ${firstName},</p>
    <p>Your application to join The Bond has been approved! We're excited to have you as part of our community.</p>
    <p>To complete your registration and set your password, please click the button below:</p>
    <p style="margin: 25px 0;">
      <a href="${signInLink}" style="background-color: #e54166; color: white; padding: 10px 20px; text-decoration: none; border-radius: 4px; display: inline-block;">Set Your Password</a>
    </p>
    <p>If the button above doesn't work, you can copy and paste the following URL into your browser: <br> ${completeRegistrationUrl}</p>
    <p>Welcome aboard!</p>
    <p>Best regards,<br>The Bond Crew</p>
  `;

  const html = baseHtmlTemplate({
    title: "Welcome to The Bond! Complete Your Registration",
    content: content,
  });

  return { text, html };
}

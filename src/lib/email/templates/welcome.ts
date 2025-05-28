/**
 * Welcome email template sent when a user's application is approved
 */
import { baseHtmlTemplate } from "./base";
import { EmailTemplate } from "./types";

interface WelcomeEmailOptions {
  firstName: string;
  resetLink: string;
  loginUrl: string;
}

export function getWelcomeEmailTemplate(
  options: WelcomeEmailOptions
): EmailTemplate {
  const { firstName, resetLink, loginUrl } = options;

  const text = `
Dear ${firstName},

Your application to join The Bond has been approved! We're excited to have you as part of our community.

To complete your registration and set up your password, please visit this link:
${resetLink}

This link will expire in 24 hours for security reasons.

Once you've set your password, you can log in to your account at ${loginUrl}

Welcome aboard!

Best regards,
The Bond Crew
  `;

  const content = `
    <p>Dear ${firstName},</p>
    <p>Your application to join The Bond has been approved! We're excited to have you as part of our community.</p>
    <p>To complete your registration and set up your password, please click the link below:</p>
    <p style="margin: 25px 0;">
      <a href="${resetLink}" style="background-color: #e54166; color: white; padding: 10px 20px; text-decoration: none; border-radius: 4px; display: inline-block;">Set Your Password</a>
    </p>
    <p>This link will expire in 24 hours for security reasons.</p>
    <p>Once you've set your password, you can log in to your account at ${loginUrl}</p>
    <p>Welcome aboard!</p>
    <p>Best regards,<br>The Bond Crew</p>
  `;

  const html = baseHtmlTemplate({
    title: "Welcome to The Bond!",
    content: content,
  });

  return { text, html };
}

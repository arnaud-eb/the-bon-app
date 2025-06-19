/**
 * Password reset email template sent when a user requests a password reset
 */
import { baseHtmlTemplate } from "./base";
import { EmailTemplate } from "./types";

interface PasswordResetEmailOptions {
  firstName: string;
  signInLink: string;
}

export function getPasswordResetEmailTemplate(
  options: PasswordResetEmailOptions
): EmailTemplate {
  const { firstName, signInLink } = options;

  const text = `
Dear ${firstName},

You requested a password reset for your account. To reset your password, please use the following link:
${signInLink}

This link will expire in 1 hour for security reasons. If you didn't request this password reset, you can safely ignore this email.

Best regards,
The Bond Crew
  `;

  const content = `
    <p>Dear ${firstName},</p>
    <p>You requested a password reset for your account. To reset your password, please click the button below:</p>
    <p style="margin: 25px 0;">
      <a href="${signInLink}" style="background-color: #e54166; color: white; padding: 10px 20px; text-decoration: none; border-radius: 4px; display: inline-block;">Reset Your Password</a>
    </p>
    <p><strong>This link will expire in 1 hour for security reasons.</strong></p>
    <p>If you didn't request this password reset, you can safely ignore this email.</p>
    <p>Best regards,<br>The Bond Crew</p>
  `;

  const html = baseHtmlTemplate({
    title: "Reset Your Password - The Bond",
    content: content,
  });

  return { text, html };
}

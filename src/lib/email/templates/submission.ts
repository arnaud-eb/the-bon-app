import { baseHtmlTemplate } from "./base";
import { EmailTemplate } from "./types";

interface SubmissionEmailOptions {
  firstName: string;
}

export function getSubmissionEmailTemplate(
  options: SubmissionEmailOptions
): EmailTemplate {
  const { firstName } = options;

  const text = `Dear ${firstName},

Thank you for your interest in joining The Bond. We have received your application and are excited to review it.

Our team will carefully review your application and get back to you within 72 hours to inform you whether your application has been accepted.

If you have any questions in the meantime, please don't hesitate to reach out to us.

Best regards,
The Bond Crew`;

  const html = baseHtmlTemplate({
    title: "Application Received",
    content: `
      <p>Dear ${firstName},</p>
      <p>Thank you for your interest in joining The Bond. We have received your application and are excited to review it.</p>
      <p>Our team will carefully review your application and get back to you within 72 hours to inform you whether your application has been accepted.</p>
      <p>If you have any questions in the meantime, please don't hesitate to reach out to us.</p>
      <p>Best regards,<br>The Bond Crew</p>
    `,
  });

  return { text, html };
}

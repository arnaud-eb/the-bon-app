import { baseHtmlTemplate } from "./base";
import { EmailTemplate } from "./types";

interface RejectionEmailOptions {
  firstName: string;
}

export function getRejectionEmailTemplate(
  options: RejectionEmailOptions
): EmailTemplate {
  const { firstName } = options;

  const text = `Dear ${firstName},

Thank you for your interest in The Bond. After careful consideration, we regret to inform you that we are unable to approve your application at this time.

We appreciate your interest and wish you the best in your future endeavors.

Best regards,
The Bond Crew`;

  const html = baseHtmlTemplate({
    title: "Application Status Update",
    content: `
      <p>Dear ${firstName},</p>
      <p>Thank you for your interest in The Bond. After careful consideration, we regret to inform you that we are unable to approve your application at this time.</p>
      <p>We appreciate your interest and wish you the best in your future endeavors.</p>
      <p>Best regards,<br>The Bond Crew</p>
    `,
    footerText:
      "If you have any questions about this decision, please don't hesitate to reply to this email or to contact us at info@thebond.lu",
  });

  return { text, html };
}

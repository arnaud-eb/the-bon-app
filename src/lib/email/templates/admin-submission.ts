import { baseHtmlTemplate } from "./base";
import { EmailTemplate } from "./types";

interface AdminSubmissionEmailOptions {
  firstName: string;
  email: string;
  adminUrl: string;
}

export function getAdminSubmissionEmailTemplate(
  options: AdminSubmissionEmailOptions
): EmailTemplate {
  const { firstName, email, adminUrl } = options;

  const text = `A new application has been submitted by ${firstName} (${email}).

Please review this application at your earliest convenience.

You can access the admin dashboard here:
${adminUrl}

Best regards,
The Bond`;

  const html = baseHtmlTemplate({
    title: "New Application Received",
    content: `
      <p>A new application has been submitted by ${firstName} (${email}).</p>
      <p>Please review this application at your earliest convenience.</p>
      <p style="margin: 25px 0;">
        <a href="${adminUrl}" style="background-color: #e54166; color: white; padding: 10px 20px; text-decoration: none; border-radius: 4px; display: inline-block;">Review Application</a>
      </p>
      <p>Best regards,<br>The Bond</p>
    `,
  });

  return { text, html };
}

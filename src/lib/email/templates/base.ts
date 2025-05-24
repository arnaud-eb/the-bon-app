/**
 * Base email template that provides common structure and styling for all emails
 */

interface BaseEmailOptions {
  title: string;
  content: string;
  footerText?: string;
}

export function baseHtmlTemplate(options: BaseEmailOptions): string {
  const { title, content, footerText } = options;

  return `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <meta http-equiv="X-UA-Compatible" content="IE=edge">
      </head>
      <body style="font-family: 'Roboto Slab', 'Segoe UI', Arial, sans-serif; line-height: 1.6; font-weight: 300; padding: 20px;">
        <div style="max-width: 600px; margin: 0 auto; color: #4643a6;">
          <h2 style="color: #4643a6; font-family: 'Playfair Display', Georgia, 'Times New Roman', serif; font-style: italic; font-weight: 800;">${title}</h2>
          
          ${content}
          
          <hr style="border: 1px solid #eee; margin: 20px 0;">
          <p style="font-size: 12px; color: #8984d1;">
            ${
              footerText ||
              "If you have any questions, feel free to reply to this email or contact us at info@thebond.lu"
            }
          </p>
        </div>
      </body>
    </html>
  `;
}

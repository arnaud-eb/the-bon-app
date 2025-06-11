import { EmailTemplate } from "./types";
import { baseHtmlTemplate } from "./base";

interface EventConfirmationTemplateData {
  firstName: string;
  eventTitle: string;
  eventDate: string;
  eventTime: string;
  eventLocation: string;
  eventDescription: string;
  price: number;
}

export function getEventConfirmationEmailTemplate(
  data: EventConfirmationTemplateData
): EmailTemplate {
  const {
    firstName,
    eventTitle,
    eventDate,
    eventTime,
    eventLocation,
    eventDescription,
    price,
  } = data;

  const priceText =
    price > 0
      ? `Just a heads-up: the event costs €${price}, payable onsite on the day of the event.`
      : "This is a free event.";

  const content = `
    <p>Hi ${firstName},</p>
    
    <p>Thank you for registering for <strong>${eventTitle}</strong>!</p>
    
    <div style="background-color: #fee1d7; padding: 20px; border-radius: 5px; margin: 20px 0;">
      <h3 style="color: #4643a6; margin-top: 0;">Event Details</h3>
      <p><strong>Date:</strong> ${eventDate}</p>
      <p><strong>Time:</strong> ${eventTime}</p>
      <p><strong>Location:</strong> ${eventLocation}</p>
    </div>
    
    <div style="margin: 20px 0;">
      <p>${eventDescription}</p>
    </div>

    <p>${priceText}</p>
    
    <p>We look forward to seeing you there!</p>
    
    <p style="margin-top: 30px;">
      Best regards,<br>
      The Bond Crew
    </p>
  `;

  return {
    text: `
Hi ${firstName},

Thank you for registering for "${eventTitle}"!

Event Details:
Date: ${eventDate}
Time: ${eventTime}
Location: ${eventLocation}

${eventDescription}

${priceText}

We look forward to seeing you there!

Best regards,
The Bond Crew
    `.trim(),
    html: baseHtmlTemplate({
      title: "Registration Confirmed!",
      content,
      footerText:
        "If you have any questions about the event or need to cancel your registration, please contact us at info@thebond.lu",
    }),
  };
}

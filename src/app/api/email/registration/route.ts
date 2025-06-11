import { NextResponse } from "next/server";
import { validateApiRequest } from "@/lib/api/route-utils";
import { getEmailService } from "@/lib/email/email-service";
import { getEventConfirmationEmailTemplate } from "@/lib/email/templates";
import { withRetry } from "@/lib/email/retry";

export async function POST(request: Request) {
  try {
    // Validate request (API key and rate limiting)
    const validationError = await validateApiRequest(request);
    if (validationError) return validationError;

    // Verify request body
    const body = await request.json();
    const {
      email,
      firstName,
      eventTitle,
      eventDate,
      eventTime,
      eventLocation,
      eventDescription,
      price,
    } = body;

    if (
      !email ||
      !firstName ||
      !eventTitle ||
      !eventDate ||
      !eventTime ||
      !eventLocation ||
      !eventDescription ||
      price === undefined
    ) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    // Send confirmation email with retries
    const emailService = getEmailService();
    const template = getEventConfirmationEmailTemplate({
      firstName,
      eventTitle,
      eventDate,
      eventTime,
      eventLocation,
      eventDescription,
      price,
    });

    const isEmailSent = await withRetry(
      async () => {
        return await emailService.sendEmail({
          to: email,
          subject: `Registration Confirmed: ${eventTitle}`,
          text: template.text,
          html: template.html,
        });
      },
      {
        onRetry: (retryCount, maxRetries) => {
          console.warn(
            `Registration confirmation email send failed, attempt ${retryCount} of ${maxRetries}. Retrying...`
          );
        },
      }
    );

    if (!isEmailSent) {
      return NextResponse.json(
        { error: "Failed to send registration confirmation email" },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error in registration email API:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

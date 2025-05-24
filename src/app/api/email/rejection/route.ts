import { NextResponse } from "next/server";
import { getEmailService } from "@/lib/email/email-service";
import { validateApiRequest } from "@/lib/api/route-utils";
import { getRejectionEmailTemplate } from "@/lib/email/templates";
import { withRetry } from "@/lib/email/retry";

export async function POST(request: Request) {
  try {
    // Validate request (API key and rate limiting)
    const validationError = await validateApiRequest(request);
    if (validationError) return validationError;

    // Verify request body
    const body = await request.json();
    const { email, firstName } = body;

    if (!email || !firstName) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    // Send rejection email with retries
    const emailService = getEmailService();
    const template = getRejectionEmailTemplate({ firstName });

    const isEmailSent = await withRetry(
      async () => {
        return await emailService.sendEmail({
          to: email,
          subject: "Your Application to The Bond",
          text: template.text,
          html: template.html,
        });
      },
      {
        onRetry: (retryCount, maxRetries) => {
          console.warn(
            `Email send failed, attempt ${retryCount} of ${maxRetries}. Retrying...`
          );
        },
      }
    );

    if (!isEmailSent) {
      return NextResponse.json(
        { error: "Failed to send rejection email" },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error in rejection email API:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

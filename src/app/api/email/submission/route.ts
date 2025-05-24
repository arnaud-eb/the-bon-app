import { NextResponse } from "next/server";
import { getEmailService } from "@/lib/email/email-service";
import { validateApiRequest } from "@/lib/api/route-utils";
import { getSubmissionEmailTemplate } from "@/lib/email/templates";
import { getAdminSubmissionEmailTemplate } from "@/lib/email/templates";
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

    // Send submission emails with retries
    const emailService = getEmailService();
    const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "https://www.thebond.lu";
    const adminUrl = `${baseUrl}/admin`;

    // Send email to applicant
    const applicantTemplate = getSubmissionEmailTemplate({ firstName });
    const isApplicantEmailSent = await withRetry(
      async () => {
        return await emailService.sendEmail({
          to: email,
          subject: "Your Application to The Bond",
          text: applicantTemplate.text,
          html: applicantTemplate.html,
        });
      },
      {
        onRetry: (retryCount, maxRetries) => {
          console.warn(
            `Applicant email send failed, attempt ${retryCount} of ${maxRetries}. Retrying...`
          );
        },
      }
    );

    // Send email to admin
    const adminTemplate = getAdminSubmissionEmailTemplate({
      firstName,
      email,
      adminUrl,
    });
    const isAdminEmailSent = await withRetry(
      async () => {
        return await emailService.sendEmail({
          to: "info@thebond.lu",
          subject: "New Application Received - Review Required",
          text: adminTemplate.text,
          html: adminTemplate.html,
        });
      },
      {
        onRetry: (retryCount, maxRetries) => {
          console.warn(
            `Admin email send failed, attempt ${retryCount} of ${maxRetries}. Retrying...`
          );
        },
      }
    );

    if (!isApplicantEmailSent || !isAdminEmailSent) {
      return NextResponse.json(
        { error: "Failed to send one or more submission emails" },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error in submission email API:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

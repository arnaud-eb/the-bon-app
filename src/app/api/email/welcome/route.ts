import { NextResponse } from "next/server";
import { getAuth } from "firebase-admin/auth";
import { getEmailService } from "@/lib/email/email-service";
import { getWelcomeEmailTemplate } from "@/lib/email/templates";
import { validateApiRequest } from "@/lib/api/route-utils";
import { withRetry } from "@/lib/email/retry";
import { initializeFirebaseAdmin } from "@/lib/firebase/admin";
import { buildAppUrl } from "@/lib/url-utils";

// Initialize Firebase Admin
initializeFirebaseAdmin();

export async function POST(request: Request) {
  try {
    // Validate request (API key and rate limiting)
    const validationError = await validateApiRequest(request);
    if (validationError) return validationError;

    // Verify request body
    const body = await request.json();
    const { email, firstName, userId } = body;

    if (!email || !firstName || !userId) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    // Verify the user exists
    const auth = getAuth();
    try {
      await auth.getUser(userId);
    } catch {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    // Generate sign-in link for initial password setup
    const completeRegistrationUrl = buildAppUrl("/complete-registration");
    const actionCodeSettings = {
      url: completeRegistrationUrl,
      handleCodeInApp: true,
    };
    const signInLink = await auth.generateSignInWithEmailLink(
      email,
      actionCodeSettings
    );

    console.log("signInLink", signInLink);

    // Send welcome email with retries
    const emailService = getEmailService();
    const template = getWelcomeEmailTemplate({
      firstName,
      signInLink,
      completeRegistrationUrl: actionCodeSettings.url,
    });

    const isEmailSent = await withRetry(
      async () => {
        return await emailService.sendEmail({
          to: email,
          subject: "Welcome to The Bond - Complete Your Registration",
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
      // TODO: Store failed email in a database for later retry
      return NextResponse.json(
        { error: "Failed to send welcome email" },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error in welcome email API:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

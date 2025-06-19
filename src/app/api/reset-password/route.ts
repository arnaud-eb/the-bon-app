import { NextResponse } from "next/server";
import { getAuth } from "firebase-admin/auth";
import { getFirestore } from "firebase-admin/firestore";
import { getEmailService } from "@/lib/email/email-service";
import { getPasswordResetEmailTemplate } from "@/lib/email/templates";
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
    const { email } = body;

    if (!email) {
      return NextResponse.json({ error: "Email is required" }, { status: 400 });
    }

    const auth = getAuth();
    const db = getFirestore();

    // Try to find user by email
    let userRecord = null;
    let firstName = null;
    let userId = null;

    try {
      userRecord = await auth.getUserByEmail(email);
      userId = userRecord.uid;
    } catch {
      // User not found - this is expected for email enumeration protection
      return NextResponse.json({ success: true });
    }

    // Always return success for email enumeration protection
    // Only proceed with email sending if user exists
    if (!userRecord) {
      return NextResponse.json({ success: true });
    }

    // If user exists, get their firstName from the applications collection
    try {
      const applicationsRef = db.collection("applications");
      const query = applicationsRef.where("userId", "==", userId);
      const snapshot = await query.get();

      if (!snapshot.empty) {
        const applicationData = snapshot.docs[0].data();
        firstName = applicationData.firstName || "User";
      } else {
        // Fallback if no application found
        firstName = "User";
      }
    } catch (error) {
      console.error("Error fetching user application data:", error);
      firstName = "User";
    }

    // Generate sign-in link for password reset
    const resetPasswordUrl = buildAppUrl("/reset-password");
    const actionCodeSettings = {
      url: resetPasswordUrl,
      handleCodeInApp: true,
    };

    const signInLink = await auth.generateSignInWithEmailLink(
      email,
      actionCodeSettings
    );

    // Send password reset email with retries
    const emailService = getEmailService();
    const template = getPasswordResetEmailTemplate({
      firstName,
      signInLink,
    });

    const isEmailSent = await withRetry(
      async () => {
        return await emailService.sendEmail({
          to: email,
          subject: "Reset Your Password - The Bond",
          text: template.text,
          html: template.html,
        });
      },
      {
        onRetry: (retryCount, maxRetries) => {
          console.warn(
            `Password reset email send failed, attempt ${retryCount} of ${maxRetries}. Retrying...`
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
    console.error("Error in reset-password API:", error);
    // Return success even on error to prevent email enumeration
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

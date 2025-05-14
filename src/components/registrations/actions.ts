"use server";

import { getAuth } from "firebase-admin/auth";
import { getFirestore } from "firebase-admin/firestore";
import { initializeApp, getApps, cert } from "firebase-admin/app";
import { updateApplicationStatus } from "@/lib/firebase/firestore";

// Initialize Firebase Admin if not already initialized
if (!getApps().length) {
  initializeApp({
    credential: cert({
      projectId: process.env.FIREBASE_PROJECT_ID,
      clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
      privateKey: process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, "\n"),
    }),
  });
}

if (!process.env.NEXT_PUBLIC_APP_URL) {
  throw new Error("NEXT_PUBLIC_APP_URL environment variable is not set");
}

if (!process.env.NEXT_PUBLIC_SMTP_FROM_EMAIL) {
  throw new Error(
    "NEXT_PUBLIC_SMTP_FROM_EMAIL environment variable is not set"
  );
}

export async function approveApplication(
  applicationId: string,
  email: string,
  firstName: string
) {
  try {
    const auth = getAuth();
    const db = getFirestore(); // Get Admin SDK Firestore instance

    // 1. Create user in Firebase Auth
    const userRecord = await auth.createUser({
      email,
      emailVerified: false,
    });

    // 2. Generate password reset link
    const resetLink = await auth.generatePasswordResetLink(email, {
      url: `${process.env.NEXT_PUBLIC_APP_URL}/login`, // Redirect to login page after password reset
    });

    // 3. Send welcome email with password reset link using firestore-send-email extension
    const mailCollection = db.collection("mail");
    await mailCollection.add({
      to: email,
      from: process.env.NEXT_PUBLIC_SMTP_FROM_EMAIL,
      template: {
        name: "welcome",
        data: {
          firstName,
          resetLink,
          loginUrl: `${process.env.NEXT_PUBLIC_APP_URL}/login`,
        },
      },
      message: {
        subject: "Welcome to The Bond - Complete Your Registration",
        text: `
Dear ${firstName},

Your application to join The Bond has been approved! We're excited to have you as part of our community.

To complete your registration and set up your password, please visit this link:
${resetLink}

This link will expire in 24 hours for security reasons.

Once you've set your password, you can log in to your account at ${process.env.NEXT_PUBLIC_APP_URL}/login

Welcome aboard!

Best regards,
The Bond Team
        `,
        html: `
          <p>Dear ${firstName},</p>
          <p>Your application to join The Bond has been approved! We're excited to have you as part of our community.</p>
          <p>To complete your registration and set up your password, please click the link below:</p>
          <p><a href="${resetLink}">Set Your Password</a></p>
          <p>This link will expire in 24 hours for security reasons.</p>
          <p>Once you've set your password, you can log in to your account at ${process.env.NEXT_PUBLIC_APP_URL}/login</p>
          <p>Welcome aboard!</p>
          <p>Best regards,<br>The Bond Team</p>
        `,
      },
    });

    // 4. Update application status using Admin SDK
    await updateApplicationStatus(
      db,
      applicationId,
      "approved",
      userRecord.uid
    );

    return { success: true };
  } catch (error) {
    console.error("Error approving application:", error);
    return { success: false, error: "Failed to approve application" };
  }
}

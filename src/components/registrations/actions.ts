"use server";

import { getAuth } from "firebase-admin/auth";
import { getFirestore } from "firebase-admin/firestore";
import { initializeApp, getApps, cert } from "firebase-admin/app";
import { revalidatePath } from "next/cache";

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

export async function approveApplication(
  applicationId: string,
  email: string,
  firstName: string
) {
  const auth = getAuth();
  const db = getFirestore();
  let createdUserUid: string | null = null;

  try {
    // 1. Start a Firestore transaction to ensure atomicity
    await db.runTransaction(async (transaction) => {
      // First, verify the application is still pending
      const applicationRef = db.collection("applications").doc(applicationId);
      const applicationDoc = await transaction.get(applicationRef);

      if (!applicationDoc.exists) {
        throw new Error("Application not found");
      }

      const applicationData = applicationDoc.data();
      if (applicationData?.status !== "pending") {
        throw new Error("Application is no longer pending");
      }

      // 2. Create user in Firebase Auth
      const userRecord = await auth.createUser({
        email,
        emailVerified: false,
      });
      createdUserUid = userRecord.uid;

      // 3. Update application status within the transaction
      transaction.update(applicationRef, {
        status: "approved",
        userId: userRecord.uid,
        updatedAt: new Date(),
      });
    });

    // If we get here, both user creation and application update were successful
    // Now we can trigger the welcome email asynchronously
    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_APP_URL}/api/email/welcome`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${process.env.INTERNAL_API_KEY}`,
          },
          body: JSON.stringify({
            email,
            firstName,
            userId: createdUserUid,
          }),
        }
      );

      if (!response.ok) {
        // Log the error but don't fail the operation
        const error = await response.json();
        console.warn("Failed to trigger welcome email:", error);
        // TODO: Consider implementing a queue for failed emails
      }
    } catch (error) {
      // Log the error but don't fail the operation
      console.warn("Error triggering welcome email:", error);
      // TODO: Consider implementing a queue for failed emails
    }

    // Revalidate the admin page to show updated list
    revalidatePath("/admin");
    revalidatePath(`/admin/registrations/${applicationId}`);

    return { success: true };
  } catch (error) {
    console.error("Error approving application:", error);

    // If we created a user but something else failed, clean up the user
    if (createdUserUid) {
      try {
        await auth.deleteUser(createdUserUid);
        console.log(
          `Cleaned up orphaned user ${createdUserUid} after failed approval`
        );
      } catch (deleteError) {
        // Log but don't throw - we don't want to mask the original error
        console.error("Failed to clean up orphaned user:", deleteError);
      }
    }

    // Return a user-friendly error message
    let errorMessage = "Failed to approve application";
    if (error instanceof Error) {
      if (error.message === "Application not found") {
        errorMessage = "Application not found";
      } else if (error.message === "Application is no longer pending") {
        errorMessage = "Application has already been processed";
      } else if (error.message.includes("email-already-in-use")) {
        errorMessage = "This email address is already registered";
      }
    }

    return { success: false, error: errorMessage };
  }
}

export async function rejectApplication(
  applicationId: string,
  email: string,
  firstName: string
) {
  const db = getFirestore();

  try {
    // 1. Start a Firestore transaction to ensure atomicity
    await db.runTransaction(async (transaction) => {
      // First, verify the application is still pending
      const applicationRef = db.collection("applications").doc(applicationId);
      const applicationDoc = await transaction.get(applicationRef);

      if (!applicationDoc.exists) {
        throw new Error("Application not found");
      }

      const applicationData = applicationDoc.data();
      if (applicationData?.status !== "pending") {
        throw new Error("Application is no longer pending");
      }

      // 2. Update application status within the transaction
      transaction.update(applicationRef, {
        status: "rejected",
        updatedAt: new Date(),
      });
    });

    // If we get here, the application update was successful
    // Now we can trigger the rejection email asynchronously
    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_APP_URL}/api/email/rejection`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${process.env.INTERNAL_API_KEY}`,
          },
          body: JSON.stringify({
            email,
            firstName,
          }),
        }
      );

      if (!response.ok) {
        // Log the error but don't fail the operation
        const error = await response.json();
        console.warn("Failed to trigger rejection email:", error);
      }
    } catch (error) {
      // Log the error but don't fail the operation
      console.warn("Error triggering rejection email:", error);
    }

    // Revalidate the admin page to show updated list
    revalidatePath("/admin");
    revalidatePath(`/admin/registrations/${applicationId}`);

    return { success: true };
  } catch (error) {
    console.error("Error rejecting application:", error);

    // Return a user-friendly error message
    let errorMessage = "Failed to reject application";
    if (error instanceof Error) {
      if (error.message === "Application not found") {
        errorMessage = "Application not found";
      } else if (error.message === "Application is no longer pending") {
        errorMessage = "Application has already been processed";
      }
    }

    return { success: false, error: errorMessage };
  }
}

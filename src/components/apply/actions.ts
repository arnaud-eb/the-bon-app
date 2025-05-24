"use server";

import { submitApplication } from "@/lib/firebase/firestore";
import { FormData } from "./ApplicationForm";
import { getFirestore } from "firebase/firestore";
import { getAuthenticatedAppForUser } from "@/lib/firebase/serverApp";

export async function submitApplicationAction(application: FormData) {
  try {
    const { firebaseServerApp } = await getAuthenticatedAppForUser();
    const db = getFirestore(firebaseServerApp);

    // First, submit the application to the database
    await submitApplication(db, application);

    // Then, send the confirmation email
    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_APP_URL}/api/email/submission`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${process.env.INTERNAL_API_KEY}`,
          },
          body: JSON.stringify({
            email: application.email,
            firstName: application.firstName,
          }),
        }
      );

      if (!response.ok) {
        // Log the error but don't fail the operation
        const error = await response.json();
        console.warn("Failed to send submission confirmation email:", error);
        // TODO: Consider implementing a queue for failed emails
      }
    } catch (error) {
      // Log the error but don't fail the operation
      console.warn("Error sending submission confirmation email:", error);
      // TODO: Consider implementing a queue for failed emails
    }

    return { success: true };
  } catch (error) {
    console.error("Failed to submit application:", error);
    return { success: false, error: "Failed to submit application" };
  }
}

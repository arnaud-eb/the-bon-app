"use server";

import { submitApplication } from "@/lib/firebase/firestore";
import { FormData } from "./ApplicationForm";
import { getFirestore } from "firebase/firestore";
import { getAuthenticatedAppForUser } from "@/lib/firebase/serverApp";

export async function submitApplicationAction(application: FormData) {
  try {
    const { firebaseServerApp } = await getAuthenticatedAppForUser();
    const db = getFirestore(firebaseServerApp);
    await submitApplication(db, application);
    return { success: true };
  } catch (error) {
    console.error("Failed to submit application:", error);
    return { success: false, error: "Failed to submit application" };
  }
}

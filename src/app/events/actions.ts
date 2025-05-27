"use server";

import { revalidatePath } from "next/cache";
import { getAuthenticatedAppForUser } from "@/lib/firebase/serverApp";
import {
  getFirestore,
  runTransaction,
  doc,
  collection,
  serverTimestamp,
} from "firebase/firestore";

export async function registerForEvent(eventId: string) {
  try {
    const { firebaseServerApp, currentUser } =
      await getAuthenticatedAppForUser();

    if (!currentUser) {
      throw new Error("User must be logged in to register for an event");
    }

    const db = getFirestore(firebaseServerApp);

    // Use a transaction to ensure both operations succeed or fail together
    await runTransaction(db, async (transaction) => {
      // First, read the event document
      const eventRef = doc(db, "events", eventId);
      const eventDoc = await transaction.get(eventRef);
      if (!eventDoc.exists()) {
        throw new Error("Event not found");
      }

      const eventData = eventDoc.data();
      if (eventData.attendees >= eventData.maxAttendees) {
        throw new Error("Event is fully booked");
      }

      // Then, perform all writes
      const registrationRef = doc(collection(db, "eventRegistrations"));
      const now = serverTimestamp();
      transaction.set(registrationRef, {
        eventId,
        userId: currentUser.uid,
        status: "confirmed",
        registeredAt: now,
        createdAt: now,
        updatedAt: now,
      });

      transaction.update(eventRef, {
        attendees: eventData.attendees + 1,
        updatedAt: now,
      });
    });

    // Revalidate the event page
    revalidatePath(`/events/${eventId}`);

    return { success: true };
  } catch (error) {
    console.error("Error registering for event:", error);
    return {
      success: false,
      error:
        error instanceof Error ? error.message : "Failed to register for event",
    };
  }
}

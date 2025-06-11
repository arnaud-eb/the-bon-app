"use server";

import { revalidatePath } from "next/cache";
import { getAuthenticatedAppForUser } from "@/lib/firebase/serverApp";
import {
  getFirestore,
  runTransaction,
  doc,
  collection,
  serverTimestamp,
  Timestamp,
} from "firebase/firestore";
import { Event } from "@/lib/firebase/firestore";
import { formatTime } from "@/lib/utils";

// Type for the raw Firestore document data
type FirestoreEventData = Omit<
  Event,
  "startTime" | "endTime" | "createdAt" | "updatedAt"
> & {
  startTime: Timestamp;
  endTime: Timestamp;
  createdAt: Timestamp;
  updatedAt: Timestamp;
};

type EmailDataType = {
  title: string;
  startTime: Timestamp;
  location: string;
  introduction: string;
  price: number;
};

// TODO: refactor this whole file to be more readable and maintainable
export async function registerForEvent(eventId: string) {
  try {
    const { firebaseServerApp, currentUser } =
      await getAuthenticatedAppForUser();

    if (!currentUser) {
      throw new Error("User must be logged in to register for an event");
    }

    const db = getFirestore(firebaseServerApp);

    // The transaction will return the data needed for the email
    const emailPayload = await runTransaction(
      db,
      async (transaction): Promise<EmailDataType> => {
        // First, read the event document
        const eventRef = doc(db, "events", eventId);
        const eventDoc = await transaction.get(eventRef);
        if (!eventDoc.exists()) {
          throw new Error("Event not found");
        }

        const data = eventDoc.data() as FirestoreEventData;
        if (
          !data ||
          !data.title ||
          !data.startTime ||
          !data.location ||
          !data.introduction ||
          data.price === undefined
        ) {
          throw new Error("Invalid event data");
        }

        if (data.attendees >= data.maxAttendees) {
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
          attendees: data.attendees + 1,
          updatedAt: now,
        });

        // Return the data needed for the email
        return {
          title: data.title,
          startTime: data.startTime,
          location: data.location,
          introduction: data.introduction,
          price: data.price,
        };
      }
    );

    if (!emailPayload) {
      // Should not happen if transaction is successful
      throw new Error("Failed to get event data for email after transaction");
    }

    // Send confirmation email
    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_APP_URL}/api/email/registration`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${process.env.INTERNAL_API_KEY}`,
          },
          body: JSON.stringify({
            email: currentUser.email,
            firstName: currentUser.displayName?.split(" ")[0] || "there",
            eventTitle: emailPayload.title,
            eventDate: emailPayload.startTime
              .toDate()
              .toLocaleDateString("en-US", {
                month: "long",
                day: "numeric",
                year: "numeric",
              }),
            eventTime: formatTime(emailPayload.startTime.toDate()),
            eventLocation: emailPayload.location,
            eventDescription: emailPayload.introduction,
            price: emailPayload.price,
          }),
        }
      );

      if (!response.ok) {
        // Log the error but don't fail the operation
        console.warn(
          "Failed to send registration confirmation email:",
          await response.json()
        );
        // TODO: Consider implementing a queue for failed emails
      }
    } catch (error) {
      // Log the error but don't fail the operation
      console.warn("Error sending registration confirmation email:", error);
      // TODO: Consider implementing a queue for failed emails
    }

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

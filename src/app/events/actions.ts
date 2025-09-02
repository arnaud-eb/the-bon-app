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
import {
  Event,
  getEventById,
  isUserRegisteredForEvent,
} from "@/lib/firebase/firestore";
import { formatTime } from "@/lib/utils";
import { stripe, STRIPE_CONFIG } from "@/lib/stripe/config";
import { headers } from "next/headers";
import { User } from "firebase/auth";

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

// Event error codes for consistent error handling
export type EventErrorCode =
  | "AUTH_REQUIRED"
  | "INVALID_EVENT_DATA"
  | "EVENT_NOT_FOUND"
  | "EVENT_ALREADY_STARTED"
  | "ALREADY_REGISTERED"
  | "FREE_EVENT_ONLY"
  | "PAID_EVENT_ONLY"
  | "STRIPE_ERROR"
  | "INTERNAL_ERROR";

// Types for Server Action responses
export type EventActionResult =
  | { success: true; message: string; eventTitle: string }
  | { success: false; error: string; code: EventErrorCode };

// Types for checkout session response
export type CheckoutActionResult =
  | { success: true; sessionId: string; clientSecret: string }
  | { success: false; error: string; code: EventErrorCode };

// Types for validation result - clean, focused on business logic
type ValidationSuccess = {
  success: true;
  user: User;
  event: Event;
};

type ValidationFailure = {
  success: false;
  error: string;
  code: EventErrorCode;
};

type ValidationResult = ValidationSuccess | ValidationFailure;

// Pure validation logic - no infrastructure concerns
async function validateEventRegistration(
  eventId: string
): Promise<ValidationResult> {
  try {
    // Authenticate user
    const { firebaseServerApp, currentUser } =
      await getAuthenticatedAppForUser();

    if (!currentUser) {
      return {
        success: false,
        error: "Authentication required",
        code: "AUTH_REQUIRED",
      };
    }

    // Validate event ID
    if (!eventId || typeof eventId !== "string") {
      return {
        success: false,
        error: "Event ID is required",
        code: "INVALID_EVENT_DATA",
      };
    }

    // Get event details from Firestore
    const db = getFirestore(firebaseServerApp);
    const eventData = await getEventById(db, eventId);

    if (!eventData) {
      return {
        success: false,
        error: "Event not found",
        code: "EVENT_NOT_FOUND",
      };
    }

    // Check if event has already started
    const now = new Date();
    if (eventData.startTime < now) {
      return {
        success: false,
        error: "Registration is closed for this event",
        code: "EVENT_ALREADY_STARTED",
      };
    }

    // Check if user is already registered
    const isAlreadyRegistered = await isUserRegisteredForEvent(
      db,
      eventId,
      currentUser.uid
    );
    if (isAlreadyRegistered) {
      return {
        success: false,
        error: "You are already registered for this event",
        code: "ALREADY_REGISTERED",
      };
    }

    return {
      success: true,
      user: currentUser,
      event: eventData,
    };
  } catch (error) {
    console.error("Error validating event registration:", error);
    return {
      success: false,
      error: "Internal server error",
      code: "INTERNAL_ERROR",
    };
  }
}

// TODO: refactor this whole file to be more readable and maintainable
export async function registerForEvent(eventId: string) {
  try {
    const { firebaseServerApp, currentUser } =
      await getAuthenticatedAppForUser();

    if (!currentUser) {
      throw new Error("User must be logged in to register for an event");
    }

    const db = getFirestore(firebaseServerApp as any);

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

// Register for free events using shared validation
export async function registerForFreeEvent(
  eventId: string
): Promise<EventActionResult> {
  const validation = await validateEventRegistration(eventId);

  if (!validation.success) {
    return validation;
  }

  const { user, event } = validation;

  // Only allow free events
  if (event.price > 0) {
    return {
      success: false,
      error: "This event requires payment. Please use the checkout process.",
      code: "PAID_EVENT_ONLY",
    };
  }

  try {
    // Get fresh database instance - proper separation of concerns
    const { firebaseServerApp } = await getAuthenticatedAppForUser();
    const db = getFirestore(firebaseServerApp);

    // The transaction will return the data needed for the email
    const emailPayload = await runTransaction(
      db,
      async (transaction): Promise<EmailDataType> => {
        // Re-check event capacity within transaction
        const eventRef = doc(db, "events", eventId);
        const eventDoc = await transaction.get(eventRef);
        if (!eventDoc.exists()) {
          throw new Error("Event not found");
        }

        const eventData = eventDoc.data() as FirestoreEventData;
        if (eventData.attendees >= eventData.maxAttendees) {
          throw new Error("Event is fully booked");
        }

        // Create registration record
        const registrationRef = doc(collection(db, "eventRegistrations"));
        const now = serverTimestamp();
        transaction.set(registrationRef, {
          eventId,
          userId: user.uid,
          status: "confirmed",
          registeredAt: now,
          createdAt: now,
          updatedAt: now,
        });

        // Update event attendee count
        transaction.update(eventRef, {
          attendees: eventData.attendees + 1,
          updatedAt: now,
        });

        // Return the data needed for the email
        return {
          title: eventData.title,
          startTime: eventData.startTime,
          location: eventData.location,
          introduction: eventData.introduction,
          price: eventData.price,
        };
      }
    );

    // Send confirmation email
    await sendConfirmationEmail(user, event, emailPayload);

    // Revalidate the event page
    revalidatePath(`/events/${eventId}`);

    return {
      success: true,
      message: "Successfully registered for the event!",
      eventTitle: event.title,
    };
  } catch (error) {
    console.error("Error registering for free event:", error);
    return {
      success: false,
      error:
        error instanceof Error ? error.message : "Failed to register for event",
      code: "INTERNAL_ERROR",
    };
  }
}

// Helper function to send registration confirmation email
async function sendConfirmationEmail(
  user: User,
  _event: Event,
  emailPayload: EmailDataType
) {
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
          email: user.email,
          firstName: user.displayName?.split(" ")[0] || "there",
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
      console.warn(
        "Failed to send registration confirmation email:",
        await response.json()
      );
    }
  } catch (error) {
    console.warn("Error sending registration confirmation email:", error);
  }
}

// Create Stripe checkout session for paid events
export async function createCheckoutSession(
  eventId: string
): Promise<CheckoutActionResult> {
  const validation = await validateEventRegistration(eventId);

  if (!validation.success) {
    return validation;
  }

  const { user, event } = validation;

  // Only allow paid events
  if (event.price === 0) {
    return {
      success: false,
      error: "This event is free and does not require payment",
      code: "FREE_EVENT_ONLY",
    };
  }

  try {
    // Get the origin for return URL
    const origin =
      (await headers()).get("origin") || process.env.NEXT_PUBLIC_APP_URL;

    if (!origin) {
      throw new Error("Unable to determine app origin for return URL");
    }

    // Create Stripe checkout session with embedded UI
    const session = await stripe.checkout.sessions.create({
      ui_mode: "embedded",
      mode: "payment",
      currency: STRIPE_CONFIG.currency,
      customer_email: user.email || undefined,
      line_items: [
        {
          price_data: {
            currency: STRIPE_CONFIG.currency,
            product_data: {
              name: event.title,
              description: `Event by ${event.organizer}`,
              metadata: {
                eventId,
                eventTitle: event.title,
              },
            },
            unit_amount: Math.round(event.price * 100), // Convert to cents
          },
          quantity: 1,
        },
      ],
      metadata: {
        eventId,
        userId: user.uid,
        eventTitle: event.title,
        userEmail: user.email || "",
      },
      return_url: `${origin}/events/${eventId}/confirmation?session_id={CHECKOUT_SESSION_ID}`,
    });

    if (!session.client_secret) {
      throw new Error("Failed to create checkout session client secret");
    }

    return {
      success: true,
      sessionId: session.id,
      clientSecret: session.client_secret,
    };
  } catch (error) {
    console.error("Error creating checkout session:", error);
    return {
      success: false,
      error:
        error instanceof Error
          ? error.message
          : "Failed to create checkout session",
      code: "STRIPE_ERROR",
    };
  }
}

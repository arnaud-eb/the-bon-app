import { NextRequest, NextResponse } from "next/server";
import { headers } from "next/headers";
import { stripe } from "@/lib/stripe/config";
import { getFirestore, doc, collection, runTransaction, serverTimestamp } from "firebase/firestore";
import { getAuthenticatedAppForUser } from "@/lib/firebase/serverApp";
import { getEventById } from "@/lib/firebase/firestore";
import { revalidatePath } from "next/cache";
import type Stripe from "stripe";

const endpointSecret = process.env.STRIPE_WEBHOOK_SECRET;

export async function POST(req: NextRequest) {
  if (!endpointSecret) {
    console.error("STRIPE_WEBHOOK_SECRET is not configured");
    return NextResponse.json(
      { error: "Webhook secret not configured" },
      { status: 500 }
    );
  }

  try {
    const body = await req.text();
    const headersList = await headers();
    const sig = headersList.get("stripe-signature");

    if (!sig) {
      console.error("No Stripe signature found");
      return NextResponse.json(
        { error: "No signature found" },
        { status: 400 }
      );
    }

    // Verify webhook signature
    let event;
    try {
      event = stripe.webhooks.constructEvent(body, sig, endpointSecret);
    } catch (err) {
      console.error("Webhook signature verification failed:", err);
      return NextResponse.json(
        { error: "Invalid signature" },
        { status: 400 }
      );
    }

    // Handle the webhook event
    switch (event.type) {
      case "checkout.session.completed":
        await handleCheckoutCompleted(event.data.object);
        break;
      case "checkout.session.expired":
        await handleCheckoutExpired(event.data.object);
        break;
      default:
        console.log(`Unhandled event type: ${event.type}`);
    }

    return NextResponse.json({ received: true });
  } catch (error) {
    console.error("Webhook handler error:", error);
    return NextResponse.json(
      { error: "Webhook handler failed" },
      { status: 500 }
    );
  }
}

async function handleCheckoutCompleted(session: Stripe.Checkout.Session) {
  console.log("Processing completed checkout session:", session.id);

  try {
    const { eventId, userId, eventTitle, userEmail } = session.metadata || {};

    if (!eventId || !userId) {
      console.error("Missing required metadata in session:", session.metadata);
      return;
    }

    // Get a server-side app instance (we can't use authenticated user here)
    // Instead, we'll use admin access since this is a webhook
    const { firebaseServerApp } = await getAuthenticatedAppForUser();
    const db = getFirestore(firebaseServerApp as any);

    // Register the user for the event in a transaction
    await runTransaction(db, async (transaction) => {
      // Get fresh event data
      const eventRef = doc(db, "events", eventId);
      const eventDoc = await transaction.get(eventRef);
      
      if (!eventDoc.exists()) {
        throw new Error(`Event ${eventId} not found`);
      }

      const eventData = eventDoc.data();
      
      // Check if there's still capacity (though this should be rare)
      if (eventData.attendees >= eventData.maxAttendees) {
        console.warn(`Event ${eventId} is now full, payment succeeded but registration failed`);
        // You might want to send a refund here or handle this edge case
        throw new Error("Event is now full");
      }

      // Create registration record
      const registrationRef = doc(collection(db, "eventRegistrations"));
      const now = serverTimestamp();
      
      transaction.set(registrationRef, {
        eventId,
        userId,
        status: "confirmed",
        paymentStatus: "paid",
        stripeSessionId: session.id,
        registeredAt: now,
        createdAt: now,
        updatedAt: now,
      });

      // Update event attendee count
      transaction.update(eventRef, {
        attendees: eventData.attendees + 1,
        updatedAt: now,
      });
    });

    // Send confirmation email
    if (userEmail && eventTitle) {
      await sendPaymentConfirmationEmail(userEmail, eventTitle, eventId);
    }

    // Revalidate the event page
    revalidatePath(`/events/${eventId}`);

    console.log(`Successfully registered user ${userId} for event ${eventId}`);
  } catch (error) {
    console.error("Error handling checkout completion:", error);
    // You might want to implement retry logic or dead letter queue here
  }
}

async function handleCheckoutExpired(session: Stripe.Checkout.Session) {
  console.log("Checkout session expired:", session.id);
  // You might want to log this or clean up any temporary data
  // For now, we'll just log it
}

async function sendPaymentConfirmationEmail(
  userEmail: string,
  eventTitle: string,
  eventId: string
) {
  try {
    // Get event details for the email
    const { firebaseServerApp } = await getAuthenticatedAppForUser();
    const db = getFirestore(firebaseServerApp as any);
    const event = await getEventById(db, eventId);

    if (!event) {
      console.warn(`Could not find event ${eventId} for confirmation email`);
      return;
    }

    const response = await fetch(
      `${process.env.NEXT_PUBLIC_APP_URL}/api/email/registration`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${process.env.INTERNAL_API_KEY}`,
        },
        body: JSON.stringify({
          email: userEmail,
          firstName: "there", // We don't have the user's name in webhook context
          eventTitle: event.title,
          eventDate: event.startTime.toLocaleDateString("en-US", {
            month: "long",
            day: "numeric",
            year: "numeric",
          }),
          eventTime: event.startTime.toLocaleTimeString("en-US", {
            hour: "numeric",
            minute: "2-digit",
            hour12: true,
          }),
          eventLocation: event.location,
          eventDescription: event.introduction,
          price: event.price,
        }),
      }
    );

    if (!response.ok) {
      console.warn(
        "Failed to send payment confirmation email:",
        await response.json()
      );
    }
  } catch (error) {
    console.warn("Error sending payment confirmation email:", error);
  }
}
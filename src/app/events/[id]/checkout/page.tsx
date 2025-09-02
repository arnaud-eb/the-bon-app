import { Suspense } from "react";
import { notFound, redirect } from "next/navigation";
import { getEventById } from "@/lib/firebase/firestore";
import { getAuthenticatedAppForUser } from "@/lib/firebase/serverApp";
import { getFirestore } from "firebase/firestore";
import EmbeddedStripeCheckout from "@/components/checkout/EmbeddedCheckout";
import { Spinner } from "@/components/ui/Spinner";

interface CheckoutPageProps {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ client_secret?: string; session_id?: string }>;
}

export default async function CheckoutPage({
  params,
  searchParams,
}: CheckoutPageProps) {
  const { id: eventId } = await params;
  const { client_secret: clientSecret, session_id: sessionId } = await searchParams;

  // Validate required parameters
  if (!clientSecret || !sessionId) {
    console.error("Missing checkout session parameters");
    redirect(`/events/${eventId}`);
  }

  // Get authenticated user
  const { firebaseServerApp, currentUser } = await getAuthenticatedAppForUser();
  
  if (!currentUser) {
    redirect(`/login?returnTo=${encodeURIComponent(`/events/${eventId}`)}`);
  }

  // Get event details
  const db = getFirestore(firebaseServerApp);
  const event = await getEventById(db, eventId);

  if (!event) {
    notFound();
  }

  // Validate that this is a paid event
  if (event.price === 0) {
    redirect(`/events/${eventId}`);
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Complete Your Registration
          </h1>
          <p className="text-lg text-gray-600">
            {event.title}
          </p>
          <p className="text-sm text-gray-500 mt-2">
            Event by {event.organizer} • €{event.price.toFixed(2)}
          </p>
        </div>

        <div className="bg-white rounded-lg shadow-sm border p-6">
          <Suspense 
            fallback={
              <div className="flex justify-center items-center h-96">
                <div className="flex flex-col items-center gap-4">
                  <Spinner className="w-8 h-8" />
                  <p className="text-gray-600">Loading checkout...</p>
                </div>
              </div>
            }
          >
            <EmbeddedStripeCheckout clientSecret={clientSecret} />
          </Suspense>
        </div>

        <div className="mt-6 text-center">
          <p className="text-sm text-gray-500">
            Powered by Stripe • Secure payment processing
          </p>
        </div>
      </div>
    </div>
  );
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id: eventId } = await params;
  
  try {
    const { firebaseServerApp } = await getAuthenticatedAppForUser();
    const db = getFirestore(firebaseServerApp);
    const event = await getEventById(db, eventId);
    
    return {
      title: event ? `Checkout - ${event.title}` : "Event Checkout",
      description: event ? `Complete your registration for ${event.title}` : "Complete your event registration",
    };
  } catch {
    return {
      title: "Event Checkout",
      description: "Complete your event registration",
    };
  }
}
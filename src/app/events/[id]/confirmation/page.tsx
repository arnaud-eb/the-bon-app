import { Suspense } from "react";
import { notFound, redirect } from "next/navigation";
import Link from "next/link";
import { CheckCircle, Calendar, MapPin, Clock, Users, Euro } from "lucide-react";
import { getEventById } from "@/lib/firebase/firestore";
import { getAuthenticatedAppForUser } from "@/lib/firebase/serverApp";
import { getFirestore } from "firebase/firestore";
import { stripe } from "@/lib/stripe/config";
import { Button } from "@/components/ui/Button";
import { formatTime } from "@/lib/utils";

interface ConfirmationPageProps {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ session_id?: string }>;
}

async function ConfirmationContent({
  eventId,
  sessionId,
}: {
  eventId: string;
  sessionId: string;
}) {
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

  // Retrieve the checkout session from Stripe
  let session;
  try {
    session = await stripe.checkout.sessions.retrieve(sessionId);
  } catch (error) {
    console.error("Error retrieving checkout session:", error);
    redirect(`/events/${eventId}`);
  }

  // Validate session status
  if (session.status !== "complete") {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center py-8">
        <div className="max-w-md mx-auto text-center">
          <div className="bg-white rounded-lg shadow-sm border p-8">
            <div className="text-yellow-500 mb-4">
              <Clock className="w-16 h-16 mx-auto" />
            </div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">
              Payment Pending
            </h1>
            <p className="text-gray-600 mb-6">
              Your payment is still being processed. Please wait a moment and refresh the page.
            </p>
            <Button asChild>
              <Link href={`/events/${eventId}`}>
                Return to Event
              </Link>
            </Button>
          </div>
        </div>
      </div>
    );
  }

  // Calculate event date and time
  const eventDate = event.startTime.toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
  const eventTime = formatTime(event.startTime);
  const endTime = formatTime(event.endTime);

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-lg shadow-sm border overflow-hidden">
          {/* Success Header */}
          <div className="bg-green-50 border-b border-green-200 px-6 py-8 text-center">
            <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Registration Confirmed!
            </h1>
            <p className="text-lg text-green-700">
              Your payment was successful and you&apos;re registered for the event.
            </p>
          </div>

          {/* Event Details */}
          <div className="px-6 py-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              {event.title}
            </h2>

            <div className="space-y-4 mb-8">
              <div className="flex items-start gap-3">
                <Calendar className="w-5 h-5 text-gray-400 mt-0.5" />
                <div>
                  <p className="font-medium text-gray-900">{eventDate}</p>
                  <p className="text-sm text-gray-600">
                    {eventTime} - {endTime}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-gray-400 mt-0.5" />
                <div>
                  <p className="font-medium text-gray-900">{event.location}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Users className="w-5 h-5 text-gray-400" />
                <p className="text-gray-700">
                  Organized by <span className="font-medium">{event.organizer}</span>
                </p>
              </div>

              <div className="flex items-center gap-3">
                <Euro className="w-5 h-5 text-gray-400" />
                <p className="text-gray-700">
                  Amount paid: <span className="font-medium">€{event.price.toFixed(2)}</span>
                </p>
              </div>
            </div>

            {/* Event Description */}
            {event.introduction && (
              <div className="mb-8">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  About this event
                </h3>
                <p className="text-gray-700 leading-relaxed">
                  {event.introduction}
                </p>
              </div>
            )}

            {/* Next Steps */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-6">
              <h3 className="text-lg font-semibold text-blue-900 mb-2">
                What&apos;s next?
              </h3>
              <ul className="text-blue-800 space-y-1 text-sm">
                <li>• You&apos;ll receive a confirmation email shortly</li>
                <li>• Add this event to your calendar</li>
                <li>• Join us at the specified location and time</li>
                <li>• Bring a valid ID if required</li>
              </ul>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-3">
              <Button asChild className="flex-1">
                <Link href="/events">
                  Browse More Events
                </Link>
              </Button>
              <Button asChild variant="outline" className="flex-1">
                <Link href={`/events/${eventId}`}>
                  View Event Details
                </Link>
              </Button>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-8 text-sm text-gray-500">
          <p>Questions? Contact us at support@thebond.lu</p>
          <p className="mt-1">Transaction ID: {session.id}</p>
        </div>
      </div>
    </div>
  );
}

export default async function ConfirmationPage({
  params,
  searchParams,
}: ConfirmationPageProps) {
  const { id: eventId } = await params;
  const { session_id: sessionId } = await searchParams;

  if (!sessionId) {
    redirect(`/events/${eventId}`);
  }

  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-gray-50 flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-cerise-500 mx-auto mb-4"></div>
            <p className="text-gray-600">Confirming your registration...</p>
          </div>
        </div>
      }
    >
      <ConfirmationContent eventId={eventId} sessionId={sessionId} />
    </Suspense>
  );
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id: eventId } = await params;
  
  try {
    const { firebaseServerApp } = await getAuthenticatedAppForUser();
    const db = getFirestore(firebaseServerApp);
    const event = await getEventById(db, eventId);
    
    return {
      title: event ? `Registration Confirmed - ${event.title}` : "Registration Confirmed",
      description: event ? `You&apos;re registered for ${event.title}!` : "Your event registration is confirmed.",
    };
  } catch {
    return {
      title: "Registration Confirmed",
      description: "Your event registration is confirmed.",
    };
  }
}
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { User } from "firebase/auth";
import {
  registerForFreeEvent,
  createCheckoutSession,
} from "@/app/events/actions";
import { Spinner } from "@/components/ui/Spinner";
import { toast } from "sonner";

interface RSVPButtonProps {
  eventId: string;
  isFullyBooked: boolean;
  isRSVPed: boolean;
  currentUser: User | null;
  eventPrice: number;
  eventTitle: string;
}

const DisabledButton = ({ children }: { children: React.ReactNode }) => (
  <Button
    disabled
    className="w-full bg-cerise-500 text-white font-flex rounded-lg"
  >
    {children}
  </Button>
);

export default function RSVPButton({
  eventId,
  isFullyBooked,
  isRSVPed,
  currentUser,
  eventPrice,
}: Omit<RSVPButtonProps, "eventTitle">) {
  const [isRSVPing, setIsRSVPing] = useState(false);
  const router = useRouter();

  const handleRSVP = async () => {
    if (!currentUser) {
      const currentPath = window.location.pathname;
      router.push(`/login?returnTo=${encodeURIComponent(currentPath)}`);
      return;
    }

    setIsRSVPing(true);
    try {
      if (eventPrice === 0) {
        // Handle free events
        const result = await registerForFreeEvent(eventId);
        if (!result.success) {
          throw new Error(result.error);
        }
        toast.success("Successfully registered for the event!");
      } else {
        // Handle paid events - create checkout session and redirect
        const result = await createCheckoutSession(eventId);
        if (!result.success) {
          throw new Error(result.error);
        }

        // Redirect to checkout page with session info
        router.push(
          `/events/${eventId}/checkout?session_id=${
            result.sessionId
          }&client_secret=${encodeURIComponent(result.clientSecret)}`
        );
      }
    } catch (error) {
      console.error("Error processing RSVP:", error);
      toast.error(
        error instanceof Error
          ? error.message
          : "Failed to process registration"
      );
    } finally {
      setIsRSVPing(false);
    }
  };

  if (isRSVPed) {
    return <DisabledButton>Registered</DisabledButton>;
  }

  if (isFullyBooked) {
    return <DisabledButton>Fully Booked</DisabledButton>;
  }

  return (
    <Button
      onClick={handleRSVP}
      disabled={isRSVPing}
      className="w-full bg-cerise-500 hover:bg-cerise-800 text-white font-flex rounded-lg transition-colors duration-200"
    >
      {isRSVPing ? (
        <div className="flex items-center gap-2">
          <Spinner className="w-4 h-4" />
          <span>Processing...</span>
        </div>
      ) : eventPrice === 0 ? (
        "RSVP Now"
      ) : (
        `Register - €${eventPrice.toFixed(2)}`
      )}
    </Button>
  );
}

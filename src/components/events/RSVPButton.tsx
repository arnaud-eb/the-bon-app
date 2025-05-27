"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { User } from "firebase/auth";
import { registerForEvent } from "@/app/events/actions";
import { Spinner } from "@/components/ui/Spinner";
import { toast } from "sonner";

interface RSVPButtonProps {
  eventId: string;
  isFullyBooked: boolean;
  isRSVPed: boolean;
  currentUser: User | null;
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
}: RSVPButtonProps) {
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
      const result = await registerForEvent(eventId);
      if (!result.success) {
        throw new Error(result.error);
      }
      toast.success("Successfully registered for the event!");
    } catch (error) {
      console.error("Error registering for event:", error);
      toast.error(
        error instanceof Error ? error.message : "Failed to register for event"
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
      ) : (
        "RSVP Now"
      )}
    </Button>
  );
}

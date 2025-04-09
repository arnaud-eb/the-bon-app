import { cn } from "@/lib/utils";
import React, { ReactNode } from "react";

interface EventSpotsLeftItemProps {
  children: ReactNode;
  isFullyBooked: boolean;
  spotsLeft: number;
  color: string;
}

export default function EventSpotsLeftItem({
  children,
  isFullyBooked,
  spotsLeft,
  color,
}: EventSpotsLeftItemProps) {
  return (
    <>
      {children}
      <div>
        {isFullyBooked ? (
          <span className="font-medium">Fully booked</span>
        ) : (
          <span>
            <span className={cn("font-medium", color)}>{spotsLeft}</span>{" "}
            {spotsLeft === 1 ? "spot" : "spots"} left
          </span>
        )}
      </div>
    </>
  );
}

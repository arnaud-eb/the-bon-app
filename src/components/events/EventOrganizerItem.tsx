import { cn } from "@/lib/utils";
import React, { ReactNode } from "react";

interface EventOrganizerItemProps {
  children: ReactNode;
  organizer: string;
  color: string;
}

export default function EventOrganizerItem({
  children,
  organizer,
  color,
}: EventOrganizerItemProps) {
  return (
    <>
      {children}
      <span>
        Led by <span className={cn("font-medium", color)}>{organizer}</span>
      </span>
    </>
  );
}

import { cn } from "@/lib/utils";
import React from "react";

interface PriceBadgeProps {
  price: number | undefined;
  className: string;
}

export default function PriceBadge({ price, className }: PriceBadgeProps) {
  const displayText = price && price > 0 ? `€${price.toFixed(2)}` : "Free";

  return (
    <div className={cn("text-sm font-medium rounded-full", className)}>
      {displayText}
    </div>
  );
}

import React, { ReactNode } from "react";

interface EventDetailItemProps {
  children: ReactNode;
  item: string;
}

export default function EventDetailItem({
  children,
  item,
}: EventDetailItemProps) {
  return (
    <>
      {children}
      <span>{item}</span>
    </>
  );
}

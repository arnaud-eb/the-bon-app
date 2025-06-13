"use client";

import { Event } from "@/lib/firebase/firestore";
import { formatTime } from "@/lib/utils";
import { useRouter } from "next/navigation";

export const EventRow = ({
  id,
  title,
  startTime,
  endTime,
  location,
  attendees,
  maxAttendees,
}: Event) => {
  const router = useRouter();

  const date = startTime.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  const time = `${formatTime(startTime)} - ${formatTime(endTime)}`;

  return (
    <tr
      onClick={() => router.push(`/admin/events/${id}`)}
      className="cursor-pointer hover:bg-gray-50 transition-colors"
    >
      <td className="px-6 py-4 whitespace-nowrap">
        <div className="text-sm font-medium text-bluepurple">{title}</div>
      </td>
      <td className="px-6 py-4 whitespace-nowrap hidden sm:table-cell">
        <div className="text-sm text-bluepurple/70">{date}</div>
        <div className="text-xs text-bluepurple/70">{time}</div>
      </td>
      <td className="px-6 py-4 whitespace-nowrap hidden md:table-cell">
        <div className="text-sm text-bluepurple/70">{location}</div>
      </td>
      <td className="px-6 py-4 whitespace-nowrap hidden sm:table-cell">
        <div className="text-sm text-bluepurple/70">
          {attendees}/{maxAttendees}
        </div>
      </td>
    </tr>
  );
};

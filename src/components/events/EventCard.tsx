import Image from "next/image";
import { Button } from "../ui/Button";
import CalendarDays from "../ui/icons/CalendarDays";
import Clock from "../ui/icons/Clock";
import User from "../ui/icons/User";
import MapPin from "../ui/icons/MapPin";
import Users from "../ui/icons/Users";
import { formatTime } from "@/lib/utils";
import Link from "next/link";
import { Event } from "@/lib/firebase/firestore";
import EventDetailItem from "./EventDetailItem";
import EventSpotsLeft from "./EventSpotsLeftItem";
import EventOrganizerItem from "./EventOrganizerItem";
import PriceBadge from "./PriceBadge";

export default function EventCard({
  id,
  title,
  organizer,
  startTime,
  endTime,
  location,
  introduction,
  imageUrl,
  attendees,
  maxAttendees,
  price,
}: Event) {
  const spotsLeft = maxAttendees - attendees;
  const isFullyBooked = spotsLeft <= 0; //TODO: handle isFullyBooked

  const date = startTime.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  const time = `${formatTime(startTime)} - ${formatTime(endTime)}`;

  return (
    <div className="overflow-hidden h-full flex flex-col rounded-lg shadow-sm border-cerise-500 border-2">
      <div className="relative h-48 w-full">
        <Image
          src={imageUrl}
          alt={title}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
      </div>
      <div className="p-6 pb-2">
        <h3 className="font-display italic text-violetblue text-xl font-extrabold line-clamp-2">
          {title}
        </h3>
        <div className="flex items-center mt-1">
          <PriceBadge
            price={price}
            className="px-2 py-0.5 bg-apricot text-cerise-600"
          />
        </div>
        <div className="font-light text-violetblue/90 mt-2">
          <div className="flex items-center gap-2">
            <EventOrganizerItem organizer={organizer} color="text-violetblue">
              <User className="h-4 w-4 text-cerise-500" />
            </EventOrganizerItem>
          </div>
          <div className="flex items-center gap-2 mt-2">
            <EventDetailItem item={date}>
              <CalendarDays className="h-4 w-4 text-cerise-500" />
            </EventDetailItem>
          </div>
          <div className="flex items-center gap-2 mt-1">
            <EventDetailItem item={time}>
              <Clock className="h-4 w-4 text-cerise-500" />
            </EventDetailItem>
          </div>
          <div className="flex items-center gap-2 mt-1">
            <EventDetailItem item={location}>
              <MapPin className="h-4 w-4 text-cerise-500" />
            </EventDetailItem>
          </div>
        </div>
      </div>
      <div className="p-6 pt-0 pb-2 flex-grow">
        <p className="text-violetblue/90 font-light line-clamp-3">
          {introduction}
        </p>
      </div>
      <div className="p-6 pt-0 flex flex-col items-start gap-2">
        <div className="flex items-center gap-2 w-full text-violetblue/90 font-light">
          <EventSpotsLeft
            isFullyBooked={isFullyBooked}
            spotsLeft={spotsLeft}
            color="text-violetblue"
          >
            <Users className="h-4 w-4 text-cerise-500" />
          </EventSpotsLeft>
        </div>
        <Link href={`events/${id}`} className="w-full">
          <Button
            // className={`w-full mt-2 font-flex bg-cerise-500 ${
            //   isFullyBooked
            //     ? "cursor-not-allowed"
            //     : "bg-cerise-500 hover:bg-cerise-800"
            // } text-white rounded-lg transition-colors duration-200`}
            className={`w-full mt-2 font-flex bg-cerise-500 hover:bg-cerise-800 text-white rounded-lg transition-colors duration-200`}
            // disabled={isFullyBooked}
          >
            {/* {isFullyBooked ? "Join Waitlist" : "View Details"} */}
            View Details
          </Button>
        </Link>
      </div>
    </div>
  );
}

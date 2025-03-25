import Image from "next/image";
import { Button } from "../ui/Button";
import CalendarDays from "../ui/icons/CalendarDays";
import Clock from "../ui/icons/Clock";
import User from "../ui/icons/User";
import MapPin from "../ui/icons/MapPin";
import Users from "../ui/icons/Users";

export interface EventProps {
  id: string;
  title: string;
  organizer: string;
  date: string;
  time: string;
  location: string;
  description: string;
  imageUrl: string;
  attendees: number;
  maxAttendees: number;
  price: number;
}

export default function EventCard({
  title,
  organizer,
  date,
  time,
  location,
  description,
  imageUrl,
  attendees,
  maxAttendees,
  price,
}: EventProps) {
  const spotsLeft = maxAttendees - attendees;
  const isFullyBooked = spotsLeft <= 0;

  return (
    <div className="overflow-hidden h-full flex flex-col rounded-lg shadow-sm border-cerise-500 border-2">
      <div className="relative h-48 w-full">
        <Image
          src={imageUrl || "/placeholder.svg?height=400&width=600"}
          alt={title}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
      </div>
      <div className="p-6 pb-2">
        <h3 className="font-flex text-violetblue text-xl font-semibold line-clamp-2 italic">
          {title}
        </h3>
        <div className="flex items-center mt-1">
          <span className="text-sm font-medium px-2 py-0.5 rounded-full bg-apricot text-cerise-600">
            {price && price > 0 ? `€${price.toFixed(2)}` : "Free"}
          </span>
        </div>
        <div className="font-light text-violetblue/90 mt-2">
          <div className="flex items-center gap-2">
            <User className="h-4 w-4 text-cerise-500" />
            <span>
              Led by{" "}
              <span className="font-medium text-violetblue">{organizer}</span>
            </span>
          </div>
          <div className="flex items-center gap-2 mt-2">
            <CalendarDays className="h-4 w-4 text-cerise-500" />
            <span>{date}</span>
          </div>
          <div className="flex items-center gap-2 mt-1">
            <Clock className="h-4 w-4 text-cerise-500" />
            <span>{time}</span>
          </div>
          <div className="flex items-center gap-2 mt-1">
            <MapPin className="h-4 w-4 text-cerise-500" />
            <span>{location}</span>
          </div>
        </div>
      </div>
      <div className="p-6 pt-0 pb-2 flex-grow">
        <p className="text-violetblue/90 font-light line-clamp-3">
          {description}
        </p>
      </div>
      <div className="p-6 pt-0 flex flex-col items-start gap-2">
        <div className="flex items-center gap-2 w-full">
          <Users className="h-4 w-4 text-cerise-500" />
          <div className="text-sm text-violetblue/90 font-light">
            {isFullyBooked ? (
              <span className="text-red-500 font-medium">Fully booked</span>
            ) : (
              <span>
                <span className="font-medium">{spotsLeft}</span> spots left
              </span>
            )}
          </div>
        </div>
        <Button
          className={`w-full mt-2 font-flex ${
            isFullyBooked
              ? "bg-gray-400 hover:bg-gray-500 cursor-not-allowed"
              : "bg-cerise-500 hover:bg-cerise-800"
          } text-white rounded-lg transition-colors duration-200 cursor-pointer`}
          disabled={isFullyBooked}
        >
          {isFullyBooked ? "Join Waitlist" : "RSVP Now"}
        </Button>
      </div>
    </div>
  );
}

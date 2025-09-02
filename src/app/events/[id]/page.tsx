import { getFirestore } from "firebase/firestore";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { User } from "firebase/auth";
import EventDetailItem from "@/components/events/EventDetailItem";
import EventOrganizerItem from "@/components/events/EventOrganizerItem";
import EventSpotsLeft from "@/components/events/EventSpotsLeftItem";
import PriceBadge from "@/components/events/PriceBadge";
import RSVPButton from "@/components/events/RSVPButton";
import ArrowIcon from "@/components/ui/icons/ArrowIcon";
import CalendarDaysIcon from "@/components/ui/icons/CalendarDays";
import CheckCircleIcon from "@/components/ui/icons/CheckCircle";
import ClockIcon from "@/components/ui/icons/Clock";
import MapPinIcon from "@/components/ui/icons/MapPin";
import UserIcon from "@/components/ui/icons/User";
import UsersIcon from "@/components/ui/icons/Users";
import {
  getEventById,
  isUserRegisteredForEvent,
} from "@/lib/firebase/firestore";
import { getAuthenticatedAppForUser } from "@/lib/firebase/serverApp";
import { formatTime } from "@/lib/utils";

// TODO:
// reuse components
// add image loading strategy
// add loading.ts
// data caching

export default async function EventDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const { firebaseServerApp, currentUser } = await getAuthenticatedAppForUser();
  const db = getFirestore(firebaseServerApp);
  const event = await getEventById(db, id);
  const user = currentUser ? (currentUser.toJSON() as User) : null;
  const isRSVPed = user?.uid
    ? await isUserRegisteredForEvent(db, id, user.uid)
    : false;

  if (!event) {
    notFound();
  }

  const {
    startTime,
    endTime,
    maxAttendees,
    attendees,
    imageUrl,
    title,
    price,
    introduction,
    expectations,
    closing,
    organizer,
    location,
  } = event;

  const date = startTime.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  const time = `${formatTime(startTime)} - ${formatTime(endTime)}`;
  const spotsLeft = maxAttendees - attendees;
  const isFullyBooked = spotsLeft <= 0;

  return (
    <div className="min-h-screen bg-white py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <Link
          href="/events"
          className="inline-flex items-center text-violetblue hover:text-cerise-500 mb-6"
        >
          <ArrowIcon className="h-4 w-4 mr-2 transform rotate-180" />
          Back to Events
        </Link>

        <div className="relative w-full h-[300px] md:h-[400px] rounded-xl overflow-hidden mb-8">
          <Image
            src={imageUrl}
            alt={title}
            fill
            sizes="100vw"
            className="object-cover"
          />
        </div>

        <div className="flex flex-col md:flex-row gap-8">
          <div className="flex-grow">
            <h1 className="font-display italic text-violetblue text-3xl md:text-4xl font-extrabold mb-4">
              {title}
            </h1>

            <PriceBadge
              price={price}
              className="inline-block mb-4 px-3 py-1 bg-cerise-500/10 text-cerise-600"
            />

            <div className="prose max-w-none">
              <div className="mb-8">
                {introduction
                  .split("\\n")
                  .filter((paragraph) => paragraph.trim())
                  .map((paragraph, index) => (
                    <p
                      key={`${index}-${paragraph.charAt(0).toLowerCase()}`}
                      className="text-violetblue/90 font-light mb-4"
                    >
                      {paragraph}
                    </p>
                  ))}
              </div>

              <div className="mb-8">
                <h2 className="font-display italic text-violetblue text-xl font-semibold mb-4">
                  What to Expect:
                </h2>
                <ul className="space-y-3 ps-4">
                  {expectations.map((expectation, index) => (
                    <li
                      key={`${index}-${expectation.charAt(0).toLowerCase()}`}
                      className="flex items-start"
                    >
                      <CheckCircleIcon className="h-5 w-5 text-cerise-500 mt-0.5 shrink-0" />
                      <span className="ml-3 text-violetblue/90 font-light">
                        {expectation}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mb-8">
                <p className="text-violetblue/90 font-light">{closing}</p>
              </div>
            </div>
          </div>

          <div className="w-full md:w-[300px] shrink-0">
            <div className="bg-apricot rounded-xl p-6 sticky top-6">
              <h2 className="font-display italic text-bluepurple text-xl font-extrabold mb-4">
                Event Details
              </h2>

              <div className="space-y-4 mb-6 text-bluepurple/90 font-light">
                <div className="flex items-start gap-3">
                  <EventOrganizerItem
                    organizer={organizer}
                    color="text-bluepurple"
                  >
                    <UserIcon className="h-5 w-5 text-cerise-500 mt-0.5" />
                  </EventOrganizerItem>
                </div>

                <div className="flex items-start gap-3">
                  <EventDetailItem item={date}>
                    <CalendarDaysIcon className="h-5 w-5 text-cerise-500 mt-0.5" />
                  </EventDetailItem>
                </div>

                <div className="flex items-start gap-3">
                  <EventDetailItem item={time}>
                    <ClockIcon className="h-5 w-5 text-cerise-500 mt-0.5" />
                  </EventDetailItem>
                </div>

                <div className="flex items-start gap-3">
                  <EventDetailItem item={location}>
                    <MapPinIcon className="h-5 w-5 text-cerise-500 mt-0.5" />
                  </EventDetailItem>
                </div>

                <div className="flex items-start gap-3">
                  <EventSpotsLeft
                    isFullyBooked={isFullyBooked}
                    spotsLeft={spotsLeft}
                    color="text-bluepurple"
                  >
                    <UsersIcon className="h-5 w-5 text-cerise-500 mt-0.5" />
                  </EventSpotsLeft>
                </div>
              </div>

              <RSVPButton
                eventId={event.id}
                isFullyBooked={isFullyBooked}
                isRSVPed={isRSVPed}
                currentUser={user}
                eventPrice={event.price}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

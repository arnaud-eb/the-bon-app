import {
  getAttendeesForEvent,
  getEventById,
  ParticipantDetails,
} from "@/lib/firebase/firestore";
import {
  ArrowLeft,
  Calendar,
  Clock,
  MapPin,
  DollarSign,
  User,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { getAuthenticatedAppForUser } from "@/lib/firebase/serverApp";
import { getFirestore } from "firebase/firestore";
import { notFound } from "next/navigation";
import { formatTime } from "@/lib/utils";

export default async function EventDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const { firebaseServerApp } = await getAuthenticatedAppForUser();
  const db = getFirestore(firebaseServerApp);
  const event = await getEventById(db, id);
  const participants = await getAttendeesForEvent(db, id);

  if (!event) {
    notFound();
  }

  const {
    startTime,
    endTime,
    imageUrl,
    title,
    price,
    introduction,
    expectations,
    closing,
    organizer,
    location,
    attendees,
    maxAttendees,
  } = event;

  const date = startTime.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  const time = `${formatTime(startTime)} - ${formatTime(endTime)}`;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <Link
          href="/admin"
          className="inline-flex items-center text-bluepurple hover:text-cerise-500"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Dashboard
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-lg shadow overflow-hidden">
            <div className="relative w-full h-[200px]">
              <Image src={imageUrl} alt={title} fill className="object-cover" />
            </div>
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h1 className="text-2xl font-bold text-bluepurple">{title}</h1>
              </div>

              <div className="space-y-4 mb-6">
                <div className="flex items-start gap-3">
                  <Calendar className="h-5 w-5 text-cerise-500 mt-0.5" />
                  <div>
                    <p className="font-medium text-bluepurple">Date</p>
                    <p className="text-bluepurple/90">{date}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="h-5 w-5 text-cerise-500 mt-0.5" />
                  <div>
                    <p className="font-medium text-bluepurple">Time</p>
                    <p className="text-bluepurple/90">{time}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-cerise-500 mt-0.5" />
                  <div>
                    <p className="font-medium text-bluepurple">Location</p>
                    <p className="text-bluepurple/90">{location}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <DollarSign className="h-5 w-5 text-cerise-500 mt-0.5" />
                  <div>
                    <p className="font-medium text-bluepurple">Price</p>
                    <p className="text-bluepurple/90">
                      {price > 0 ? `€${price.toFixed(2)}` : "Free"}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <User className="h-5 w-5 text-cerise-500 mt-0.5" />
                  <div>
                    <p className="font-medium text-bluepurple">Organizer</p>
                    <p className="text-bluepurple/90">{organizer}</p>
                  </div>
                </div>
              </div>

              <div className="border-t border-gray-200 pt-6">
                <h2 className="text-lg font-medium text-bluepurple mb-3">
                  Description
                </h2>
                <p className="text-bluepurple/90 mb-4">{introduction}</p>

                <h3 className="text-md font-medium text-bluepurple mb-2">
                  What to Expect
                </h3>
                <div className="mb-4">
                  {expectations
                    .filter((item: string) => item.trim())
                    .map((item: string, index: number) => {
                      const listItem = item.trim().startsWith("-")
                        ? item.trim().substring(1).trim()
                        : item.trim();
                      return (
                        <p key={index} className="text-bluepurple/90 mb-1">
                          {listItem}
                        </p>
                      );
                    })}
                </div>

                <p className="text-bluepurple/90">{closing}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-lg font-medium text-bluepurple mb-4">
              Attendance Summary
            </h2>

            <div className="space-y-4">
              <div>
                <div className="flex justify-between items-center mb-1">
                  <span className="text-sm text-bluepurple/70">
                    Participants
                  </span>
                  <span className="text-sm font-medium text-bluepurple">
                    {attendees}/{maxAttendees}
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-cerise-500 h-2 rounded-full"
                    style={{
                      width: `${(attendees / maxAttendees) * 100}%`,
                    }}
                  ></div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-lg font-medium text-bluepurple mb-4">
              Participants
            </h2>

            <div className="space-y-3">
              {participants.map((participant: ParticipantDetails) => (
                <div
                  key={participant.userId}
                  className="flex items-center justify-between"
                >
                  <div>
                    <p className="text-sm font-medium text-bluepurple">
                      {participant.firstName} {participant.familyName}
                    </p>
                    <p className="text-xs text-bluepurple/70">
                      {participant.email}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

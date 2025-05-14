import EventCard from "@/components/events/EventCard";
import { getEvents } from "@/lib/firebase/firestore";
import { getAuthenticatedAppForUser } from "@/lib/firebase/serverApp";
import { getFirestore } from "firebase/firestore";

export default async function EventsPage() {
  const { firebaseServerApp } = await getAuthenticatedAppForUser();
  const events = await getEvents(getFirestore(firebaseServerApp));

  // const handleFilterChange = () => {
  //   api call with filters
  // };

  return (
    <div className="min-h-screen bg-white py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="font-flex text-violetblue text-4xl font-bold mb-4 italic">
            Upcoming Events
          </h1>
          <p className="font-light text-violetblue/90 max-w-2xl mx-auto">
            Discover and join events organized by The Bond Crew. Connect with
            like-minded individuals, expand your network, and participate in
            engaging activities.
          </p>
        </div>

        {/* <EventsFilter onFilterChange={handleFilterChange} /> */}

        {events.length === 0 ? (
          <div className="text-center py-16">
            <h3 className="font-flex text-violetblue text-xl mb-2">
              No events found
            </h3>
            <p className="font-light text-violetblue/90">
              Try adjusting your filters or check back later for new events.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {events.map((event) => (
              <EventCard key={event.id} {...event} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

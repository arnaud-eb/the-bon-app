import {
  collection,
  getDocs,
  orderBy,
  query,
  Timestamp,
  where,
  doc,
  getDoc,
  FirestoreDataConverter,
} from "firebase/firestore";
import { db } from "./clientApp";

export interface Event {
  id: string;
  title: string;
  organizer: string;
  startTime: Date;
  endTime: Date;
  location: string;
  introduction: string;
  expectations: string[];
  closing: string;
  imageUrl: string;
  attendees: number;
  maxAttendees: number;
  price: number;
  timestamp: Date;
}

// TODO:
// Before you deploy your Web, Android, or iOS app to production, also take steps to ensure that only your app clients can access your Cloud Firestore data.
// See the App Check documentation.
// If you're using one of the server SDKs, use Identity and Access Management (IAM) to secure your data in Cloud Firestore.

const eventDataConverter: FirestoreDataConverter<Event> = {
  toFirestore: (item: Event) => {
    return { ...item }; // TODO: transform data before storing, if needed
  },
  fromFirestore: (snapshot, options) => {
    const data = snapshot.data(options);
    if (!data) {
      throw new Error("Data missing from Firestore document");
    }

    return {
      id: snapshot.id,
      title: data.title,
      organizer: data.organizer,
      startTime: data.startTime.toDate(),
      endTime: data.endTime.toDate(),
      location: data.location,
      introduction: data.introduction,
      expectations: data.expectations,
      closing: data.closing,
      imageUrl: data.imageUrl,
      attendees: data.attendees,
      maxAttendees: data.maxAttendees,
      price: data.price,
      timestamp: data.timestamp.toDate(),
    };
  },
};

export async function getEvents(): Promise<Event[]> {
  try {
    const eventsCollection = collection(db, "events").withConverter(
      eventDataConverter
    );

    const now = Timestamp.now();

    const q = query(
      eventsCollection,
      where("startTime", ">", now),
      orderBy("startTime")
    );

    const querySnapshot = await getDocs(q);

    return querySnapshot.docs.map((doc) => doc.data());
  } catch (error) {
    console.error("Error fetching events:", error);
    return [];
  }
}

export async function getEventById(id: string): Promise<Event | null> {
  try {
    const eventDocRef = doc(db, "events", id).withConverter(eventDataConverter);
    const docSnapshot = await getDoc(eventDocRef);

    if (docSnapshot.exists()) {
      return docSnapshot.data();
    } else {
      return null;
    }
  } catch (error) {
    console.error("Error fetching event:", error);
    return null;
  }
}

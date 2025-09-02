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
  DocumentData,
  QueryDocumentSnapshot,
  SnapshotOptions,
  addDoc,
  Firestore,
  serverTimestamp,
} from "firebase/firestore";
import { db } from "./clientApp";
import { FormData } from "@/components/apply/ApplicationForm";

// TODO:
// Before you deploy your Web, Android, or iOS app to production, also take steps to ensure that only your app clients can access your Cloud Firestore data.
// See the App Check documentation.
// If you're using one of the server SDKs, use Identity and Access Management (IAM) to secure your data in Cloud Firestore.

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
  createdAt: Date;
  updatedAt: Date;
}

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
      createdAt: data.createdAt.toDate(),
      updatedAt: data.updatedAt.toDate(),
    };
  },
};

export async function getEvents(db: Firestore): Promise<Event[]> {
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

export async function getEventById(
  db: Firestore,
  id: string
): Promise<Event | null> {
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

export interface EventRegistration {
  id: string;
  eventId: string;
  userId: string;
  status: "pending" | "confirmed" | "cancelled";
  registeredAt: Date;
  createdAt: Date;
  updatedAt: Date;
  // Future fields for payment:
  // paymentStatus?: 'pending' | 'paid' | 'refunded';
  // paymentId?: string;
  // amount?: number;
}

export const eventRegistrationConverter: FirestoreDataConverter<EventRegistration> =
  {
    toFirestore: (registration: EventRegistration) => {
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      const { id, ...data } = registration;
      return data;
    },
    fromFirestore: (snapshot, options) => {
      const data = snapshot.data(options);
      if (!data) {
        throw new Error("Data missing from Firestore document");
      }

      return {
        id: snapshot.id,
        eventId: data.eventId,
        userId: data.userId,
        status: data.status,
        registeredAt: data.registeredAt.toDate(),
        createdAt: data.createdAt.toDate(),
        updatedAt: data.updatedAt.toDate(),
      };
    },
  };


export interface ParticipantDetails {
  userId: string;
  firstName?: string; // Use optional property in case field is missing
  familyName?: string;
  email?: string;
  // Add any other fields you need from the application document
}

export async function getAttendeesForEvent(
  db: Firestore,
  eventId: string
): Promise<ParticipantDetails[]> {
  const attendeesUserIds: string[] = [];
  const participantsDetails: ParticipantDetails[] = [];

  const registrationsRef = collection(db, "eventRegistrations").withConverter(
    eventRegistrationConverter
  );

  try {
    // Create a query against the 'eventRegistrations' collection
    // Filter documents where the 'eventId' field matches the targetEventId
    const registrationsQuery = query(
      registrationsRef,
      where("eventId", "==", eventId)
    );

    // Execute the query
    const registrationsSnapshot = await getDocs(registrationsQuery);

    if (registrationsSnapshot.empty) {
      return []; // No registrations, so no participants
    }

    // Iterate through the results and extract the userId
    registrationsSnapshot.forEach((doc) => {
      // Check if the document exists and has the 'userId' field
      const registrationData = doc.data();
      if (registrationData && typeof registrationData.userId === "string") {
        attendeesUserIds.push(registrationData.userId);
      }
    });

    const batchSize = 10;
    const userIdBatches: string[][] = [];
    for (let i = 0; i < attendeesUserIds.length; i += batchSize) {
      userIdBatches.push(attendeesUserIds.slice(i, i + batchSize));
    }

    // Process each batch of user IDs
    for (const batch of userIdBatches) {
      if (batch.length === 0) continue; // Skip empty batches

      const applicationsCollection = collection(
        db,
        "applications"
      ).withConverter(applicationConverter);
      // Assuming the 'applications' collection documents have a 'userId' field
      // If your applications document ID *is* the userId, the query would be different.
      // Let's assume there's a 'userId' field within the application document data.
      const applicationsQuery = query(
        applicationsCollection,
        where("userId", "in", batch) // Query for documents where 'userId' is in the current batch
      );

      const applicationsSnapshot = await getDocs(applicationsQuery);

      applicationsSnapshot.forEach((doc) => {
        const appData = doc.data();
        // Assuming the application document contains firstName, familyName, and email
        if (appData) {
          participantsDetails.push({
            userId: doc.id, // Or appData.userId if document ID is not the userId
            firstName: appData.firstName as string | undefined,
            familyName: appData.familyName as string | undefined,
            email: appData.email as string | undefined,
            // Include other relevant fields
          });
        }
      });
    }

    return participantsDetails;
  } catch (error) {
    console.error("Error fetching event registrations:", error);
    // Depending on your needs, you might throw the error or return an empty array
    throw error;
  }
}

type BaseApplication = Omit<FormData, "dateOfBirth"> & {
  dateOfBirth: Date;
};

export type ApplicationStatus = "pending" | "approved" | "rejected";

export interface Application extends BaseApplication {
  id?: string;
  status: ApplicationStatus;
  createdAt: Date;
  updatedAt: Date;
  userId?: string;
}

const applicationConverter: FirestoreDataConverter<Application> = {
  // Convert Firestore data to Application type
  fromFirestore(
    snapshot: QueryDocumentSnapshot<DocumentData>,
    options: SnapshotOptions
  ): Application {
    const data = snapshot.data(options);
    if (!data) {
      throw new Error("Data missing from Firestore document");
    }

    return {
      id: snapshot.id,
      firstName: data.firstName,
      familyName: data.familyName,
      dateOfBirth: data.dateOfBirth.toDate(),
      email: data.email,
      location: data.location,
      educationDegree: data.educationDegree,
      jobStatus: data.jobStatus,
      industry: data.industry,
      areasOfInterest: data.areasOfInterest,
      lookingFor: data.lookingFor,
      idealSocialExperience: data.idealSocialExperience,
      preferredLanguages: data.preferredLanguages,
      hobbiesOrSkills: data.hobbiesOrSkills,
      hearAboutUs: data.hearAboutUs,
      preferredDays: data.preferredDays,
      privacyPolicyConsent: data.privacyPolicyConsent,
      marketingConsent: data.marketingConsent,
      status: data.status,
      createdAt: data.createdAt.toDate(),
      updatedAt: data.updatedAt.toDate(),
      userId: data.userId,
    };
  },

  // Convert Application type to Firestore data
  toFirestore(application: Application): DocumentData {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { id, ...data } = application; // Remove id as it's stored in the document reference
    return {
      ...data,
      // Convert JavaScript Dates to Firestore Timestamps
      dateOfBirth: Timestamp.fromDate(application.dateOfBirth),
      createdAt: application.createdAt,
      updatedAt: application.updatedAt,
    };
  },
};

const applicationsCollection = collection(db, "applications").withConverter(
  applicationConverter
);

export async function submitApplication(db: Firestore, application: FormData) {
  // TODO: handle the case where email is already in use - error handling
  const applicationsCollection = collection(db, "applications").withConverter(
    applicationConverter
  );
  const docRef = await addDoc(applicationsCollection, {
    ...application,
    dateOfBirth: new Date(application.dateOfBirth),
    status: "pending" as const,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
  return docRef.id;
}

export async function getApplications(db: Firestore): Promise<Application[]> {
  try {
    const applicationsCollection = collection(db, "applications").withConverter(
      applicationConverter
    );

    const q = query(applicationsCollection, orderBy("createdAt", "asc"));

    const snapshot = await getDocs(q);
    return snapshot.docs.map((doc) => doc.data());
  } catch (error) {
    console.error("Error fetching applications:", error);
    return [];
  }
}

export async function getApplicationById(
  db: Firestore,
  id: string
): Promise<Application | null> {
  try {
    const applicationDocRef = doc(db, "applications", id).withConverter(
      applicationConverter
    );
    const docSnapshot = await getDoc(applicationDocRef);

    if (docSnapshot.exists()) {
      return docSnapshot.data();
    } else {
      return null;
    }
  } catch (error) {
    console.error("Error fetching application:", error);
    return null;
  }
}

export const getUserApplication = async (userId: string) => {
  const q = query(applicationsCollection, where("userId", "==", userId));
  const snapshot = await getDocs(q);
  return snapshot.docs[0]?.data() as Application;
};

export async function isUserRegisteredForEvent(
  db: Firestore,
  eventId: string,
  userId: string | null
): Promise<boolean> {
  if (!userId) return false;

  try {
    const registrationsQuery = query(
      collection(db, "eventRegistrations"),
      where("eventId", "==", eventId),
      where("userId", "==", userId),
      where("status", "==", "confirmed")
    );

    const querySnapshot = await getDocs(registrationsQuery);
    return !querySnapshot.empty;
  } catch (error) {
    console.error("Error checking user registration:", error);
    return false;
  }
}

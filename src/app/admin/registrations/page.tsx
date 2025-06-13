import RegistrationsList from "@/components/admin/eventRegistrations/RegistrationsList";
import { getApplications } from "@/lib/firebase/firestore";
import { getAuthenticatedAppForUser } from "@/lib/firebase/serverApp";
import { getFirestore } from "firebase/firestore";

export default async function RegistrationsPage() {
  const { firebaseServerApp } = await getAuthenticatedAppForUser();
  const registrations = await getApplications(getFirestore(firebaseServerApp));
  return <RegistrationsList registrations={registrations} />;
}

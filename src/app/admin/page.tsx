import RegistrationsList from "@/components/registrations/RegistrationsList";
import { getApplications } from "@/lib/firebase/firestore";
import { getAuthenticatedAppForUser } from "@/lib/firebase/serverApp";
import { getFirestore } from "firebase/firestore";

export default async function AdminPage() {
  const { firebaseServerApp } = await getAuthenticatedAppForUser();
  const registrations = await getApplications(getFirestore(firebaseServerApp));
  console.log("registrations", registrations);
  return <RegistrationsList registrations={registrations} />;
}

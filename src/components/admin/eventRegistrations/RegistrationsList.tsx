import { Application } from "@/lib/firebase/firestore";
import RegistrationsStats from "./RegistrationsStats";
import RegistrationsTable from "./RegistrationsTable";

interface RegistrationsListProps {
  registrations: Application[];
}

export type RegistrationsCounts = {
  pending: number;
  approved: number;
  rejected: number;
};

export default function RegistrationsList({
  registrations,
}: RegistrationsListProps) {
  const registrationsCounts: RegistrationsCounts = {
    pending: registrations.filter((app) => app.status === "pending").length,
    approved: registrations.filter((app) => app.status === "approved").length,
    rejected: registrations.filter((app) => app.status === "rejected").length,
  };

  return (
    <div className="space-y-6">
      <RegistrationsStats counts={registrationsCounts} />
      <RegistrationsTable
        registrations={registrations}
        counts={registrationsCounts}
      />
    </div>
  );
}

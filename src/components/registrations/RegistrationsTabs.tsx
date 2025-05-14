import { ApplicationStatus } from "@/lib/firebase/firestore";
import { RegistrationsCounts } from "./RegistrationsList";
import RegistrationsTabButton from "./RegistrationsTabButton";

interface RegistrationsProps {
  activeTab: ApplicationStatus;
  setActiveTab: (tab: ApplicationStatus) => void;
  counts: RegistrationsCounts;
}

export default function RegistrationsTabs({
  activeTab,
  setActiveTab,
  counts,
}: RegistrationsProps) {
  return (
    <div className="border-b border-gray-200">
      <nav className="flex -mb-px">
        {Object.entries(counts).map(([status, count]) => (
          <RegistrationsTabButton
            key={status}
            status={status as ApplicationStatus}
            count={count}
            activeTab={activeTab}
            onClick={() => setActiveTab(status as ApplicationStatus)}
          />
        ))}
      </nav>
    </div>
  );
}

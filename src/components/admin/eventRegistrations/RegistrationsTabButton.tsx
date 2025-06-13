import { ApplicationStatus } from "@/lib/firebase/firestore";

interface RegistrationsTabButtonProps {
  status: ApplicationStatus;
  count: number;
  activeTab: ApplicationStatus;
  onClick: () => void;
}

export default function RegistrationsTabButton({
  status,
  count,
  activeTab,
  onClick,
}: RegistrationsTabButtonProps) {
  const isActive = activeTab === status;

  return (
    <button
      onClick={onClick}
      className={`py-4 px-6 text-sm font-medium cursor-pointer capitalize ${
        isActive
          ? "border-b-2 border-cerise-500 text-cerise-600"
          : "text-gray-500 hover:text-gray-700 hover:border-gray-300"
      }`}
    >
      {status} ({count})
    </button>
  );
}

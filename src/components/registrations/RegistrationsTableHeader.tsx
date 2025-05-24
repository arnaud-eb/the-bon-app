import { TABLE_HEADERS } from "./RegistrationsTable";
import { cn } from "@/lib/utils";

interface RegistrationsTableHeaderProps {
  id: (typeof TABLE_HEADERS)[number]["id"];
  label: (typeof TABLE_HEADERS)[number]["label"];
}

export default function RegistrationsTableHeader({
  id,
  label,
}: RegistrationsTableHeaderProps) {
  const getResponsiveClasses = () => {
    switch (id) {
      case "email":
      case "submitted":
      case "location":
        return "hidden md:table-cell";
      default:
        return "";
    }
  };

  return (
    <th
      scope="col"
      className={cn(
        "px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider",
        getResponsiveClasses()
      )}
    >
      {label}
    </th>
  );
}

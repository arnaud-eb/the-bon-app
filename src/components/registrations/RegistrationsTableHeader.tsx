import { TABLE_HEADERS } from "./RegistrationsTable";

interface RegistrationsTableHeaderProps {
  label: (typeof TABLE_HEADERS)[number]["label"];
}

export default function RegistrationsTableHeader({
  label,
}: RegistrationsTableHeaderProps) {
  return (
    <th
      scope="col"
      className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
    >
      {label}
    </th>
  );
}

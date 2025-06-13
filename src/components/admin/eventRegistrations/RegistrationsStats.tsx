import { CheckCircle, FileText, XCircle } from "lucide-react";
import StatsCard from "./RegistrationsStatsCard";
import { RegistrationsCounts } from "./RegistrationsList";

interface RegistrationsStatsProps {
  counts: RegistrationsCounts;
}

export const STATS = [
  {
    key: "pending",
    icon: FileText,
    title: "Pending Applications",
    iconBgColor: "bg-cerise-100",
    iconColor: "text-cerise-600",
  },
  {
    key: "approved",
    icon: CheckCircle,
    title: "Approved Applications",
    iconBgColor: "bg-green-100",
    iconColor: "text-green-600",
  },
  {
    key: "rejected",
    icon: XCircle,
    title: "Rejected Applications",
    iconBgColor: "bg-red-100",
    iconColor: "text-red-600",
  },
] as const;

export default function RegistrationsStats({
  counts,
}: RegistrationsStatsProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {STATS.map(({ key, icon, title, iconBgColor, iconColor }) => (
        <StatsCard
          key={key}
          icon={icon}
          title={title}
          count={counts[key]}
          iconBgColor={iconBgColor}
          iconColor={iconColor}
        />
      ))}
    </div>
  );
}

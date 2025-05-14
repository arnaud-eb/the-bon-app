import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { STATS } from "./RegistrationsStats";

type StatsCardProps = {
  icon: LucideIcon;
  title: (typeof STATS)[number]["title"];
  count: number;
  iconBgColor: (typeof STATS)[number]["iconBgColor"];
  iconColor: (typeof STATS)[number]["iconColor"];
};

export default function StatsCard({
  icon: Icon,
  title,
  count,
  iconBgColor,
  iconColor,
}: StatsCardProps) {
  return (
    <div className="bg-white rounded-lg shadow p-6">
      <div className="flex items-center">
        <div className={cn("p-3 rounded-full", iconBgColor, iconColor)}>
          <Icon className="h-6 w-6" />
        </div>
        <div className="ml-4">
          <h2 className="text-sm font-medium text-gray-500">{title}</h2>
          <p className="text-2xl font-semibold text-bluepurple">{count}</p>
        </div>
      </div>
    </div>
  );
}

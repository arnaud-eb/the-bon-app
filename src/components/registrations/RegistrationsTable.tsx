"use client";

import { useState, useMemo } from "react";
import RegistrationsTabs from "./RegistrationsTabs";
import { RegistrationsCounts } from "./RegistrationsList";
import RegistrationsTableHeader from "./RegistrationsTableHeader";
import RegistrationsTableRow from "./RegistrationsTableRow";
import { Application, ApplicationStatus } from "@/lib/firebase/firestore";

interface RegistrationsTableProps {
  registrations: Application[];
  counts: RegistrationsCounts;
}

export const TABLE_HEADERS = [
  { id: "name", label: "Name" },
  { id: "email", label: "Email" },
  { id: "location", label: "Location" },
  { id: "submitted", label: "Submitted" },
  { id: "actions", label: "Actions" },
] as const;

// TODO: fetch the applications with a filter to only fetch for the active tab
// TODO: add pagination
export default function RegistrationsTable({
  registrations,
  counts,
}: RegistrationsTableProps) {
  const [activeTab, setActiveTab] = useState<ApplicationStatus>("pending");

  const filteredRegistrations = useMemo(
    () => registrations.filter((app) => app.status === activeTab),
    [registrations, activeTab]
  );

  return (
    <div className="bg-white rounded-lg shadow">
      <RegistrationsTabs
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        counts={counts}
      />

      <div className="p-4">
        {filteredRegistrations.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-bluepurple/70">
              No {activeTab} applications found
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  {TABLE_HEADERS.map(({ id, label }) => (
                    <RegistrationsTableHeader key={id} id={id} label={label} />
                  ))}
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredRegistrations.map((registration) => (
                  <RegistrationsTableRow
                    key={registration.id}
                    registration={registration}
                    activeTab={activeTab}
                  />
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

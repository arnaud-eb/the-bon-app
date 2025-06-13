"use client";

import Link from "next/link";
import { Button } from "../../ui/Button";
import { Application, ApplicationStatus } from "@/lib/firebase/firestore";
import { formatDate } from "@/lib/utils";
import { RegistrationsButtons } from "./RegistrationsButtons";
import TableRowApproveButton from "./buttons/TableRowApproveButton";
import TableRowRejectButton from "./buttons/TableRowRejectButton";

interface RegistrationsTableRowProps {
  registration: Application;
  activeTab: ApplicationStatus;
}

export default function RegistrationsTableRow({
  registration,
  activeTab,
}: RegistrationsTableRowProps) {
  const { id, firstName, familyName, email, location, createdAt } =
    registration;

  const canShowRegistrationsButtons =
    id && email && firstName && activeTab === "pending";

  return (
    <tr>
      <td className="px-6 py-4 whitespace-nowrap">
        <div className="text-sm font-medium text-bluepurple">
          {firstName} {familyName}
        </div>
      </td>
      <td className="hidden md:table-cell px-6 py-4 whitespace-nowrap">
        <div className="text-sm text-bluepurple/70">{email}</div>
      </td>
      <td className="hidden md:table-cell px-6 py-4 whitespace-nowrap">
        <div className="text-sm text-bluepurple/70">{location}</div>
      </td>
      <td className="hidden md:table-cell px-6 py-4 whitespace-nowrap">
        <div className="text-sm text-bluepurple/70">
          {formatDate(createdAt)}
        </div>
      </td>
      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
        <Link href={`/admin/registrations/${id}`}>
          <Button
            variant="outline"
            size="sm"
            className="mr-2 border-bluepurple text-bluepurple hover:bg-bluepurple/10"
          >
            View
          </Button>
        </Link>

        {canShowRegistrationsButtons && (
          <RegistrationsButtons
            applicationId={id}
            email={email}
            firstName={firstName}
            ApproveButtonComponent={TableRowApproveButton}
            RejectButtonComponent={TableRowRejectButton}
          />
        )}
      </td>
    </tr>
  );
}

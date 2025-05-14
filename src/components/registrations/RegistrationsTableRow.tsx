import Link from "next/link";
import { Button } from "../ui/Button";
import { Application, ApplicationStatus } from "@/lib/firebase/firestore";
import { formatDate } from "@/lib/utils";
import { approveApplication } from "./actions";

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
  const handleApprove = async () => {
    if (!id || !email) return;

    const result = await approveApplication(id, email, firstName);
    if (!result.success) {
      // TODO: Show error toast
      console.error(result.error);
    }
  };

  return (
    <tr>
      <td className="px-6 py-4 whitespace-nowrap">
        <div className="text-sm font-medium text-bluepurple">
          {firstName} {familyName}
        </div>
      </td>
      <td className="px-6 py-4 whitespace-nowrap">
        <div className="text-sm text-bluepurple/70">{email}</div>
      </td>
      <td className="px-6 py-4 whitespace-nowrap">
        <div className="text-sm text-bluepurple/70">{location}</div>
      </td>
      <td className="px-6 py-4 whitespace-nowrap">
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

        {activeTab === "pending" && (
          <>
            <Button
              variant="outline"
              size="sm"
              className="mr-2 border-green-500 text-green-600 hover:bg-green-50"
              onClick={handleApprove}
            >
              Approve
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="border-red-500 text-red-600 hover:bg-red-50"
              onClick={() => {
                // call the server
              }}
            >
              Reject
            </Button>
          </>
        )}
      </td>
    </tr>
  );
}

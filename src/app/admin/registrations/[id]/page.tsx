import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { getAuthenticatedAppForUser } from "@/lib/firebase/serverApp";
import { getFirestore } from "firebase/firestore";
import { Application, getApplicationById } from "@/lib/firebase/firestore";
import { Button } from "@/components/ui/Button";
import { formatDateTime, formatDate } from "@/lib/utils";
import { RegistrationsButtons } from "@/components/admin/eventRegistrations/RegistrationsButtons";
import PageApproveButton from "@/components/admin/eventRegistrations/buttons/PageApproveButton";
import PageRejectButton from "@/components/admin/eventRegistrations/buttons/PageRejectButton";
import { sortDaysOfWeek } from "@/components/admin/eventRegistrations/utils";

export default async function ApplicationDetail({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const { firebaseServerApp } = await getAuthenticatedAppForUser();
  const registration: Application | null = await getApplicationById(
    getFirestore(firebaseServerApp),
    id
  );

  // TODO: implement loading.ts component
  //   if (loading) {
  //     return (
  //       <div className="flex items-center justify-center h-64">
  //         <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-cerise-500"></div>
  //       </div>
  //     );
  //   }

  if (!registration) {
    return (
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-xl font-medium text-bluepurple mb-4">
          Application not found
        </h2>
        <Link href="/admin">
          <Button className="bg-cerise-500 hover:bg-cerise-800 text-white">
            Back to Dashboard
          </Button>
        </Link>
      </div>
    );
  }

  const {
    firstName,
    familyName,
    dateOfBirth,
    email,
    location,
    educationDegree,
    jobStatus,
    industry,
    areasOfInterest,
    lookingFor,
    idealSocialExperience,
    preferredLanguages,
    hobbiesOrSkills,
    hearAboutUs,
    preferredDays,
    status,
    createdAt,
  } = registration;

  const canShowRegistrationsButtons =
    id && email && firstName && status === "pending";

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <Link
          href="/admin"
          className="inline-flex items-center text-bluepurple hover:text-cerise-500"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Applications
        </Link>

        <div className="flex space-x-3">
          {canShowRegistrationsButtons && (
            <RegistrationsButtons
              applicationId={id}
              email={email}
              firstName={firstName}
              ApproveButtonComponent={PageApproveButton}
              RejectButtonComponent={PageRejectButton}
            />
          )}
        </div>
      </div>

      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200 bg-gray-50">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-medium text-bluepurple">
              Application from {firstName} {familyName}
            </h2>
            <span
              className={`px-3 py-1 rounded-full text-sm font-medium capitalize ${
                status === "pending"
                  ? "bg-yellow-100 text-yellow-800"
                  : status === "approved"
                  ? "bg-green-100 text-green-800"
                  : "bg-red-100 text-red-800"
              }`}
            >
              {status}
            </span>
          </div>
        </div>

        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-lg font-medium text-bluepurple mb-4">
                Personal Information
              </h3>

              <div className="space-y-3">
                <div>
                  <p className="text-sm font-medium text-gray-500">Full Name</p>
                  <p className="text-bluepurple">
                    {firstName} {familyName}
                  </p>
                </div>

                <div>
                  <p className="text-sm font-medium text-gray-500">Email</p>
                  <p className="text-bluepurple">{email}</p>
                </div>

                <div>
                  <p className="text-sm font-medium text-gray-500">
                    Date of Birth
                  </p>
                  <p className="text-bluepurple">{formatDate(dateOfBirth)}</p>
                </div>

                <div>
                  <p className="text-sm font-medium text-gray-500">Location</p>
                  <p className="text-bluepurple">{location}</p>
                </div>
              </div>

              <h3 className="text-lg font-medium text-bluepurple mt-6 mb-4">
                Professional Information
              </h3>

              <div className="space-y-3">
                <div>
                  <p className="text-sm font-medium text-gray-500">
                    Education Degree
                  </p>
                  <p className="text-bluepurple">{educationDegree}</p>
                </div>

                <div>
                  <p className="text-sm font-medium text-gray-500">
                    Job Status
                  </p>
                  <p className="text-bluepurple">{jobStatus}</p>
                </div>

                {industry && (
                  <div>
                    <p className="text-sm font-medium text-gray-500">
                      Industry
                    </p>
                    <p className="text-bluepurple">{industry}</p>
                  </div>
                )}
              </div>
            </div>

            <div>
              <h3 className="text-lg font-medium text-bluepurple mb-4">
                Preferences & Interests
              </h3>

              <div className="space-y-3">
                <div>
                  <p className="text-sm font-medium text-gray-500">
                    Areas of Interest
                  </p>
                  <p className="text-bluepurple">
                    {areasOfInterest.join(", ")}
                  </p>
                </div>

                <div>
                  <p className="text-sm font-medium text-gray-500">
                    Looking For
                  </p>
                  <p className="text-bluepurple">{lookingFor.join(", ")}</p>
                </div>

                <div>
                  <p className="text-sm font-medium text-gray-500">
                    Ideal Social Experience
                  </p>
                  <p className="text-bluepurple">{idealSocialExperience}</p>
                </div>

                {hobbiesOrSkills && (
                  <div>
                    <p className="text-sm font-medium text-gray-500">
                      Hobbies & Skills
                    </p>
                    <p className="text-bluepurple">{hobbiesOrSkills}</p>
                  </div>
                )}

                <div>
                  <p className="text-sm font-medium text-gray-500">
                    Preferred Languages
                  </p>
                  <p className="text-bluepurple">
                    {preferredLanguages.join(", ")}
                  </p>
                </div>

                <div>
                  <p className="text-sm font-medium text-gray-500">
                    Preferred Days
                  </p>
                  <p className="text-bluepurple">
                    {sortDaysOfWeek(preferredDays).join(", ")}
                  </p>
                </div>
              </div>

              <h3 className="text-lg font-medium text-bluepurple mt-6 mb-4">
                Additional Information
              </h3>

              <div className="space-y-3">
                <div>
                  <p className="text-sm font-medium text-gray-500">
                    How they heard about us
                  </p>
                  <p className="text-bluepurple">{hearAboutUs}</p>
                </div>

                <div>
                  <p className="text-sm font-medium text-gray-500">
                    Submitted At
                  </p>
                  <p className="text-bluepurple">{formatDateTime(createdAt)}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

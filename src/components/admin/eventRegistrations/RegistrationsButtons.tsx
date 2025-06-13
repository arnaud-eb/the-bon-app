"use client";

import React, { useState } from "react";
import { toast } from "sonner";
import { approveApplication, rejectApplication } from "./actions";

interface ButtonComponentProps {
  onClick: () => Promise<void>;
  disabled: boolean;
}

interface RegistrationsButtonsProps {
  applicationId: string;
  email: string;
  firstName: string;
  ApproveButtonComponent: React.ComponentType<ButtonComponentProps>;
  RejectButtonComponent: React.ComponentType<ButtonComponentProps>;
}

export function RegistrationsButtons({
  applicationId,
  email,
  firstName,
  ApproveButtonComponent,
  RejectButtonComponent,
}: RegistrationsButtonsProps) {
  const [isProcessing, setIsProcessing] = useState(false);

  const handleAction = async (action: "approve" | "reject") => {
    if (isProcessing) return;

    setIsProcessing(true);
    try {
      if (action === "approve") {
        await approveApplication(applicationId, email, firstName);
        toast.success("Application approved successfully");
      } else {
        await rejectApplication(applicationId, email, firstName);
        toast.success("Application rejected successfully");
      }
    } catch (error) {
      console.error(`Error ${action}ing application:`, error);
      toast.error(`Failed to ${action} application`);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <>
      <ApproveButtonComponent
        onClick={() => handleAction("approve")}
        disabled={isProcessing}
      />
      <RejectButtonComponent
        onClick={() => handleAction("reject")}
        disabled={isProcessing}
      />
    </>
  );
}

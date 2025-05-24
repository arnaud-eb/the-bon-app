"use client";
import React from "react";
import { Button } from "@/components/ui/Button";
import { CheckCircle } from "lucide-react";

interface ButtonProps {
  onClick: () => Promise<void>;
  disabled: boolean;
}

const PageApproveButton: React.FC<ButtonProps> = ({ onClick, disabled }) => (
  <Button
    className="bg-green-500 hover:bg-green-600 text-white"
    onClick={onClick}
    disabled={disabled}
  >
    <CheckCircle className="h-4 w-4 mr-2" />
    Approve
  </Button>
);

export default PageApproveButton;

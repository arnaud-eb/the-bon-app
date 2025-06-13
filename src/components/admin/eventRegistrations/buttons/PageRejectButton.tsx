"use client";
import React from "react";
import { Button } from "@/components/ui/Button";
import { XCircle } from "lucide-react";

interface ButtonProps {
  onClick: () => Promise<void>;
  disabled: boolean;
}

const PageRejectButton: React.FC<ButtonProps> = ({ onClick, disabled }) => (
  <Button
    className="bg-red-500 hover:bg-red-600 text-white"
    onClick={onClick}
    disabled={disabled}
  >
    <XCircle className="h-4 w-4 mr-2" />
    Reject
  </Button>
);

export default PageRejectButton;

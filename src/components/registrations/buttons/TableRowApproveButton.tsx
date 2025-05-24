"use client";
import React from "react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

interface ButtonProps {
  onClick: () => Promise<void>;
  disabled: boolean;
}

const TableRowApproveButton: React.FC<ButtonProps> = ({
  onClick,
  disabled,
}) => (
  <Button
    variant="outline"
    size="sm"
    className={cn(
      "hidden md:inline-flex mr-2 border-green-500 text-green-600 hover:bg-green-50"
    )}
    onClick={onClick}
    disabled={disabled}
  >
    Approve
  </Button>
);

export default TableRowApproveButton;

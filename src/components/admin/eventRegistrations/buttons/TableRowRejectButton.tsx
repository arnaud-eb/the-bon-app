"use client";
import React from "react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

interface ButtonProps {
  onClick: () => Promise<void>;
  disabled: boolean;
}

const TableRowRejectButton: React.FC<ButtonProps> = ({ onClick, disabled }) => (
  <Button
    variant="outline"
    size="sm"
    className={cn(
      "hidden md:inline-flex border-red-500 text-red-600 hover:bg-red-50"
    )}
    onClick={onClick}
    disabled={disabled}
  >
    Reject
  </Button>
);

export default TableRowRejectButton;

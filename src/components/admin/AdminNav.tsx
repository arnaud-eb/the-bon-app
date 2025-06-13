"use client";

import Link from "next/link";
import { useSelectedLayoutSegment } from "next/navigation";

export function AdminNav() {
  const segment = useSelectedLayoutSegment();

  return (
    <nav className="flex -mb-px">
      <Link
        href="/admin"
        className={`py-4 px-6 text-sm font-medium ${
          segment === null
            ? "border-b-2 border-cerise-500 text-cerise-600"
            : "text-gray-500 hover:text-gray-700 hover:border-gray-300"
        }`}
      >
        Events
      </Link>
      <Link
        href="/admin/registrations"
        className={`py-4 px-6 text-sm font-medium ${
          segment === "registrations"
            ? "border-b-2 border-cerise-500 text-cerise-600"
            : "text-gray-500 hover:text-gray-700 hover:border-gray-300"
        }`}
      >
        Applications
      </Link>
    </nav>
  );
}

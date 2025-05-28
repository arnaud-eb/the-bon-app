"use client";

import Link from "next/link";

interface AdminLinkProps {
  isAdmin: boolean;
}

// TODO: it's not styled correctly like other links in mobile view
export default function AdminLink({ isAdmin }: AdminLinkProps) {
  if (!isAdmin) {
    return null;
  }

  return (
    <Link
      href={"/admin"}
      className="block py-2 px-3 text-white text-xl font-display italic hover:text-cerise-500 p-0"
    >
      Admin
    </Link>
  );
}

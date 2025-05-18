"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";
import { LINKS } from "./constants";

type LinkUrl = (typeof LINKS)[number]["url"];

interface MobileNavLinkProps {
  href: LinkUrl;
  children: React.ReactNode;
  className?: string;
}

const MobileNavLink: React.FC<MobileNavLinkProps> = ({
  href,
  children,
  className = "",
}) => {
  const pathname = usePathname();
  const isActive = pathname === href;

  return (
    <Link
      href={href}
      className={`block py-3 px-4 text-lg font-display italic rounded-lg transition-colors relative overflow-hidden ${
        isActive
          ? "text-white bg-bluepurple-700 font-semibold"
          : "text-white hover:bg-bluepurple-700 hover:text-white"
      } ${className}`}
    >
      <span className="relative z-10">{children}</span>
      {isActive && (
        <span className="absolute left-0 top-0 bottom-0 w-1 bg-cerise-500"></span>
      )}
    </Link>
  );
};

export default MobileNavLink;

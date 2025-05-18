import { cn } from "@/lib/utils";
import Link from "next/link";
import { FC } from "react";
import { LINKS } from "./constants";

type LinkUrl = (typeof LINKS)[number]["url"];

interface NavbarLinkProps {
  href: LinkUrl;
  children: React.ReactNode;
  className?: string;
}

const NavbarLink: FC<NavbarLinkProps> = ({ href, children, className }) => {
  return (
    <li>
      <Link
        href={href}
        className={cn(
          "block py-2 px-3 text-white text-xl font-display italic hover:text-cerise-500 p-0",
          className
        )}
        // aria-current="page"
      >
        {children}
      </Link>
    </li>
  );
};

export default NavbarLink;

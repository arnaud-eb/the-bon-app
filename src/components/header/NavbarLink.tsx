import Link from "next/link";
import { FC } from "react";

interface NavbarLinkProps {
  href: string;
  children: React.ReactNode;
}

const NavbarLink: FC<NavbarLinkProps> = ({ href, children }) => {
  return (
    <li>
      <Link
        href={href}
        className="block py-2 px-3 text-black font-display italic md:hover:text-claret md:p-0"
        // aria-current="page"
      >
        {children}
      </Link>
    </li>
  );
};

export default NavbarLink;

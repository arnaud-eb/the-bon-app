import React, { FC } from "react";
import NavbarLink from "./NavbarLink";
import Image from "next/image";
import Link from "next/link";
import HamburgerIcon from "../ui/icons/HamburgerIcon";
import Logo from "../../../public/logo.png";
import AuthButtons from "./AuthButtons";
import { User } from "firebase/auth";

// export const LINKS = ["Home", "About Us", "Events", "Memberships", "Contact"];
export const LINKS = [{ link: "Events", url: "/events" }];

interface HeaderProps {
  initialUser: User | null;
}

const Header: FC<HeaderProps> = ({ initialUser }) => {
  return (
    <header className="text-center bg-bluepurple">
      <nav>
        <div className="max-w-(--breakpoint-xl) flex flex-wrap items-center justify-between mx-auto p-4">
          <Link href="/" className="w-48 md:w-64 lg:w-96">
            <Image
              src={Logo}
              alt="The Bond logo"
              priority
              className="w-full h-auto"
              sizes="50vw"
            />
          </Link>
          <button
            data-collapse-toggle="navbar-default"
            type="button"
            className="inline-flex items-center p-2 w-10 h-10 justify-center text-sm text-white hover:text-cerise-500 rounded-lg lg:hidden focus:outline-hidden focus:ring-2 focus:ring-cerise-500"
            aria-controls="navbar-default"
            aria-expanded="false"
          >
            <span className="sr-only">Open main menu</span>
            <HamburgerIcon />
          </button>
          <div className="hidden w-full lg:block lg:w-auto" id="navbar-default">
            <ul className="font-medium flex flex-col p-4 md:p-0 mt-4 md:flex-row md:items-center md:space-x-8 rtl:space-x-reverse md:mt-0">
              {LINKS.map(({ link, url }) => (
                <NavbarLink key={link} href={url}>
                  {link}
                </NavbarLink>
              ))}
              <AuthButtons initialUser={initialUser} />
            </ul>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;

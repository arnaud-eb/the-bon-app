import React from "react";
import NavbarLink from "./NavbarLink";
import Image from "next/image";

export const LINKS = ["Home", "About Us", "Events", "Memberships", "Contact"];

const Header: React.FC = () => {
  return (
    <header className="text-center border-b border-solid border-silver">
      <nav>
        <div className="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto p-4">
          <h1 className="text-4xl font-semibold text-claret">The Bond</h1>
          {/* <a
            href="https://flowbite.com/"
            className="flex items-center space-x-3 rtl:space-x-reverse"
          >
            <img
              src="https://flowbite.com/docs/images/logo.svg"
              className="h-8"
              alt="Flowbite Logo"
            />
            <span className="self-center text-2xl font-semibold whitespace-nowrap">
              Flowbite
            </span>
          </a> */}
          <button
            data-collapse-toggle="navbar-default"
            type="button"
            className="inline-flex items-center p-2 w-10 h-10 justify-center text-sm text-silver rounded-lg lg:hidden focus:outline-none focus:ring-2 focus:ring-silver"
            aria-controls="navbar-default"
            aria-expanded="false"
          >
            <span className="sr-only">Open main menu</span>
            <Image
              src="/hamburger.svg"
              alt="hamburger menu icon"
              width={20}
              height={20}
            />
          </button>
          <div className="hidden w-full lg:block lg:w-auto" id="navbar-default">
            <ul className="font-medium flex flex-col p-4 md:p-0 mt-4 md:flex-row md:space-x-8 rtl:space-x-reverse md:mt-0">
              {LINKS.map((link) => (
                <NavbarLink key={link} href="#">
                  {link}
                </NavbarLink>
              ))}
            </ul>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;

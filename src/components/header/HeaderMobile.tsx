"use client";

import React, { useState } from "react";
import MobileDrawer from "./MobileDrawer";
import { Menu } from "lucide-react";

interface HeaderMobileProps {
  logo: React.ReactNode;
  navLinks: React.ReactNode;
  adminLink: React.ReactNode;
  authLinks: React.ReactNode;
}

const HeaderMobile: React.FC<HeaderMobileProps> = ({
  logo,
  navLinks,
  adminLink,
  authLinks,
}) => {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const openDrawer = () => setIsDrawerOpen(true);
  const closeDrawer = () => setIsDrawerOpen(false);

  return (
    <>
      <button
        type="button"
        onClick={openDrawer}
        className="inline-flex items-center p-2 w-10 h-10 justify-center text-sm text-white hover:text-cerise-500 rounded-lg lg:hidden focus:outline-hidden focus:ring-2 focus:ring-cerise-500 cursor-pointer"
        aria-controls="mobile-drawer"
        aria-expanded={isDrawerOpen}
      >
        <span className="sr-only">Open main menu</span>
        <Menu size={24} />
      </button>

      <MobileDrawer
        isOpen={isDrawerOpen}
        onClose={closeDrawer}
        navLinks={navLinks}
        adminLink={adminLink}
        authLinks={authLinks}
      >
        {logo}
      </MobileDrawer>
    </>
  );
};

export default HeaderMobile;

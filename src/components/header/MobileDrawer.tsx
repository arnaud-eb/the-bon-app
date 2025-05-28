"use client";

import React, { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { usePathname } from "next/navigation";

interface MobileDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
  navLinks: React.ReactNode;
  adminLink: React.ReactNode;
  authLinks: React.ReactNode;
}

const MobileDrawer: React.FC<MobileDrawerProps> = ({
  isOpen,
  onClose,
  children,
  navLinks,
  adminLink,
  authLinks,
}) => {
  const pathname = usePathname();
  const drawerRef = useRef<HTMLDivElement>(null);
  const [touchStart, setTouchStart] = useState<number | null>(null);

  const isInitialRender = useRef(true);

  const prevPathRef = useRef(pathname);

  useEffect(() => {
    if (isInitialRender.current) {
      isInitialRender.current = false;
      prevPathRef.current = pathname;
      return;
    }

    if (prevPathRef.current !== pathname && isOpen) {
      onClose();
    }

    prevPathRef.current = pathname;
  }, [pathname, isOpen, onClose]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        isOpen &&
        drawerRef.current &&
        !drawerRef.current.contains(event.target as Node)
      ) {
        onClose();
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen, onClose]);

  useEffect(() => {
    const handleEscKey = (event: KeyboardEvent) => {
      if (isOpen && event.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("keydown", handleEscKey);
    return () => {
      document.removeEventListener("keydown", handleEscKey);
    };
  }, [isOpen, onClose]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStart(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (touchStart === null) return;

    const currentTouch = e.targetTouches[0].clientX;
    const diff = touchStart - currentTouch;

    if (diff > 50) {
      onClose();
      setTouchStart(null);
    }
  };

  return (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 bg-bluepurple/80 backdrop-blur-sm transition-opacity duration-300 z-40 lg:hidden
          ${isOpen ? "opacity-100" : "opacity-0 pointer-events-none"}`}
        onClick={onClose}
      />

      {/* Drawer */}
      <div
        ref={drawerRef}
        className={`fixed inset-y-0 left-0 max-w-xs w-full bg-bluepurple shadow-xl z-50 transform transition-transform duration-300 ease-in-out lg:hidden
          ${isOpen ? "translate-x-0" : "-translate-x-full"}`}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
      >
        <div className="flex flex-col h-full overflow-y-auto">
          {/* Drawer Header */}
          <div className="flex items-center justify-between p-4 border-b border-bluepurple-400">
            <div>{children}</div>
            <button
              onClick={onClose}
              className="p-2 text-white hover:text-cerise-500 focus:outline-none focus:ring-2 focus:ring-cerise-500 rounded-lg cursor-pointer"
              aria-label="Close menu"
            >
              <X size={24} />
            </button>
          </div>

          {/* Navigation Links */}
          <div className="flex-grow p-4">
            <nav className="space-y-4">
              {navLinks}
              {adminLink}
            </nav>
          </div>

          {/* Auth Links - Bottom Section */}
          <ul className="mt-auto p-4 border-t border-bluepurple-400 flex flex-col gap-4">
            {authLinks}
          </ul>
        </div>
      </div>
    </>
  );
};

export default MobileDrawer;

"use client";

import React from "react";
import { User } from "firebase/auth";
import { Button } from "../ui/Button";
import Link from "next/link";
import { useUserSession } from "@/hooks.ts/useUserSession";
import { signOut } from "@/lib/firebase/auth";
import NavbarLink from "./NavbarLink";

interface AuthButtonsProps {
  initialUser: User | null;
}

export default function AuthButtons({ initialUser }: AuthButtonsProps) {
  const user = useUserSession(initialUser);

  const handleSignOut: React.MouseEventHandler<HTMLButtonElement> = async (
    event
  ) => {
    event.preventDefault();
    await signOut();
  };

  return user ? (
    <li className="flex items-center space-x-4">
      {/* <span className="text-sm text-custom-bluepurple">
            Welcome, {user.displayName}
          </span> */}
      <Button
        variant="outline"
        onClick={handleSignOut}
        className="text-base border-cerise-500 text-cerise-500 hover:bg-cerise-100"
      >
        Logout
      </Button>
    </li>
  ) : (
    <>
      <li>
        <Link href="/login">
          {/* <Button className="text-base bg-cerise-500 hover:bg-cerise-800 text-white"> */}
          <Button
            variant="outline"
            className="text-base border-cerise-500 text-cerise-500 hover:bg-cerise-100"
          >
            Login
          </Button>
        </Link>
      </li>
      <NavbarLink
        href="/apply"
        className="bg-cerise-500 hover:bg-cerise-800 hover:text-white font-flex not-italic text-base rounded-md px-4 py-2 h-9 inline-flex items-center justify-center"
      >
        Join Now
      </NavbarLink>
    </>
  );
}

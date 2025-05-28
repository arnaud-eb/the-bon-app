import { FC } from "react";
import Image from "next/image";
import Link from "next/link";
import Logo from "../../../public/logo.png";
import { User } from "firebase/auth";
import { LINKS, NavigationLink } from "./constants";
import NavbarLink from "./NavbarLink";
import AuthButtons from "./AuthButtons";
import AdminLink from "./AdminLink";
import MobileNavLink from "./MobileNavLink";
import HeaderMobile from "./HeaderMobile";

interface HeaderProps {
  initialUser: User | null;
  isAdmin: boolean;
}

const LogoComponent = () => (
  <Link href="/" className="w-48 md:w-64 lg:w-96">
    <Image
      src={Logo}
      alt="The Bond logo"
      priority
      className="w-full h-auto"
      sizes="50vw"
    />
  </Link>
);

const MobileNavLinks = () => (
  <>
    {LINKS.map(({ link, url }: NavigationLink) => (
      <MobileNavLink key={`mobile-${link}`} href={url}>
        {link}
      </MobileNavLink>
    ))}
  </>
);

const Header: FC<HeaderProps> = ({ initialUser, isAdmin }) => {
  return (
    <header className="text-center bg-bluepurple">
      <nav>
        <div className="max-w-(--breakpoint-xl) flex flex-wrap items-center justify-between mx-auto p-4">
          <LogoComponent />

          {/* Mobile Drawer Component */}
          <HeaderMobile
            logo={<LogoComponent />}
            navLinks={<MobileNavLinks />}
            adminLink={<AdminLink isAdmin={isAdmin} />}
            authLinks={<AuthButtons initialUser={initialUser} />}
          />

          {/* Desktop Navigation - remains visible on lg screens */}
          <div className="hidden lg:block lg:w-auto">
            <ul className="font-medium flex flex-col p-4 md:p-0 mt-4 md:flex-row md:items-center md:space-x-8 rtl:space-x-reverse md:mt-0">
              {LINKS.map(({ link, url }: NavigationLink) => (
                <NavbarLink key={link} href={url}>
                  {link}
                </NavbarLink>
              ))}
              <AdminLink isAdmin={isAdmin} />
              <AuthButtons initialUser={initialUser} />
            </ul>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;

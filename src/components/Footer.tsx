import Link from "next/link";
import React from "react";
import { LINKS as HEADER_LINKS } from "./header/constants";
import InstagramIcon from "./ui/icons/InstagramIcon";
import FacebookIcon from "./ui/icons/FacebookIcon";
import Image from "next/image";
import Logo from "../../public/logo.png";

const footerLinks = [
  {
    title: "Pages",
    links: HEADER_LINKS,
    internal: true,
  },
  // {
  //   title: "Resources",
  //   links: ["FAQs", "Privacy Policy", "Terms & Conditions"],
  //   internal: true,
  // },
  {
    title: "Follow us",
    links: [
      {
        link: "Facebook",
        url: "https://www.facebook.com/share/15ZErgRQPf/?mibextid=LQQJ4d",
      },
      {
        link: "Instagram",
        url: "https://www.instagram.com/thebond.lu/profilecard/?igsh=MW1kNnYzdGNoNmlwdQ==",
      },
    ],
    internal: false,
  },
  {
    title: "Resources",
    links: [
      {
        link: "Privacy Policy",
        url: "/privacy",
      },
      {
        link: "Terms & Conditions",
        url: "/terms",
      },
    ],
    internal: true,
  },
];

const Footer: React.FC = () => {
  return (
    <footer className="p-4 bg-bluepurple sm:p-6">
      <div className="mx-auto max-w-(--breakpoint-xl)">
        <div className="md:flex md:justify-between md:gap-4">
          <div className="mb-6 md:mb-0">
            <Link href="/" className="flex items-center w-48 md:w-64 lg:w-96">
              <Image
                src={Logo}
                alt="The Bond logo"
                className="w-full h-auto"
                sizes="50vw"
              />
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-8 sm:gap-6 sm:grid-cols-3">
            {footerLinks.map(({ title, links, internal }) => (
              <div key={title}>
                <h2 className="mb-6 font-display italic text-sm font-semibold text-cerise-500 uppercase">
                  {title}
                </h2>
                <ul className="text-white">
                  {links.map(({ link, url }) => (
                    <li key={link} className="mb-4">
                      {internal ? (
                        <Link href={url} className="hover:text-cerise-500">
                          {link}
                        </Link>
                      ) : (
                        <a
                          href={url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:text-cerise-500"
                        >
                          {link}
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <hr className="my-6 border-white sm:mx-auto lg:my-8" />
        <div className="sm:flex sm:items-center sm:justify-between">
          <span className="text-sm text-white sm:text-center">
            &copy; {`${new Date().getFullYear()} `}
            <Link href="/" className="hover:text-cerise-500">
              The Bond™
            </Link>
            . All Rights Reserved.
          </span>
          <div className="flex mt-4 space-x-6 sm:justify-center sm:mt-0">
            <a href="#" className="text-white hover:text-cerise-500">
              <FacebookIcon className="w-5 h-5" />
            </a>
            <a href="#" className="text-white hover:text-cerise-500">
              <InstagramIcon className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

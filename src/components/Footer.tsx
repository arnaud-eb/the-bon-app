import Link from "next/link";
import React from "react";
import { LINKS as HEADER_LINKS } from "./header/Header";
import InstagramIcon from "./icons/InstagramIcon";
import FacebookIcon from "./icons/FacebookIcon copy";

const footerLinks = [
  {
    title: "Pages",
    links: HEADER_LINKS,
    internal: true,
  },
  {
    title: "Resources",
    links: ["FAQs", "Privacy Policy", "Terms & Conditions"],
    internal: true,
  },
  {
    title: "Follow us",
    links: ["Facebook", "Instagram"],
    internal: false,
  },
];

const Footer: React.FC = () => {
  return (
    <footer className="p-4 bg-silver sm:p-6">
      <div className="mx-auto max-w-screen-xl">
        <div className="md:flex md:justify-between">
          <div className="mb-6 md:mb-0">
            <Link href="/" className="flex items-center">
              {/* <img
                src="https://flowbite.com/docs/images/logo.svg"
                className="mr-3 h-8"
                alt="FlowBite Logo"
              /> */}
              <span className="self-center text-2xl font-semibold whitespace-nowrap text-claret">
                The Bond
              </span>
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-8 sm:gap-6 sm:grid-cols-3">
            {footerLinks.map(({ title, links, internal }) => (
              <div key={title}>
                <h2 className="mb-6 font-display italic text-sm font-semibold text-gray-900 uppercase">
                  {title}
                </h2>
                <ul className="text-gray-600">
                  {links.map((link) => (
                    <li key={link} className="mb-4">
                      {internal ? (
                        <Link href="#" className="hover:text-claret">
                          {link}
                        </Link>
                      ) : (
                        <a href="#" className="hover:text-claret">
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
        <hr className="my-6 border-isabelline sm:mx-auto lg:my-8" />
        <div className="sm:flex sm:items-center sm:justify-between">
          <span className="text-sm text-gray-500 sm:text-center">
            &copy; {`${new Date().getFullYear()} `}
            <Link href="/" className="hover:text-claret">
              The Bond™
            </Link>
            . All Rights Reserved.
          </span>
          <div className="flex mt-4 space-x-6 sm:justify-center sm:mt-0">
            <a href="#" className="text-gray-500 hover:text-claret">
              <FacebookIcon className="w-5 h-5" />
            </a>
            <a href="#" className="text-gray-500 hover:text-claret">
              <InstagramIcon className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

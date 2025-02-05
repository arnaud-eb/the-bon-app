import React from "react";

interface HamburgerIconProps {
  className?: string;
}

const HamburgerIcon: React.FC<HamburgerIconProps> = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    aria-hidden="true"
    viewBox="0 0 17 14"
    {...props}
  >
    <path
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M1 1h15M1 7h15M1 13h15"
    />
  </svg>
);
export default HamburgerIcon;

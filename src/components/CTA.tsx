import Image from "next/image";
import Link from "next/link";
import React from "react";

const CTA: React.FC = () => {
  return (
    <section>
      <div className="mx-auto max-w-7xl px-5 py-10 lg:py-24">
        <div className="relative w-full overflow-hidden rounded-3xl pb-28 pl-20 pr-5 pt-12">
          <div className="relative z-30 ml-auto space-y-4 max-w-60 sm:max-w-sm md:max-w-[420px] lg:max-w-lg xl:max-w-xl lg:space-y-8">
            <h3 className="text-right text-5xl text-bluepurple font-extrabold font-display italic md:text-left">
              Let’s Connect and Empower Each Other
            </h3>
            <div className="flex justify-end md:justify-start">
              <Link
                href="#"
                className="inline-flex items-center justify-center px-8 py-4 text-base text-white font-medium text-center rounded-lg rounded-br-none bg-cerise-500 transition hover:bg-cerise-800 focus:ring-4 focus:ring-cerise-800"
              >
                Start Your Journey with Us
              </Link>
            </div>
          </div>
          <div className="absolute bottom-0 right-0 top-0 z-20 -mr-20 h-full w-95/100 xs:w-3/4 -skew-x-12 bg-apricot"></div>
          <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-full bg-black/40 sm:w-1/2 lg:w-2/5"></div>
          <div className="absolute left-0 top-0 z-0 h-full w-full sm:w-1/2 lg:w-2/5">
            <Image
              alt="girls"
              src="https://imagedelivery.net/xaKlCos5cTg_1RWzIu_h-A/1f741ce5-c8ae-4f93-11c6-e36e57a1fc00/public"
              fill={true}
              sizes="50vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;

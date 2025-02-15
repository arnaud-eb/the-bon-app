import Image from "next/image";
import Link from "next/link";
import React from "react";
import ArrowIcon from "./ui/icons/ArrowIcon";

const Hero: React.FC = () => {
  return (
    <section>
      <div className="mx-auto grid max-w-(--breakpoint-xl) gap-20 px-5 py-10 lg:gap-5 lg:pb-20 lg:pt-12 lg:grid-cols-2">
        <div className="mr-auto place-self-center h-full">
          <h1 className="max-w-2xl mb-4 text-4xl font-display text-violetblue italic font-extrabold tracking-tight leading-none md:text-5xl lg:mt-24 lg:mb-8 xl:text-6xl">
            Connect, Celebrate, Thrive
          </h1>
          <p className="max-w-2xl mb-6 font-light text-violetblue/90 lg:mb-24 md:text-lg lg:text-x">
            A dynamic community for women looking to grow their social circle
            and enjoy new experiences.
          </p>
          <div className="flex justify-between">
            <div className="flex flex-col gap-4 md:flex-row md:gap-12">
              <Link
                href="/application"
                className="inline-flex items-center justify-center px-8 py-4 text-base font-medium text-center rounded-lg rounded-br-none bg-cerise-500 text-white transition hover:bg-cerise-800 focus:ring-4 focus:ring-cerise-800"
              >
                Join Now
              </Link>
              <Link
                href="#"
                // className="inline-flex items-center justify-center px-5 py-3 text-base font-medium text-center text-cerise-500 border-b border-cerise-500 transition hover:border-transparent focus:ring-1 focus:ring-telemagenta"
                className="pointer-events-none inline-flex items-center justify-center px-5 py-3 text-base font-medium text-center text-cerise-500 border-b border-cerise-500 transition hover:border-transparent focus:ring-1 focus:ring-telemagenta"
              >
                Learn More
                <ArrowIcon className="w-5 h-5 ml-2 -mr-1 -rotate-45" />
              </Link>
            </div>
            <div className="w-1/4 flex justify-center">
              <Image
                aria-hidden
                src="/curve-shape.svg"
                alt=""
                width={80}
                height={80}
                priority
              />
            </div>
          </div>
        </div>
        <div className="relative grid grid-cols-5 gap-x-8 gap-y-4 lg:pl-20">
          <div className="relative col-span-3 col-start-3 col-end-6 h-40 sm:h-48">
            <Image
              alt="girls"
              src="https://imagedelivery.net/xaKlCos5cTg_1RWzIu_h-A/a85e08e6-e2ee-4460-77f1-274b207fd300/public"
              fill={true}
              sizes="(max-width: 1024px) 50vw, 25vw"
              priority
              className="relative z-20 rounded-[30px] object-cover shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)]"
            />
            <div className="absolute inset-0 z-1 h-40 w-full -translate-y-2 translate-x-2 rounded-[30px] bg-apricot sm:h-48"></div>
          </div>
          <div className="relative col-span-5 h-64 w-full sm:h-[340px]">
            <Image
              alt="girls"
              src="https://imagedelivery.net/xaKlCos5cTg_1RWzIu_h-A/4bfc7df1-9563-4c74-3d84-8d72f0cc3c00/publicContain"
              fill={true}
              sizes="(max-width: 1024px) 100vw, 50vw"
              priority
              className="relative z-20 rounded-[30px] object-cover shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)]"
            />
            <div className="absolute inset-0 z-10 h-64 w-full translate-x-2 translate-y-2 rounded-[30px] bg-apricot sm:h-[340px]"></div>
            <Image
              aria-hidden
              src="/dots.svg"
              alt=""
              width={102}
              height={102}
              priority
              className="absolute -left-6 -top-6 z-30 w-16 sm:w-auto"
            />
            <Image
              aria-hidden
              src="/dots.svg"
              alt=""
              width={102}
              height={102}
              priority
              className="absolute -bottom-10 -right-5 z-30 w-16 sm:w-auto"
            />
          </div>
          <div className="relative col-span-3 sm:col-span-2 h-32 w-full xl:h-40">
            <Image
              alt="girls"
              src="https://imagedelivery.net/xaKlCos5cTg_1RWzIu_h-A/8fda841f-00da-4a2b-ac79-fed91740db00/public"
              fill={true}
              sizes="(max-width: 1024px) 50vw, 25vw"
              priority
              className="relative z-20 rounded-[30px] object-cover shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)]"
            />
            <div className="absolute inset-0 z-1 h-32 w-full -translate-y-1 translate-x-1 rounded-[30px] bg-apricot xl:h-40"></div>
          </div>
          <div className="relative col-span-2 sm:col-span-3">
            <Image
              aria-hidden
              src="/star.svg"
              alt=""
              width={44}
              height={44}
              priority
              className="absolute right-0 top-4 z-10 sm:left-32"
            />
          </div>
          <div className="absolute -right-5 left-0 top-1/2 h-[590px] -translate-y-1/2 rounded-tl-3xl xl:rounded-3xl rounded-bl-3xl bg-lavender"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

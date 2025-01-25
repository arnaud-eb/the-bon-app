import Image from "next/image";
import Link from "next/link";
import React from "react";
import ArrowIcon from "./icons/ArrowIcon";

const Hero: React.FC = () => {
  return (
    <section>
      <div className="mx-auto grid max-w-screen-xl gap-20 px-5 py-10 lg:gap-5 lg:pb-20 lg:pt-12 lg:grid-cols-2">
        {/* <div className="mr-auto place-self-center lg:col-span-7"> */}
        <div className="mr-auto place-self-center h-full">
          <h1 className="max-w-2xl mb-4 text-4xl font-display italic font-extrabold tracking-tight leading-none md:text-5xl lg:mt-24 lg:mb-8 xl:text-6xl">
            Connect, grow and enjoy life with The Bond
          </h1>
          <p className="max-w-2xl mb-6 font-light text-gray-500 lg:mb-24 md:text-lg lg:text-x">
            A vibrant community for women seeking connection and meaningful
            friendships in a supportive environment.
          </p>
          <div className="flex justify-between">
            <div className="flex flex-col gap-4 md:flex-row md:gap-12">
              <Link
                href="#"
                className="inline-flex items-center justify-center px-8 py-4 text-base font-medium text-center rounded-lg rounded-br-none bg-claret/90 text-isabelline transition hover:bg-claret focus:ring-4 focus:ring-claret/90"
              >
                Join The Bond
              </Link>
              <Link
                href="#"
                className="inline-flex items-center justify-center px-5 py-3 text-base font-medium text-center text-claret border-b border-claret transition hover:border-transparent focus:ring-1 focus:ring-claret"
              >
                Learn More
                <ArrowIcon className="w-5 h-5 ml-2 -mr-1 -rotate-45" />
              </Link>
            </div>
            <div className="w-1/4 flex justify-center">
              <Image
                src="/curve-shape.svg"
                alt="curve shape icon"
                width={80}
                height={80}
                priority={true}
              />
            </div>
          </div>
        </div>
        {/* <div className="hidden lg:mt-0 lg:col-span-5 lg:flex"> */}
        {/* <div className="relative hidden lg:mt-0 lg:col-span-5 lg:grid lg:grid-cols-5 lg:gap-x-8 lg:gap-y-4 lg:pl-20"> */}
        <div className="relative grid grid-cols-5 gap-x-8 gap-y-4 lg:pl-20">
          <div className="relative col-span-2">
            <div>
              <Image
                src="/bubble.svg"
                alt="bubble icon"
                width={153}
                height={143}
                priority={true}
                className="absolute -right-8 bottom-4 z-10 w-24 sm:right-0 sm:w-auto"
              />
              <p className="absolute -right-3 bottom-14 z-10 -rotate-[25deg] text-xl font-semibold text-white/80 sm:bottom-20 sm:right-8 sm:text-3xl lg:text-3xl">
                Friend
              </p>
            </div>
          </div>
          <div className="relative col-span-3 h-40 sm:h-48">
            <Image
              alt="girls"
              src="https://imagedelivery.net/xaKlCos5cTg_1RWzIu_h-A/a85e08e6-e2ee-4460-77f1-274b207fd300/public"
              fill={true}
              sizes="(max-width: 1024px) 50vw, 25vw"
              priority={true}
              className="relative z-20 rounded-[30px] object-cover shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)]"
            />
            <div className="absolute inset-0 z-[1] h-40 w-full -translate-y-2 translate-x-2 rounded-[30px] bg-silver sm:h-48"></div>
          </div>
          <div className="relative col-span-5 h-64 w-full sm:h-[340px]">
            <Image
              alt="girls"
              src="https://imagedelivery.net/xaKlCos5cTg_1RWzIu_h-A/4bfc7df1-9563-4c74-3d84-8d72f0cc3c00/publicContain"
              fill={true}
              sizes="(max-width: 1024px) 100vw, 50vw"
              priority={true}
              className="relative z-20 rounded-[30px] object-cover shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)]"
            />
            <div className="absolute inset-0 z-10 h-64 w-full translate-x-2 translate-y-2 rounded-[30px] bg-silver sm:h-[340px]"></div>
            <Image
              src="/dots.svg"
              alt="dots icon"
              width={102}
              height={102}
              priority={true}
              className="absolute -left-6 -top-6 z-30 w-16 sm:w-auto"
            />
            <Image
              src="/dots.svg"
              alt="dots icon"
              width={102}
              height={102}
              priority={true}
              className="absolute -bottom-10 -right-5 z-30 w-16 sm:w-auto"
            />
          </div>
          <div className="relative col-span-3 sm:col-span-2 h-32 w-full xl:h-40">
            <Image
              alt="girls"
              src="https://imagedelivery.net/xaKlCos5cTg_1RWzIu_h-A/8fda841f-00da-4a2b-ac79-fed91740db00/public"
              fill={true}
              sizes="(max-width: 1024px) 50vw, 25vw"
              priority={true}
              className="relative z-20 rounded-[30px] object-cover shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)]"
            />
            <div className="absolute inset-0 z-[1] h-32 w-full -translate-y-1 translate-x-1 rounded-[30px] bg-silver xl:h-40"></div>
          </div>
          <div className="relative col-span-2 sm:col-span-3">
            <Image
              src="/star.svg"
              alt="star icon"
              width={44}
              height={44}
              priority={true}
              className="absolute right-0 top-4 z-10 sm:left-32"
            />
          </div>
          <div className="absolute -right-5 left-0 top-1/2 h-[590px] -translate-y-1/2 rounded-tl-3xl rounded-bl-3xl bg-dun"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

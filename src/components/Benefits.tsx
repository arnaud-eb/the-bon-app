import Image from "next/image";
import React from "react";
import { Search } from "lucide-react";
import Link from "next/link";

interface BenefitProps {
  title: string;
  img: string;
  description: string;
}

const BENEFITS = [
  {
    title: "Create meaningful connections",
    img: "/connections.jpg",
    description:
      "The Bond is dedicated to helping you build authentic, meaningful connections with like-minded women. Whether you're seeking personal growth or simply new friendships, we harbour a safe environment to foster relationships that truly matter. Spaces to our events are limited to encourage exchanges among members.",
  },
  {
    title: "Join events that match your interests",
    img: "/events.jpg",
    description:
      "From workshops to social gatherings, The Bond makes it easy to connect with women who share your hobbies and goals, creating opportunities for fun, learning, and growth.",
  },
  {
    title: "Empower yourself",
    img: "/empowerment.jpg",
    description:
      "The Bond is designed to encourage personal growth, and help you unlock your full potential in every area of life.",
  },
];

const Benefit: React.FC<BenefitProps> = ({ title, img, description }) => {
  return (
    <div className="relative rounded-3xl bg-apricot p-4 md:pb-20 lg:pb-8 group">
      <div className="relative z-40 h-60 w-full md:h-72 lg:h-56 xl:h-72">
        <Image
          alt="girls"
          src={img}
          fill={true}
          sizes="(max-width: 1024px) 100vw, 33vw"
          className="rounded-xl object-cover"
        />
      </div>
      <h3 className="pt-8 text-xl font-bold font-display italic text-bluepurple">
        {title}
      </h3>
      <p className="pt-4 text-base font-light text-bluepurple/90 sm:pt-12 md:pt-8 mr-28 md:mr-0 group-[&:first-of-type]:md:mr-32">
        {description}
      </p>
      <div className="absolute bottom-0 right-0 flex h-24 w-24 items-end justify-end rounded-tl-3xl bg-white md:h-32 md:w-32">
        <Link
          href="/events"
          className="group relative flex h-20 w-20 items-center justify-center rounded-full bg-apricot md:h-28 md:w-28"
        >
          <div className="text-cerise-500 text-3xl">
            {/* <i
              className="fa-regular fa-magnifying-glass"
              aria-hidden="true"
            ></i> */}
            <Search className="h-8 w-8 md:h-10 md:w-10" />
          </div>
          <div
            className="absolute -left-10 bottom-0 z-10 h-12 w-6 rounded-br-3xl bg-apricot
            shadow-[0_20px_0_0_#ffffff] lg:shadow-[0_25px_0_0_#ffffff]"
          ></div>
          <div
            className="absolute -top-16 right-0 z-10 h-12 w-6 rounded-br-3xl bg-apricot
      shadow-[0_20px_0_0_#ffffff] lg:shadow-[0_25px_0_0_#ffffff]"
          ></div>
        </Link>
      </div>
    </div>
  );
};

const Benefits: React.FC = () => {
  return (
    <section>
      <div className="mx-auto max-w-7xl px-5 py-10 lg:py-20">
        <div className="relative mx-auto lg:max-w-4xl xl:max-w-5xl grid items-center gap-y-5 lg:grid-cols-2">
          <h2 className="text-4xl font-display text-violetblue italic font-extrabold lg:text-5xl xl:text-6xl lg:px-14 xl:px-0">
            Connect and Thrive
          </h2>
          <p className="font-light text-violetblue/90 lg:text-lg">
            The Bond is an exclusive community designed for women looking to
            meet new people and empower themselves. Join our events to discover
            a new way to expand your social circle and thrive. While some events
            aim to encourage connections, others focus on wellbeing, creativity
            and self-empowerment. While some events aim to encourage
            connections, others focus on wellbeing, creativity and
            self-empowerment.
          </p>
        </div>
        <div className="grid gap-5 pt-10 lg:grid-cols-3 lg:gap-9 lg:pt-28">
          {BENEFITS.map(({ title, img, description }) => (
            <Benefit
              key={title}
              title={title}
              img={img}
              description={description}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Benefits;

import Image from "next/image";
import React from "react";

interface BenefitProps {
  title: string;
  img: string;
  description: string;
}

const BENEFITS = [
  {
    title: "Create meaningful connections",
    img: "https://imagedelivery.net/xaKlCos5cTg_1RWzIu_h-A/ababe2fb-860b-4a47-7831-3b40ea950800/public",
    description:
      "The Bond is dedicated to helping you build authentic, meaningful connections with like-minded women. Whether you're seeking personal growth or simply new friendships, we harbour a safe environment to foster relationships that truly matter. Spaces to our events are limited to encourage exchanges among members.",
  },
  {
    title: "Join events that match your interests",
    img: "https://imagedelivery.net/xaKlCos5cTg_1RWzIu_h-A/0e9133bb-8e22-477c-36a9-ea6526277800/public",
    description:
      "From workshops to social gatherings, The Bond makes it easy to connect with women who share your hobbies and goals, creating opportunities for fun, learning, and growth.",
  },
  {
    title: "Empower yourself",
    img: "https://imagedelivery.net/xaKlCos5cTg_1RWzIu_h-A/a85e08e6-e2ee-4460-77f1-274b207fd300/public",
    description:
      "The Bond is designed to encourage personal growth, and help you unlock your full potential in every area of life.",
  },
];

const Benefit: React.FC<BenefitProps> = ({ title, img, description }) => {
  return (
    <div className="relative rounded-3xl bg-apricot p-4 md:pb-20 lg:pb-8">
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
      <p className="pt-4 text-base font-light text-violetblue/90  sm:pt-12 md:pt-8">
        {description}
      </p>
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

import Image from "next/image";
import React from "react";

interface BenefitProps {
  title: string;
  img: string;
  description: string;
}

const BENEFITS = [
  {
    title: "Forge Deep Connections in a Nurturing Space",
    img: "https://imagedelivery.net/xaKlCos5cTg_1RWzIu_h-A/ababe2fb-860b-4a47-7831-3b40ea950800/public",
    description:
      "Meet inspiring women who share your interests and aspirations. Our engaging events are crafted to foster lasting friendships and enrich your social life in Luxembourg.",
  },
  {
    title: "Participate in Unique Events Tailored to Your Interests",
    img: "https://imagedelivery.net/xaKlCos5cTg_1RWzIu_h-A/0e9133bb-8e22-477c-36a9-ea6526277800/public",
    description:
      "Join us for a diverse range of activities, from casual gatherings to workshops, ensuring there’s something for everyone looking to connect with like-minded individuals.",
  },
  {
    title: "Enhance Your Personal Growth through Shared Experiences",
    img: "https://imagedelivery.net/xaKlCos5cTg_1RWzIu_h-A/a85e08e6-e2ee-4460-77f1-274b207fd300/public",
    description:
      "The Bond encourages you to pursue personal development by sharing your journey with others. Learn, grow, and uplift one another in a collaborative environment.",
  },
];

const Benefit: React.FC<BenefitProps> = ({ title, img, description }) => {
  return (
    <div className="relative rounded-3xl bg-dun p-4 md:pb-20 lg:pb-8">
      <div className="relative z-40 h-60 w-full md:h-72 lg:h-56 xl:h-72">
        <Image
          alt="girls"
          src={img}
          fill={true}
          sizes="(max-width: 1024px) 100vw, 33vw"
          className="rounded-xl object-cover"
        />
      </div>
      <h3 className="pt-8 text-2xl font-bold font-display italic text-claret">
        {title}
      </h3>
      <p className="pt-4 text-lg font-light text-gray-800  sm:pt-12 md:pt-8">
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
          <h2 className="text-4xl font-display italic font-extrabold lg:text-5xl xl:text-6xl lg:px-14 xl:px-0">
            Empower Your Journey in Luxembourg
          </h2>
          <p className="font-light text-gray-500 lg:text-lg">
            Join a dynamic community of women in Luxembourg who are eager to
            connect and thrive. The Bond offers tailored opportunities for
            networking and friendship, ensuring you feel welcomed and supported
            as you navigate your new surroundings. Engage in events designed to
            foster genuine connections, share experiences, and grow personally
            and socially.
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

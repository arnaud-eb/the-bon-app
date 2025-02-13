import Link from "next/link";
import React from "react";

const CTA: React.FC = () => {
  return (
    <section>
      <div className="mx-auto max-w-7xl px-5 md:px-30 py-10 lg:py-24">
        <div className="w-full overflow-hidden rounded-3xl p-12 flex justify-center bg-apricot">
          <div className="flex flex-col gap-4">
            <h3 className="text-5xl text-bluepurple font-extrabold font-display italic max-w-2xl">
              Let’s Connect and Empower Each Other
            </h3>
            <div className="flex justify-start">
              <Link
                href="/application"
                className="inline-flex items-center justify-center px-8 py-4 text-base text-white font-medium text-center rounded-lg rounded-br-none bg-cerise-500 transition hover:bg-cerise-800 focus:ring-4 focus:ring-cerise-800"
              >
                Start Your Journey with Us
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;

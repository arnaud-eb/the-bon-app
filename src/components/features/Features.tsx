import React, { SVGProps } from "react";
import TimelineDesktop from "./TimelineDesktop";
import TimelineMobile from "./TimelineMobile";

export const TIMELINE_STEPS = [
  {
    title: "Fill in our application form",
    description:
      "Any person interested in joining The Bond is requested to submit the application form. Upon receipt of the duly completed form, our team will review the application and contact the applicant within 72 hours to inform them as to whether or their application has been accepted.",
  },
  {
    title: "Choose your experience and meet new people",
    description:
      "Once your application has been accepted, you are free to sign up to any event of your choice. Kindly note that the number of places to our events is limited and some are subject to a fee.",
  },
  {
    title: "Join the event and make the most out of it",
    description:
      "Attend the event you've registered for, connect with other women in the community, and enjoy the experience! Our events are designed to help you socialize, network, and build meaningful connections.",
  },
  {
    title: "Share your experience",
    description:
      "We encourage you to share your experiences at The Bond events with other members and on social media. Your feedback helps us improve and create even better events for the community. It also helps other women discover The Bond and join our growing network.",
  },
];

export interface TimelineProps extends SVGProps<SVGSVGElement> {
  className?: string;
}

const Features: React.FC = () => {
  return (
    <section>
      <div className="mx-auto max-w-(--breakpoint-xl) px-5 py-10 lg:py-20">
        <div className="relative mx-auto lg:max-w-4xl xl:max-w-5xl grid items-center gap-y-5 lg:grid-cols-2">
          <h2 className="text-4xl font-display italic text-violetblue font-extrabold lg:text-5xl xl:text-6xl lg:px-14 xl:px-0">
            How it works
          </h2>
          <p className="font-light text-violetblue/90 lg:text-lg">
            The Bond is an exclusive community reserved to women. To encourage
            cohesion and facilitate socialisation, we limit the number of ladies
            who may attend each event.
          </p>
        </div>
        <TimelineDesktop className="text-apricot pt-10 lg:pt-28 hidden md:block" />
        <TimelineMobile className="text-apricot pt-10 lg:pt-28 md:hidden" />
      </div>
    </section>
  );
};

export default Features;

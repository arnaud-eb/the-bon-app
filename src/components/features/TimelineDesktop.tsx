"use client";

import { motion, useMotionValueEvent, useScroll } from "motion/react";
import { useRef, useState } from "react";
import { TIMELINE_STEPS, TimelineProps } from "./Features";

const TimelineDesktop: React.FC<TimelineProps> = (props) => {
  const ref = useRef(null);
  const [strokeLinecap, setStrokeLinecap] = useState<"butt" | "square">("butt");

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["center end", "center start"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (latest === 1) {
      setStrokeLinecap("square");
    } else {
      setStrokeLinecap("butt");
    }
  });

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 1240 660"
      fill="none"
      {...props}
    >
      <circle cx={90} cy={90} r={50} fill="currentColor" />
      <circle cx={1150} cy={570} r={50} fill="currentColor" />
      <circle cx={90} cy={410} r={50} fill="currentColor" />
      <circle cx={1150} cy={250} r={50} fill="currentColor" />
      <path
        ref={ref}
        stroke="currentColor"
        strokeWidth={3}
        d="M90 140v15c0 8.284 6.716 15 15 15h1030c8.28 0 15 6.716 15 15v130c0 8.284-6.72 15-15 15H105c-8.284 0-15 6.716-15 15v130c0 8.284 6.716 15 15 15h1029.5c8.28 0 15 6.716 15 15v15"
      />
      <motion.path
        style={{ pathLength: scrollYProgress }}
        stroke="#E54166"
        strokeWidth={3}
        strokeLinecap={strokeLinecap}
        d="M90 41.5c60 1 68.5 91.5 0 97.5v16c0 8.284 6.716 15 15 15h1030c8.28 0 15 6.716 15 15v16c-61.41 3.643-67.29 90.653 0 98.5V315c0 8.284-6.72 15-15 15H105c-8.284 0-15 6.716-15 15v16c65.096 6.106 63.587 92.133 0 98.5V475c0 8.284 6.716 15 15 15h1029.5c8.28 0 15 6.716 15 15v16c-63.5 5-65 96 1 97.5"
      />
      <motion.path
        style={{ pathLength: scrollYProgress }}
        stroke="#E54166"
        strokeWidth={3}
        strokeLinecap={strokeLinecap}
        d="M90.463 41.5c-59 1-70 91 0 97.5v16c0 8.284 6.715 15 15 15H1135.46c8.29 0 15 6.716 15 15v16c61.5 3.5 67.5 90.5 0 98.5V315c0 8.284-6.71 15-15 15H105.463c-8.285 0-15 6.716-15 15v16c-64.5 5.5-64.5 91.5 0 98.5V475c0 8.284 6.715 15 15 15H1134.96c8.29 0 15 6.716 15 15v16c65.54 5 64.04 96.5-.96 97.5"
      />
      <g className="text-5xl fill-bluepurple">
        <text x="80" y="106">
          1
        </text>
        <text x="1137" y="264">
          2
        </text>
        <text x="77" y="428">
          3
        </text>
        <text x="1135" y="585">
          4
        </text>
      </g>
      <foreignObject x="170" y="40" width="800" height="110" className="px-2.5">
        <h3 className="text-2xl font-display italic text-violetblue mb-1">
          {TIMELINE_STEPS[0].title}
        </h3>
        <p
          xmlns="http://www.w3.org/1999/xhtml"
          className="text-base font-light text-violetblue/90"
        >
          {TIMELINE_STEPS[0].description}
        </p>
      </foreignObject>
      <foreignObject
        x="300"
        y="200"
        width="800"
        height="110"
        className="px-2.5"
      >
        <h3 className="text-2xl font-display italic text-violetblue mb-1">
          {TIMELINE_STEPS[1].title}
        </h3>
        <p
          xmlns="http://www.w3.org/1999/xhtml"
          className="text-base font-light text-violetblue/90"
        >
          {TIMELINE_STEPS[1].description}
        </p>
      </foreignObject>
      <foreignObject
        x="170"
        y="360"
        width="800"
        height="110"
        className="px-2.5"
      >
        <h3 className="text-2xl font-display italic text-violetblue mb-1">
          {TIMELINE_STEPS[2].title}
        </h3>
        <p
          xmlns="http://www.w3.org/1999/xhtml"
          className="text-base font-light text-violetblue/90"
        >
          {TIMELINE_STEPS[2].description}
        </p>
      </foreignObject>
      <foreignObject
        x="300"
        y="520"
        width="800"
        height="110"
        className="px-2.5"
      >
        <h3 className="text-2xl font-display italic text-violetblue mb-1">
          {TIMELINE_STEPS[3].title}
        </h3>
        <p
          xmlns="http://www.w3.org/1999/xhtml"
          className="text-base font-light text-violetblue/90"
        >
          {TIMELINE_STEPS[3].description}
        </p>
      </foreignObject>
    </svg>
  );
};

export default TimelineDesktop;

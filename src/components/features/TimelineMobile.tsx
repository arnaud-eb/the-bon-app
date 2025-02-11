"use client";

import { motion, useMotionValueEvent, useScroll } from "motion/react";
import { useRef, useState } from "react";
import { TIMELINE_STEPS, TimelineProps } from "./Features";

const TimelineMobile: React.FC<TimelineProps> = (props) => {
  const ref = useRef(null);
  const [strokeLinecap, setStrokeLinecap] = useState<"butt" | "square">("butt");
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["0.2 end", "0.7 start"],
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
      viewBox="0 0 390 1718"
      fill="none"
      {...props}
    >
      <circle cx={70} cy={90} r={50} fill="currentColor" />
      <circle cx={320} cy={560} r={50} fill="currentColor" />
      <circle cx={70} cy={982} r={50} fill="currentColor" />
      <circle cx={320} cy={1402} r={50} fill="currentColor" />
      <path
        ref={ref}
        stroke="currentColor"
        strokeWidth={3}
        d="M70 140v404.741c0 8.284 6.716 15 15 15h235V966.74c0 8.285-6.716 15-15 15H70V1387c0 8.28 6.716 15 15 15h185.136"
      />
      <motion.path
        style={{ pathLength: scrollYProgress }}
        stroke="#E54166"
        strokeWidth={3}
        strokeLinecap={strokeLinecap}
        d="M70 41.5c61.5 2 67.5 93.5 0 97v406c0 8.284 6.716 15 15 15h186.5c2.5-62 93.5-66 97 0 0 34.5-25 49-48.5 49v358c0 8.284-6.716 15-15 15H118.5c0 28-20.5 49-48.5 49V1387c0 8.28 6.716 15 15 15h186.5c2-62.5 95-67.5 97 0"
      />
      <motion.path
        style={{ pathLength: scrollYProgress }}
        stroke="#E54166"
        strokeWidth={3}
        strokeLinecap={strokeLinecap}
        d="M70 41.5c-64.5 1.5-64.5 95 0 97v406c0 8.284 6.716 15 15 15h186.5c0 27.5 22 49 48.5 49v358c0 8.284-6.716 15-15 15H118.5c-2-62.5-93-65.5-97 0 0 35 29.5 49 48.5 49V1387c0 8.28 6.716 15 15 15h186.5c0 63.5 97 65 97 0"
      />
      <g className="text-5xl fill-bluepurple">
        <text x="61" y="106">
          1
        </text>
        <text x="308" y="573">
          2
        </text>
        <text x="57" y="998">
          3
        </text>
        <text x="306" y="1414">
          4
        </text>
      </g>
      <foreignObject x="126" y="110" width="244" height="330">
        <h3 className="text-xl xs:text-lg sm:text-base font-display italic text-violetblue mb-1">
          {TIMELINE_STEPS[0].title}
        </h3>
        <p
          xmlns="http://www.w3.org/1999/xhtml"
          className="text-base xs:text-sm sm:text-xs font-light text-violetblue/90"
        >
          {TIMELINE_STEPS[0].description}
        </p>
      </foreignObject>
      <foreignObject x="34" y="583" width="244" height="330">
        <h3 className="text-xl xs:text-lg sm:text-base font-display italic text-violetblue mb-1">
          {TIMELINE_STEPS[1].title}
        </h3>
        <p
          xmlns="http://www.w3.org/1999/xhtml"
          className="text-base xs:text-sm sm:text-xs font-light text-violetblue/90"
        >
          {TIMELINE_STEPS[1].description}
        </p>
      </foreignObject>
      <foreignObject x="129" y="1018" width="244" height="330">
        <h3 className="text-xl xs:text-lg sm:text-base font-display italic text-violetblue mb-1">
          {TIMELINE_STEPS[2].title}
        </h3>
        <p
          xmlns="http://www.w3.org/1999/xhtml"
          className="text-base xs:text-sm sm:text-xs font-light text-violetblue/90"
        >
          {TIMELINE_STEPS[2].description}
        </p>
      </foreignObject>
      <foreignObject x="34" y="1431" width="244" height="330">
        <h3 className="text-xl xs:text-lg sm:text-base font-display italic text-violetblue mb-1">
          {TIMELINE_STEPS[3].title}
        </h3>
        <p
          xmlns="http://www.w3.org/1999/xhtml"
          className="text-base xs:text-sm sm:text-xs font-light text-violetblue/90"
        >
          {TIMELINE_STEPS[3].description}
        </p>
      </foreignObject>
    </svg>
  );
};

export default TimelineMobile;

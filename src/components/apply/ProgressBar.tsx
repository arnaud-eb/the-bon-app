import React, { FC } from "react";

interface ProgressBarProps {
  step: number;
}

const ProgressBar: FC<ProgressBarProps> = ({ step }) => {
  return (
    <div className="w-full bg-lavender rounded-full h-2.5 mb-6">
      <div
        className="bg-cerise-500 h-2.5 rounded-full transition-all duration-300 ease-in-out"
        style={{ width: `${(step / 11) * 100}%` }}
      ></div>
    </div>
  );
};

export default ProgressBar;

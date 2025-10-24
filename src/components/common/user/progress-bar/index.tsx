import React from "react";
import { ProgressBarProps } from "../../types";

const ProgressBar:React.FC<ProgressBarProps> = ({ progress }) => {
  return (
    <div className="w-full bg-DimPrimary rounded-full h-3 overflow-hidden">
      <div
        className="bg-Primary h-3 transition-all duration-500"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
};

export default ProgressBar;

import React from "react";

interface PinkSelectorProps {
  className?: string;
  stroke?: string;
}

const PinkSelector: React.FC<PinkSelectorProps> = ({
  className = "",
  stroke = "#D211EC",
}) => {
  return (
    <svg
      viewBox="0 0 108 9"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`h-4 sm:h-6 md:h-10 w-42 ${className}`} // altura controlada por breakpoint
    >
      <line x1="2.30469" y1="5" x2="106" y2="5" stroke={stroke} strokeWidth="2" />
      <line x1="1" y1="0" x2="1" y2="9" stroke={stroke} strokeWidth="2" />
      <line x1="107" y1="0" x2="107" y2="9" stroke={stroke} strokeWidth="2" />
    </svg>
  );
};

export default PinkSelector;

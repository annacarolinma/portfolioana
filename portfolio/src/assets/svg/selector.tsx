import React from "react";

interface SelectorProps {
  className?: string;
  stroke?: string;
  fillRect?: string;
}

const Selector: React.FC<SelectorProps> = ({
  className = "",
  stroke = "#1B3AD3",
  fillRect = "#1B1E23",
}) => {
  return (
    <svg
      viewBox="0 0 342 142"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`h-12 sm:h-16 md:h-40 w-auto ${className}`} // altura controlada por breakpoint
    >
      {/* Retângulo principal */}
      <rect x="14.5" y="13.5" width="312" height="114" stroke={stroke} strokeWidth="5" />

      {/* Retângulos pequenos */}
      <rect x="318.5" y="119.5" width="21" height="20" fill={fillRect} stroke={stroke} strokeWidth="5" />
      <rect x="2.5" y="119.5" width="21" height="20" fill={fillRect} stroke={stroke} strokeWidth="5" />
      <rect x="2.5" y="2.5" width="21" height="20" fill={fillRect} stroke={stroke} strokeWidth="5" />
      <rect x="318.5" y="2.5" width="21" height="20" fill={fillRect} stroke={stroke} strokeWidth="5" />
    </svg>
  );
};

export default Selector;

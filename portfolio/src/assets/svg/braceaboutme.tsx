type SelectorAboutmeProps = {
  stroke?: string;
  className?: string;
};

const SelectorAboutme = ({
  stroke = "#1B3AD3",
  className = "",
}: SelectorAboutmeProps) => {
  return (
    <svg
      width="541"
      height="142"
      viewBox="0 0 541 142"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`h-16 sm:h-20 md:h-20 lg:h-34 w-auto ${className}`}
    >
      {/* Retângulo principal */}
      <rect
        x="14.5"
        y="13.5"
        width="514"
        height="114"
        stroke={stroke}
        strokeWidth="5"
      />

      {/* Cantos */}
      <rect
        x="516.5"
        y="115.5"
        width="23"
        height="22"
        fill="white"
        stroke={stroke}
        strokeWidth="3"
      />
      <rect
        x="1.5"
        y="118.5"
        width="23"
        height="22"
        fill="white"
        stroke={stroke}
        strokeWidth="3"
      />
      <rect
        x="1.5"
        y="1.5"
        width="23"
        height="22"
        fill="white"
        stroke={stroke}
        strokeWidth="3"
      />
      <rect
        x="516.5"
        y="1.5"
        width="23"
        height="22"
        fill="white"
        stroke={stroke}
        strokeWidth="3"
      />
    </svg>
  );
};

export default SelectorAboutme;

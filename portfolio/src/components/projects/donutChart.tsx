type DonutChartProps = {
  percentage: number; // ex: 6.5
  label: string;
};

export function DonutChart({ percentage, label }: DonutChartProps) {
  const radius = 50;
  const stroke = 14;
  const normalizedRadius = radius - stroke / 2;
  const circumference = normalizedRadius * 2 * Math.PI;
  const strokeDashoffset =
    circumference - (percentage / 100) * circumference;

  return (
    <div className="flex items-center gap-8">
      
      {/* DONUT */}
      <div className="relative w-32 h-32">
        <svg height="128" width="128">
          {/* Background */}
          <circle
            stroke="#1E2230"
            fill="transparent"
            strokeWidth={stroke}
            r={normalizedRadius}
            cx="64"
            cy="64"
          />
          {/* Progress */}
          <circle
            stroke="#1B3AD3"
            fill="transparent"
            strokeWidth={stroke}
            strokeDasharray={`${circumference} ${circumference}`}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            r={normalizedRadius}
            cx="64"
            cy="64"
            transform="rotate(-90 64 64)"
          />
        </svg>

        {/* Percentage bubble */}
        <div className="absolute -top-2 right-0 bg-black text-white text-xs px-2 py-1 rounded-full">
          {percentage}%
        </div>

        <div className="absolute bottom-2 left-0 bg-black text-white text-xs px-2 py-1 rounded-full">
          {(100 - percentage).toFixed(1)}%
        </div>
      </div>

      {/* CARD */}
      <div className="relative">
        <div className="bg-gradient-to-r from-[#EEF1FF] to-[#8A9CFF] p-6 rounded-2xl max-w-sm shadow-sm">
          <p className="text-sm leading-relaxed">
            {label}
          </p>
        </div>

        {/* Shadow layer */}
        <div className="absolute inset-0 translate-x-3 translate-y-3 bg-[#1B3AD3] rounded-2xl -z-10" />
      </div>
    </div>
  );
}

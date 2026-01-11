import PersonasSection from "./starfocus/personas/personasSection";

export type ResearchChart = {
  readonly value: number;
  readonly label: React.ReactNode;
};

type ResearchProps = {
  ResearchText: React.ReactNode;
  Definition: React.ReactNode;
  Symptons: React.ReactNode;
  types: React.ReactNode;
  dailylife: React.ReactNode;
  charts?: readonly ResearchChart[];
  firstSource?: React.ReactNode;
  secondSource?: React.ReactNode;
  cognitiveTitle?: React.ReactNode;
  cognitiveText?: React.ReactNode;
  emotionalTitle?: React.ReactNode;
  emotionalText?: React.ReactNode;
  socialTitle?: React.ReactNode;
  socialText?: React.ReactNode;
  cognitiveIcon?: React.ReactNode;
  emotionalIcon?: React.ReactNode;
  socialIcon?: React.ReactNode;
  userneeds?: React.ReactNode;
};

export default function Research({
  ResearchText,
  Definition,
  Symptons,
  types,
  dailylife,
  charts,
  firstSource,
  secondSource,
  cognitiveTitle,
  cognitiveText,
  emotionalTitle,
  emotionalText,
  socialTitle,
  socialText,
  cognitiveIcon,
  emotionalIcon,
  socialIcon,
  userneeds,
}: ResearchProps) {
  return (
    <>
      {/* TOP OVERVIEW */}
      <div className="w-full text-[#1B1E23] max-w-[100vw] overflow-x-hidden px-4 py-12 md:p-18 box-border">

        {/* TITLE + TEXT */}
        <div className="w-full flex flex-col items-start gap-4">
          <h2 className="text-2xl sm:text-4xl font-bold w-full text-start sm:text-left">
            1. Research
          </h2>

          <p className="text-sm sm:text-base text-justify p-8 w-full sm:w-1/2">
            {ResearchText}
          </p>
        </div>

        {/* INSIGHTS */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-16 p-8 w-full items-center">

          {/* LEFT — TEXT */}
          <div className="flex flex-col w-full">
            <h4 className="text-md sm:text-lg text-[#1B3AD3] font-bold">
              Insights
            </h4>

            <p className="pt-4 text-sm font-bold italic">
              Definition and Symptoms
            </p>

            <div className="text-sm sm:text-base text-justify pt-4">
              {Definition}
            </div>

            <p className="pt-6 text-sm">
              Common symptoms in children include:
            </p>

            <div className="text-sm sm:text-base pt-2">
              {Symptons}
            </div>

            <p className="pt-6 text-sm">
              Types of ADHD
            </p>

            <div className="text-sm sm:text-base pt-2">
              {types}
            </div>

            <p className="pt-6 text-sm">
              Daily Life Impacts
            </p>

            <div className="text-sm sm:text-base pt-2">
              {dailylife}
            </div>
          </div>

          {/* RIGHT — CHARTS */}
          {charts && (
            <div className="flex flex-col items-center justify-center gap-12 w-full">
              {charts.map((chart, index) => {
                const circumference = 314;
                const filled = (chart.value / 100) * circumference;
                const empty = circumference - filled;

                return (
                  <div
                    key={index}
                    className="flex flex-col sm:flex-row items-center gap-6 w-full justify-center"
                  >
                    {/* Donut */}
                    <div className="relative w-32 h-32 shrink-0">
                      <svg width="128" height="128">
                        <circle
                          cx="64"
                          cy="64"
                          r="50"
                          stroke="#1E2230"
                          strokeWidth="22"
                          fill="none"
                        />
                        <circle
                          cx="64"
                          cy="64"
                          r="50"
                          stroke="#1B3AD3"
                          strokeWidth="22"
                          fill="none"
                          strokeDasharray={`${filled} ${empty}`}
                          strokeLinecap="round"
                          transform="rotate(-90 64 64)"
                        />
                      </svg>

                      <span className="absolute -top-2 right-0 bg-black text-white text-xs px-2 py-1 rounded-full">
                        {chart.value}%
                      </span>
                    </div>

                    {/* Glass Card */}
                    <div className="relative w-full max-w-xs sm:max-w-sm">
                      <div className="absolute inset-0 translate-x-6 translate-y-4 bg-[#1B3AD3]/90 rounded-3xl" />
                      <div className="relative p-6 rounded-2xl text-sm bg-white/30 backdrop-blur-xl border border-white/30 shadow-lg">
                        • {chart.label}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* SOURCES */}
        <div className="mt-16 flex flex-col sm:flex-row gap-10 pl-8 text-sm">
          <p>{firstSource}</p>
          <p>{secondSource}</p>
        </div>

        {/* PAIN POINTS */}
        <div className="mt-20 flex flex-col gap-10 p-8">
          <h4 className="text-md sm:text-lg text-[#1B3AD3] font-bold sm:text-left">
            Pain Points
          </h4>

          <div className="flex flex-col md:flex-row w-full items-center justify-center gap-10">

            {/* Cognitive */}
            <div className="relative h-80 md:h-98 w-full max-w-xs ">
              <div className="absolute inset-0 -translate-x-6 translate-y-4 bg-[#1B3AD3]/90 rounded-4xl" />
              <div className="gap-6 relative h-80 md:h-98 p-6 rounded-4xl text-sm flex flex-col translate-y-10 justify-center items-center bg-white/30 backdrop-blur-xl border-1 border-white/80 shadow-lg">
                <h3 className="font-bold mb-2 text-[#FFFFFF]">{cognitiveTitle}</h3>
                {cognitiveIcon && (
                  <div className="mb-3 flex flex-col justify-center items-center">
                    {cognitiveIcon}
                  </div>
                )}
                <p className="text-[#FFFFFF] flex flex-col text-center justify-center items-center">{cognitiveText}</p>
              </div>
            </div>

            {/* Emotional */}
            <div className="relative md:h-98 h-80 w-full max-w-xs">
              <div className="absolute inset-0 -translate-x-6 translate-y-4 bg-[#1B3AD3]/90 rounded-4xl" />
              <div className="gap-6 relative md:h-98 h-80 p-6 rounded-4xl text-sm flex flex-col translate-y-10 justify-center items-center bg-white/30 backdrop-blur-xl border-1 border-white/80 shadow-lg">
                <h3 className="font-bold mb-2 text-[#FFFFFF]">{emotionalTitle}</h3>
                {emotionalIcon && (
                  <div className="mb-3 flex flex-col text-center justify-center items-center">
                    {emotionalIcon}
                  </div>
                )}
                <p className="text-[#FFFFFF] flex flex-col text-center justify-center items-center">{emotionalText}</p>
              </div>
            </div>

            {/* Social */}
            <div className="relative md:h-98 h-80 w-full max-w-xs">
              <div className="absolute inset-0 -translate-x-6 translate-y-4 bg-[#1B3AD3]/90 rounded-4xl" />
              <div className="gap-6 relative md:h-98 h-80 p-6 rounded-4xl text-sm flex flex-col translate-y-10 justify-center items-center bg-white/30 backdrop-blur-xl border-1 border-white/80 shadow-lg">
                <h3 className="font-bold mb-2 text-[#FFFFFF]">{socialTitle}</h3>
                {socialIcon && (
                  <div className="mb-3 flex flex-col justify-center items-center">
                    {socialIcon}
                  </div>
                )}
                <p className="text-[#FFFFFF] flex flex-col text-center justify-center items-center">{socialText}</p>
              </div>
            </div>
          </div>

          
        </div>

        {/* TARGET AUDIENCE */}
        <div className="mt-20 flex flex-col gap-10 p-8">
          <h4 className="text-md sm:text-lg text-[#1B3AD3] font-bold sm:text-left">
            Identify the Target Audience
          </h4>

          {/* User needs and persona */}
          <div className="flex flex-col md:flex-row gap-6">
            <h3 className="w-90 text-md font-bold">
                User needs
            </h3>
            <p className="text-sm sm:text-base text-justify w-full md:pl-8">
                {userneeds}
            </p>
          </div>
          <div className="w-full flex flex-col gap-6">
            <h3 className="w-90 text-md font-bold">
                Persona
            </h3>
            <div className="w-full">
              <div className="flex justify-center items-center w-full">
                <PersonasSection />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

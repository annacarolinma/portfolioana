import ScrollReveal from "../animations/scrollReveal";

export type ResearchChart = {
  readonly value: number;
  readonly label: React.ReactNode;
};

type ResearchProps = {
  ResearchText: React.ReactNode;
  Definition: React.ReactNode;
  Symptons?: React.ReactNode;
  types?: React.ReactNode;
  dailylife?: React.ReactNode;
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
}: ResearchProps) {

  const isOrbsLayout = !Symptons && !types && !dailylife;

  return (
    <>
      <div className="w-full text-white px-4 py-6 mb-8">

        {/* TITLE + TEXT */}
        <ScrollReveal>
          <div className="w-full flex max-w-7xl flex-col items-center justify-center gap-4">
            <h2 className="text-2xl sm:text-4xl font-bold w-full text-center">
              1. Research
            </h2>

            <p className="text-sm sm:text-base sm:text-justify p-8 w-full">
              {ResearchText}
            </p>
          </div>
        </ScrollReveal>

        {/* INSIGHTS */}
        <ScrollReveal delay={300}>
          <div className="mt-10 flex flex-col lg:flex-row gap-12 p-8 items-center justify-center">

            {/* LEFT — TEXT */}
            <div
              className={`flex flex-col w-full ${
                isOrbsLayout ? "w-full max-w-7xl" : " max-w-3xl"
              }`}
            >

              <h4 className="text-md sm:text-lg text-[#1B3AD3] font-bold">
                Insights
              </h4>

              <p className="pt-4 text-sm font-bold italic">
                Definition
              </p>

              <div className="text-sm sm:text-base sm:text-justify pt-4">
                {Definition}
              </div>

              {Symptons && (
                <>
                  <p className="pt-6 text-sm">
                    Common symptoms in children include:
                  </p>

                  <div className="text-sm sm:text-base pt-2">
                    {Symptons}
                  </div>
                </>
              )}


              {types && (
                <>
                  <p className="pt-6 text-sm">
                    Types of ADHD
                  </p>

                  <div className="text-sm sm:text-base pt-2">
                    {types}
                  </div>
                </>
              )}


              {dailylife && (
                <>
                  <p className="pt-6 text-sm">
                    Daily Life Impacts
                  </p>

                  <div className="text-sm sm:text-base pt-2">
                    {dailylife}
                  </div>
                </>
              )}

            </div>

            {/* RIGHT — INFO CARDS */}
            {charts && (
              <div className="flex flex-col items-center justify-center gap-6 w-full lg:w-1/2 max-w-md">
                <ScrollReveal delay={400}>
                  <div className="w-full p-6 rounded-2xl text-sm bg-white/20 backdrop-blur-xl border border-white/30 shadow-lg">
                    • {charts[0]?.label}
                  </div>
                </ScrollReveal>

                <ScrollReveal delay={500}>
                  <div className="w-full p-6 rounded-2xl text-sm bg-white/20 backdrop-blur-xl border border-white/30 shadow-lg">
                    • {charts[1]?.label}
                  </div>
                </ScrollReveal>
              </div>
            )}
          </div>
        </ScrollReveal>

        {/* SOURCES */}
        <ScrollReveal delay={400}>
          <div className="mt-20 mb-6 w-full flex justify-center">
            <div className="w-full max-w-7xl flex flex-col sm:flex-row gap-12 px-8 text-sm text-center sm:text-left">
              <p>{firstSource}</p>
              <p>{secondSource}</p>
            </div>
          </div>
        </ScrollReveal>

        {/* PAIN POINTS */}
        <div className="mt-4 w-full max-w-7XDXCsdxsxl flex justify-center ">
          <div className="w-full max-w-7xl flex flex-col gap-10 px-8">

            <ScrollReveal>
              <h4 className="text-md sm:text-lg text-[#1B3AD3] font-bold">
                Pain Points
              </h4>
            </ScrollReveal>

            <div className="flex flex-col md:flex-row w-full items-center justify-center gap-10">

              {/* Cognitive */}
              <ScrollReveal delay={400}>
                <div className="relative h-80 md:h-98 w-full max-w-xs">
                  <div className="gap-6 h-full p-6 text-center rounded-4xl text-sm flex flex-col justify-center items-center bg-[#1B1E23] backdrop-blur-xl border border-white/80 shadow-lg">
                    <h3 className="font-bold text-white">{cognitiveTitle}</h3>
                    {cognitiveIcon && <div>{cognitiveIcon}</div>}
                    <p className="text-white text-center">{cognitiveText}</p>
                  </div>
                </div>
              </ScrollReveal>

              {/* Emotional */}
              <ScrollReveal delay={600}>
                <div className="relative h-80 md:h-98 w-full max-w-xs">
                  <div className="gap-6 h-full p-6 rounded-4xl text-center text-sm flex flex-col justify-center items-center bg-[#1B1E23] backdrop-blur-xl border border-white/80 shadow-lg">
                    <h3 className="font-bold text-white">{emotionalTitle}</h3>
                    {emotionalIcon && <div>{emotionalIcon}</div>}
                    <p className="text-white text-center">{emotionalText}</p>
                  </div>
                </div>
              </ScrollReveal>

              {/* Social */}
              <ScrollReveal delay={800}>
                <div className="relative h-80 md:h-98 w-full max-w-xs">
                  <div className="gap-6 h-full p-6 rounded-4xl text-center text-sm flex flex-col justify-center items-center bg-[#1B1E23] backdrop-blur-xl border border-white/80 shadow-lg">
                    <h3 className="font-bold text-white">{socialTitle}</h3>
                    {socialIcon && <div>{socialIcon}</div>}
                    <p className="text-white text-center">{socialText}</p>
                  </div>
                </div>
              </ScrollReveal>

            </div>
          </div>
        </div>
      </div>
    </>
  );
}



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
}: ResearchProps) {
  return (
    <>
      {/* TOP OVERVIEW */}
      <div className="w-full text-white px-4 py-6 mb-8">

        {/* TITLE + TEXT */}
        <div className="w-full flex flex-col items-center justify-center gap-4">
          <h2 className="text-2xl flex items-center justify-center sm:text-4xl font-bold w-full">
            1. Research
          </h2>

          <p className="text-sm sm:text-base text-justify items-center justify-center p-8 w-full sm:w-3/4">
            {ResearchText}
          </p>
        </div>

        {/* INSIGHTS */}
        <div className="mt-10 flex flex-col lg:flex-row gap-12 p-8 sm:w-full items-center justify-center">

          {/* LEFT — TEXT */}
          <div className="flex flex-col w-full lg:w-1/2 max-w-3xl">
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

          {/* RIGHT — INFO CARDS */}
          {charts && (
            <div className="flex flex-col items-center justify-center gap-6 w-full lg:w-1/2 max-w-md">
              
              {/* Card 1 */}
              <div className="w-full p-6 rounded-2xl text-sm bg-white/20 backdrop-blur-xl border border-white/30 shadow-lg">
                • {charts[0]?.label}
              </div>

              {/* Card 2 */}
              <div className="w-full p-6 rounded-2xl text-sm bg-white/20 backdrop-blur-xl border border-white/30 shadow-lg">
                • {charts[1]?.label}
              </div>

            </div>
          )}
        </div>
        {/* SOURCES */}
        <div className="mt-20 w-full flex justify-center">
          <div className="w-full max-w-7xl flex flex-col sm:flex-row gap-12 px-8 text-sm text-center sm:text-left">
            <p>{firstSource}</p>
            <p>{secondSource}</p>
          </div>
        </div>


        {/* PAIN POINTS */}
        <div className="mt-20 w-full flex justify-center">
          <div className=" w-full max-w-7xl flex flex-col gap-10 px-8">

            <h4 className="text-md sm:text-lg text-[#1B3AD3] font-bold">
              Pain Points
            </h4>

            <div className="flex flex-col md:flex-row w-full items-center justify-center gap-10">

              {/* Cognitive */}
              <div className="relative h-80 md:h-98 w-full max-w-xs ">
                
                <div className="gap-6 relative h-76 md:h-98 p-6 rounded-4xl text-sm flex flex-col translate-y-10 justify-center items-center bg-[#1B1E23] backdrop-blur-xl border-1 border-white/80 shadow-lg">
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
                
                <div className="gap-6 relative md:h-98 h-76 p-6 rounded-4xl text-sm flex flex-col translate-y-10 justify-center items-center bg-[#1B1E23] backdrop-blur-xl border-1 border-white/80 shadow-lg">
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
                
                <div className="gap-6 relative md:h-98 h-76 p-6 rounded-4xl text-sm flex flex-col translate-y-10 justify-center items-center bg-[#1B1E23] backdrop-blur-xl border-1 border-white/80 shadow-lg">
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
        </div>
      </div>
    </>
  );
}

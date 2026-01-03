
type ResearchProps = {
  ResearchText: React.ReactNode;
  Definition: React.ReactNode;
  Symptons: React.ReactNode;
  types: React.ReactNode;
  dailylife: React.ReactNode;
  firstSource?: React.ReactNode;
  secondSource?: React.ReactNode;
};

export default function Research({
  ResearchText,
  Definition,
  Symptons,
  types,
  dailylife,
  firstSource,
secondSource,
}: ResearchProps) {
  return (
    <section className="w-full h-full">

        {/* TOP OVERVIEW */}
        <div className="w-full bg-gray-100 text-[#1B1E23] px-2 py-2 sm:px-16 sm:py-16">
            <div className="pl-12 pr-12 p-6 flex flex-col justify-start items-center gap-4 w-full">

                <div className="flex flex-col gap-2">
                    <h2 className="text-3xl sm:text-4xl font-bold w-full">
                        1. Research
                    </h2>

                    <p className="text-sm sm:text-base text-justify pt-4 w-full md:w-1/2 ">
                        {ResearchText}
                    </p>
                </div>
            </div>
            {/* INSIGHTS */}
            <div className="pl-12 pr-12 p-6 w-full">

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 w-full items-start">

                {/* LEFT — TEXT */}
                <div className="flex flex-col w-full">
                <h4 className="text-md sm:text-lg text-[#1B3AD3] font-bold">
                    Insights
                </h4>

                <p className="pt-2 text-sm font-bold italic">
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
                <div className="flex flex-col gap-12">

                {/* Chart 1 */}
                <div className="flex items-center gap-6">
                    <div className="relative w-32 h-32 shrink-0">
                    <svg width="128" height="128">
                        <circle cx="64" cy="64" r="50" stroke="#1E2230" strokeWidth="14" fill="none" />
                        <circle
                        cx="64"
                        cy="64"
                        r="50"
                        stroke="#1B3AD3"
                        strokeWidth="14"
                        fill="none"
                        strokeDasharray="314"
                        strokeDashoffset="293"
                        strokeLinecap="round"
                        transform="rotate(-90 64 64)"
                        />
                    </svg>

                    <span className="absolute -top-2 right-0 bg-black text-white text-xs px-2 py-1 rounded-full">
                        6,5%
                    </span>
                    <span className="absolute bottom-2 left-0 bg-black text-white text-xs px-2 py-1 rounded-full">
                        93,5%
                    </span>
                    </div>

                    <div className="relative">
                    <div className="bg-gradient-to-r from-[#EEF1FF] to-[#8A9CFF] p-6 rounded-2xl max-w-xs text-sm">
                        • Around 5%–8% of the global population is diagnosed with ADHD, roughly 400 million people. (World)
                    </div>
                    <div className="absolute inset-0 translate-x-3 translate-y-3 bg-[#1B3AD3] rounded-2xl -z-10" />
                    </div>
                </div>

                {/* Chart 2 */}
                <div className="flex items-center gap-6">
                    <div className="relative w-32 h-32 shrink-0">
                    <svg width="128" height="128">
                        <circle cx="64" cy="64" r="50" stroke="#1E2230" strokeWidth="14" fill="none" />
                        <circle
                        cx="64"
                        cy="64"
                        r="50"
                        stroke="#1B3AD3"
                        strokeWidth="14"
                        fill="none"
                        strokeDasharray="314"
                        strokeDashoffset="290"
                        strokeLinecap="round"
                        transform="rotate(-90 64 64)"
                        />
                    </svg>

                    <span className="absolute -top-2 right-0 bg-black text-white text-xs px-2 py-1 rounded-full">
                        7,6%
                    </span>
                    <span className="absolute bottom-2 left-0 bg-black text-white text-xs px-2 py-1 rounded-full">
                        92,4%
                    </span>
                    </div>

                    <div className="relative">
                    <div className="bg-gradient-to-r from-[#EEF1FF] to-[#8A9CFF] p-6 rounded-2xl max-w-xs text-sm">
                        • 7.6% of children and adolescents aged 6–17 are diagnosed with ADHD. (Brazil)
                    </div>
                    <div className="absolute inset-0 translate-x-3 translate-y-3 bg-[#1B3AD3] rounded-2xl -z-10" />
                    </div>
                </div>

                </div>

            </div>
            </div>

            {/* SOURCES */}
            <div className="pt-10 pl-12 pr-12 flex flex-col sm:flex-row gap-10 text-sm">
                <p>{firstSource}</p>
                <p>{secondSource}</p>
            </div>

        </div>
    </section>
  );
}

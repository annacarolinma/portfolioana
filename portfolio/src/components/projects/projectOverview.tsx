type ProjectOverviewProps = {
  goal: React.ReactNode;
  thechallenge: React.ReactNode;
  overviewTitle: string;
  overviewText: React.ReactNode;
};

export default function ProjectOverview({
  goal,
  thechallenge,
  overviewTitle,
  overviewText,
}: ProjectOverviewProps) {
  return (
    <section className="w-full h-full">
      
        {/* TOP OVERVIEW */}
        <div className="w-full bg-gray-900 text-white px-2 py-2 sm:px-16 sm:py-16">
            <div className="w-full pl-16 pr-16 p-6 flex flex-col md:flex-row justify-start items-center gap-4">

                <div className="flex flex-col md:flex-row gap-4">
                    <h2 className="text-3xl sm:text-4xl font-bold w-90">
                        {overviewTitle}
                    </h2>

                    <p className="text-sm sm:text-base sm:text-justify w-full">
                        {overviewText}
                    </p>
                </div>
                
            </div>
        </div>

        {/* BOTTOM SECTIONS */}
        <div className="w-full bg-gray-100 px-2 py-12 sm:px-16">

            <div className="w-full flex flex-col pl-16 pr-16 p-4 gap-8 justify-start items-center">
                {/* Challenge */}
                <div className="flex flex-col md:flex-row">
                    <h3 className="text-xl font-bold w-90">
                        Challenge
                    </h3>
                    <p className="text-sm sm:text-base text-justify w-full">
                        {thechallenge}
                    </p>
                </div>

                {/* Goal */}
                <div className="flex flex-col md:flex-row">
                    <h3 className="text-xl font-bold w-90">
                        Goal
                    </h3>
                    <p className="text-sm sm:text-base text-justify w-full">
                        {goal}
                    </p>
                </div>
            </div>
        </div>
    </section>
  );
}

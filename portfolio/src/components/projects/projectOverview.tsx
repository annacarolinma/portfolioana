
import ScrollReveal from "../animations/scrollReveal";

type ProjectOverviewProps = {
  goal: React.ReactNode;
  thechallenge: React.ReactNode;
};

export default function ProjectOverview({
  goal,
  thechallenge,
}: ProjectOverviewProps) {
  return (
    <section className=" w-full flex items-center justify-center h-full pt-8">

        {/* BOTTOM SECTIONS */}
        <div className="w-full sm:w-5/6 flex items-center justify-center px-2 py-8">

            <div className="sm:w-5/6 flex flex-col md:flex-row gap-12 justify-center items-center">
                {/* Challenge */}
                <ScrollReveal delay={200}>
                    <div className="w-full sm:w-5/6 flex flex-col gap-2">
                        <h3 className="text-xl font-bold w-full md:w-90">
                            Challenge
                        </h3>
                        <p className="text-sm sm:text-base text-justify w-full">
                            {thechallenge}
                        </p>
                    </div>
                </ScrollReveal>


                {/* Goal */}
                <ScrollReveal delay={300}>
                    <div className="w-full sm:w-5/6 flex-col flex md:flex-col gap-2">
                        <h3 className="text-xl font-bold w-90">
                            Goal
                        </h3>
                        <p className="text-sm sm:text-base text-justify w-full">
                            {goal}
                        </p>
                    </div>
                </ScrollReveal>
                
            </div>
        </div>
    </section>
  );
}

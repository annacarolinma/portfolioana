import { useState } from "react";
import GoalsCard from "./starfocus/goalsCard";


type IdeationGoal = {
  title: string;
  content: React.ReactNode;
};

type IdeationProps = {
    Ideationtext: React.ReactNode;
    projectGoals: React.ReactNode;
    goals: readonly IdeationGoal[];
    userFlows: readonly UserFlow[];
    prototypeLow?: readonly PrototypeLow[];
};

type UserFlow = {
  title: string;
  image: string;
};

type PrototypeLow = {
  title: string;
  image: string;
};

export default function Ideation({
  Ideationtext,
  projectGoals,
  goals,
  userFlows,
  prototypeLow
}: IdeationProps) {
    const [zoomImage, setZoomImage] = useState<string | null>(null);
  return (
    <div className="w-full text-[#1B1E23] max-w-[100vw] overflow-x-hidden px-4 py-12 md:p-18 box-border ">

      {/* Title + text */}
      <div className="w-full flex flex-col items-start gap-4">
        <h2 className="text-2xl sm:text-4xl font-bold">
          2. Ideation
        </h2>

        <p className="text-sm sm:text-base text-justify p-8 w-full lg:w-3/5">
          {Ideationtext}
        </p>
      </div>

      {/* Project goals */}
        <div className="flex flex-col w-full p-8 gap-6">
            {/* Project goals */}
            <div className="w-full lg:w-3/5">
                <h4 className="text-md sm:text-lg text-[#1B3AD3] font-bold">
                    Project Goals
                </h4>
                <p>{projectGoals}</p>
            </div>

            {/* cards project goals */}
            <div className="flex flex-col justify-center items-center lg:flex-row lg:justify-end lg:items-end gap-6 mt-6">
                {goals.map((goal) => (
                    <GoalsCard
                    key={goal.title}
                    title={goal.title}
                    content={goal.content}
                    />
                ))}
            </div>

            {/* Userflow */}
            <div className="w-full flex flex-col gap-6 items-start">
                <h4 className="text-md sm:text-lg text-[#1B3AD3] font-bold">
                    User flow
                </h4>

                {userFlows.map((flow) => (
                    <div key={flow.title} className="flex flex-col gap-4 w-full">
                        <h3 className="text-md font-bold">{flow.title}</h3>
                        <div  className="flex flex-col justify-start items-start">
                            <img
                            src={flow.image}
                            alt={flow.title}
                            className="rounded-2xl w-full cursor-zoom-in sm:p-32"
                            onClick={() => setZoomImage(flow.image)}
                            />
                        </div>
                       
                    </div>
                ))}
            </div>
            <div className="w-full flex flex-col items-start">
                <h4 className="text-md sm:text-lg text-[#1B3AD3] font-bold">
                    Low-Fidelity Wireframes
                </h4>

                {prototypeLow && (
                    <div className="bg-amber-200 mt-8 w-full overflow-x-auto flex gap-6 snap-x snap-mandatory">
                        {prototypeLow.map((item) => (
                            <div
                                key={item.title}
                                className="bg-[#1B1E23] w-3/5 sm:w-full rounded-2xl flex-shrink-0 cursor-zoom-in snap-start flex flex-col items-start p-4"
                                >
                                {/* Título acima da imagem */}
                                <h4 className="text-white font-bold mb-2">{item.title}</h4>

                                <img
                                    src={item.image}
                                    alt={item.title}
                                    className="w-full "
                                    onClick={() => setZoomImage(item.image)}
                                />
                            </div>
                        ))}
                    </div>
                )}
            </div>

        </div>

        {/* modal for zoom */}
        {zoomImage && (
            <div
                className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
                onClick={() => setZoomImage(null)}
                >
                <img
                src={zoomImage}
                alt="Zoomed user flow"
                className="max-w-full max-h-full cursor-zoom-out"
                />
            </div>
        )}
    </div>
  );
}

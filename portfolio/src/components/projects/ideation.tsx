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
};

type UserFlow = {
  title: string;
  image: string;
};



export default function Ideation({
  Ideationtext,
  projectGoals,
  goals,
  userFlows,
 
}: IdeationProps) {
    const [zoomImage, setZoomImage] = useState<string | null>(null);
  return (
    <div className="w-full text-white px-4 py-6 mt-12">

      {/* Title + text */}
      <div className="w-full flex flex-col items-center justify-center gap-4">
          <h2 className="text-2xl flex items-center justify-center sm:text-4xl font-bold w-full">
            2. Ideation
          </h2>

          <p className="text-sm sm:text-base text-justify items-center justify-center p-8 w-full sm:w-3/4">
            {Ideationtext}
          </p>
        </div>

      

      {/* Project goals */}
        <div className="flex flex-col w-full p-8 gap-6 mt-2 sm:w-full items-center justify-center">
            {/* Project goals */}
            <div className="w-full flex flex-col lg:w-5/6 max-w-7xl">
                <h4 className="text-md sm:text-lg text-white font-bold">
                    Project Goals
                </h4>
                <p className="text-justify">{projectGoals}</p>
            </div>

            {/* cards project goals */}
            <div className="flex flex-col justify-center items-center lg:flex-row lg:justify-end lg:items-end gap-6 mt-12">
                {goals.map((goal) => (
                    <GoalsCard
                    key={goal.title}
                    title={goal.title}
                    content={goal.content}
                    />
                ))}
            </div>

            {/* Userflow */}
            <div className="w-full flex flex-col gap-6 items-start lg:w-5/6 max-w-7xl mt-16">
                <h4 className="text-md sm:text-lg text-white font-bold">
                    User flow
                </h4>

                {userFlows.map((flow) => (
                    <div key={flow.title} className="flex flex-col gap-2 w-full">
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

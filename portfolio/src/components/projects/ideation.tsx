import { useState } from "react";
import GoalsCard from "./starfocus/goalsCard";
import ScrollReveal from "../animations/scrollReveal";

type IdeationGoal = {
  title: string;
  content: React.ReactNode;
};

type UserFlow = {
  title: string;
  image: string;
};

type IdeationProps = {
  Ideationtext: React.ReactNode;
  projectGoals: React.ReactNode;
  goals: readonly IdeationGoal[];
  userFlows: readonly UserFlow[];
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
      <ScrollReveal>
        <div className="w-full flex flex-col items-center justify-center gap-4">
          <h2 className="text-2xl sm:text-4xl font-bold">
            2. Ideation
          </h2>

          <p className="text-sm sm:text-base flex items-center justify-center sm:text-justify p-10 sm:p-8 w-full md:w-3/4">
            {Ideationtext}
          </p>
        </div>
      </ScrollReveal>

      {/* Project goals */}
    <ScrollReveal delay={300}>
        <div className="flex flex-col w-full sm:p-8 gap-6 mt-2 items-center justify-center">

        <div className="w-full flex flex-col p-8 sm:p-8 lg:w-5/6 max-w-7xl">
            <h4 className="text-md sm:text-lg font-bold">
            Project Goals
            </h4>
            <p className="sm:text-justify">{projectGoals}</p>
        </div>

        {/* cards project goals */}
        <div className="flex flex-col w-full justify-center items-center lg:flex-row gap-6 mt-12">
            {goals.map((goal, index) => (
            <ScrollReveal key={goal.title} delay={index * 120}>
                <GoalsCard
                title={goal.title}
                content={goal.content}
                />
            </ScrollReveal>
            ))}
        </div>
        </div>
    </ScrollReveal>

      {/* Userflow */}
      <div className="w-full flex flex-col gap-6 items-start p-6 sm:p-2 lg:w-5/6 max-w-7xl mt-16 mx-auto">
        <ScrollReveal delay={400}>
          <h4 className="text-md sm:text-lg font-bold">
            User flow
          </h4>
        </ScrollReveal>

        {userFlows.map((flow, index) => (
          <ScrollReveal key={flow.title} delay={index * 200}>
            <div className="flex flex-col gap-2 w-full">
              <h3 className="text-md font-bold">{flow.title}</h3>

              <div className="flex justify-start items-start">
                <img
                  src={flow.image}
                  alt={flow.title}
                  className="rounded-2xl w-full cursor-zoom-in sm:p-32"
                  onClick={() => setZoomImage(flow.image)}
                />
              </div>
            </div>
          </ScrollReveal>
        ))}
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

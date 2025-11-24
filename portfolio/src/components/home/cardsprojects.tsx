import BraceBlue from "../../assets/svg/braceblue.tsx";
import ProjectCard from "./projectCard";
import starfocusui from "../../assets/images/starfocusui.png";
import orbsui from "../../assets/images/orbsui.png";
import auroraui from "../../assets/images/auroraui.png";


import "../../App.css"; 

export default function CardsProject() {
  return (
    <div className="w-full min-h-90 mt-6 flex flex-col justify-center items-start" >
        <div className="w-full flex flex-col justify-between items-start p-8">
            {/* Title */}
            <div className="flex flex-row justify-start items-start ">
                <BraceBlue/>
                <h1 className="text-xl sm:text-3xl pb-6">Projects</h1>
            </div>
            {/* Div projects */}
            <div className=" w-64 sm:w-full overflow-x-auto scrollbar-hide p-2 h-full pt-4">
                <div className="flex gap-10 snap-x snap-mandatory w-max mx-auto lg:justify-center">
                    <div className="snap-center">
                    <ProjectCard
                        image={starfocusui}
                        title="Starfocus"
                        description="Focus and organization app for kids with ADHD."
                    />
                    </div>

                    <div className="snap-center">
                    <ProjectCard
                        image={orbsui}
                        title="Orbs"
                        description="Personal Finance Management App."
                    />
                    </div>

                    <div className="snap-center">
                    <ProjectCard
                        image={auroraui}
                        title="Aurora"
                        description="Load more projects..."
                    />
                    </div>
                </div>
            </div>
        </div>
    </div>
  );
}

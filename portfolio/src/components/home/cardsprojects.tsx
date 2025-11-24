import BraceBlue from "../../assets/svg/braceblue.tsx";
import ProjectCard from "./projectCard";
import starfocusui from "../../assets/images/starfocusui.png";
import orbsui from "../../assets/images/orbsui.png";
import auroraui from "../../assets/images/auroraui.png";


import "../../App.css"; 

export default function CardsProject() {
  return (
    <div className="w-full min-h-90 mt-6 p-12 flex flex-col justify-around items-start" >
        <div className="w-full flex flex-col justify-around items-start">
            {/* Title */}
            <div className="flex flex-row justify-start items-center">
                <BraceBlue/>
                <h1 className="text-xl sm:text-3xl">Projects</h1>
            </div>
            {/* Div projects */}
            <div className="w-80 sm:w-full overflow-x-auto scrollbar-hide p-4 h-full flex flex-row justify-around items-start">
                <div className="flex gap-6 snap-x snap-mandatory px-2">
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

import BraceBlue from "../../assets/svg/braceblue.tsx";
import ProjectCard from "./projectCard";
import starfocusui from "../../assets/images/starfocusui.png";
import orbsui from "../../assets/images/orbsui.png";


import "../../App.css"; 

export default function CardsProject() {
  return (
    <div className="w-full min-h-90 bg-amber-200 mt-6 pl-10 pr-10 pt-6 flex flex-col justify-start items-start" >
       {/* Title */}
       <div className="flex flex-row justify-start items-center">
            <BraceBlue/>
            <h1 className="text-xl sm:text-2xl">Projects</h1>
       </div>
        {/* Div projects */}
        <div className="w-full overflow-x-auto scrollbar-hide py-12 px-6">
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
                    image={orbsui}
                    title="Aurora"
                    description="Load more projects..."
                />
                </div>
            </div>
        </div>

    </div>
  );
}

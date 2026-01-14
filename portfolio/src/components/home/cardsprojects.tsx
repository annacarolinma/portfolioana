
import ProjectCard from "./projectCard";
import starfocusui from "../../assets/images/starfocusui.png";
import orbsui from "../../assets/images/orbsui.png";
import auroraui from "../../assets/images/auroraui.png";

import "../../App.css"; 

export default function CardsProject() {
  return (
    <div className="w-full h-full mt-6 flex flex-col justify-center items-center" >
         {/* Title */}
        <div className="flex flex-col justify-center items-center gap-4">
            <p className="text-sm border-2 text-[#656570] font-bold border-[#656570] rounded-full p-1 pl-4 pr-4">Case studies</p>
            <h1 className="text-xl sm:text-3xl pb-2 font-bold text-[#D211EC]">My projects</h1>
        </div>
        <div className="w-full flex flex-col justify-between items-center sm:items-start p-4">
           
            {/* Div projects */}
            <div className="w-84 flex flex-col justify-start sm:w-full overflow-x-auto scrollbar-hide p-6 h-full pt-4">
                <div className="flex gap-10 snap-x snap-mandatory w-max mx-auto lg:justify-center">
                    <div className="snap-center">
                    <ProjectCard
                        image={starfocusui}
                        title="Starfocus"
                        description="Focus and organization app for kids with ADHD."
                        link="/starfocus"
                    />
                    </div>

                    <div className="snap-center">
                    <ProjectCard
                        image={orbsui}
                        title="Orbs"
                        description="Personal Finance Management App."
                        link="/orbs"
                    />
                    </div>

                    <div className="snap-center">
                    <ProjectCard
                        image={auroraui}
                        title="Aurora"
                        description="Load more projects..."
                        link="/aurora"
                    />
                    </div>
                </div>
            </div>
        </div>
    </div>
  );
}

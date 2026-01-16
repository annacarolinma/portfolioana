
import ProjectCard from "./projectCard";
import starfocusui from "../../assets/images/starfocusui.png";
import orbsui from "../../assets/images/orbsui.png";
import auroraui from "../../assets/images/auroraui.png";
import ScrollReveal from "../animations/scrollReveal";

import "../../App.css"; 

export default function CardsProject() {
  return (
    <div className="w-full h-full mt-6 flex flex-col items-center">
      {/* Title */}
      <div className="flex flex-col items-center gap-4">
        <p className="text-sm border-2 text-[#656570] font-bold border-[#656570] rounded-full px-4 py-1">
          Case studies
        </p>
        <h1 className="text-xl sm:text-3xl pb-2 font-bold text-[#D211EC]">
          My projects
        </h1>
      </div>

      {/* Projects */}
      <div className="w-full flex flex-col gap-8 p-6 max-w-5xl">
        <ScrollReveal delay={260}>
            <ProjectCard
            image={starfocusui}
            title="Starfocus"
            description="Focus and organization app for kids with ADHD."
            technologies={["Kotlin", "Java", "Firebase", "Figma", "Illustrator"]}
            link="/starfocus"
            />
        </ScrollReveal>
        
        <ScrollReveal delay={260}>
            <ProjectCard
            image={orbsui}
            title="Orbs"
            description="Personal finance management app."
            technologies={["Next.js", "Node.js", "Prisma", "Supabase", "PostgreSQL", "Tailwind", "Figma"]}
            link="/orbs"
            />
        </ScrollReveal>

        <ScrollReveal delay={260}>
            <ProjectCard
            image={auroraui}
            title="Aurora"
            description="Load more projects..."
            technologies={["React", "Firebase", "Next.js", "Node.js", "Figma", "Tailwind"]}
            link="/aurora"
            />
        </ScrollReveal>
      </div>
    </div>
  );
}

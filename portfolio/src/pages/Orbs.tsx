import ProjectCover from "../components/projects/cover";
import coverorbs from "../assets/images/coverorbs.svg";
import ProjectOverview from "../components/projects/projectOverview";
import Steps from "../components/projects/steps";
import { useLayoutEffect, useRef } from "react";
import Research from "../components/projects/research";
import { researchData } from "../data/orbs/research";
import { ideationData } from "../data/orbs/ideation";
import Ideation from "../components/projects/ideation";
import { ideationGoals } from "../data/orbs/ideationGoals";
import Prototypes from "../components/projects/prototypes";
import { prototypesData } from "../data/orbs/prototypes";
import Conclusion from "../components/projects/conclusion";
import { conclusionData } from "../data/orbs/conclusion";
import { challengesData } from "../data/orbs/larningchalenge";
import Learning from "../components/projects/learning";

export default function OrbsPage() {
  const researchRef = useRef<HTMLDivElement>(null);
  const ideationRef = useRef<HTMLDivElement>(null);
  const prototypeRef = useRef<HTMLDivElement>(null);
  const conclusionRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    window.scrollTo(0, 0);

    requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
  }, []);


  return (
    <div className="w-full min-h-screen flex flex-col items-center p-6 md:p-12">

      
      <ProjectCover
        title="Orbs"
        subtitle="study case:"
        categories={[
          "Academic",
          "UI/UX design",
          "Web",
          "Prisma",
          "Next.js",
          "React",
          "Tailwind",
          "Figma",
        ]}
        description={
          <>
            The app was developed as a fifth-semester Software Engineering project at PUC Campinas. It focuses on helping 
            young people manage personal finances through an intuitive interface, AI-driven tips, and educational content. 
            Orbs represents a balanced financial “orbit,” where expenses, goals, and income are organized around financial control.
          </>
        }
        images={[coverorbs]}
        repoUrl="https://github.com/Luyzao/Orbs-FrontEnd"
      />
    



      <div className="w-full max-w-7xl my-12 flex justify-center">
        <div className="w-full h-px bg-white/30 shadow-[0_0_12px_rgba(255,255,255,0.25)]" />
      </div>

     
      <ProjectOverview
        thechallenge={
          <>
            The main challenge was simplifying complex financial concepts into an intuitive and engaging experience 
            for young users, while integrating AI in a clear and useful way to provide personalized financial guidance.
          </>
        }
        goal={
          <>
            The primary goal of the app is to help young users achieve financial balance by organizing expenses, 
            income, and goals, supported by AI-driven guidance and educational content.
          </>
        }
      />


      <Steps
        onStepChange={(step) => {
          const map = {
            1: researchRef,
            2: ideationRef,
            3: prototypeRef,
            4: conclusionRef,
          };

          map[step as keyof typeof map]?.current?.scrollIntoView({
            behavior: "smooth",
            block: "start",
          });
        }}
      />

      <div ref={researchRef}>
       
        <Research 
          ResearchText={researchData.intro} 
          Definition={researchData.definition} 
          cognitiveTitle={researchData.painPoints[0].title} 
          cognitiveText={researchData.painPoints[0].text} 
          cognitiveIcon={researchData.painPoints[0].icon} 
          emotionalTitle={researchData.painPoints[1].title} 
          emotionalText={researchData.painPoints[1].text} 
          emotionalIcon={researchData.painPoints[1].icon} 
          socialTitle={researchData.painPoints[2].title} 
          socialText={researchData.painPoints[2].text} 
          socialIcon={researchData.painPoints[2].icon} 
        />
      
      </div>

      <div className="w-full max-w-7xl my-16 flex justify-center">
        <div className="w-full h-px bg-white/30 shadow-[0_0_12px_rgba(255,255,255,0.25)]" />
      </div>

      <div ref={ideationRef}>
        <Ideation
          Ideationtext={ideationData.Ideationtext}
          projectGoals={ideationData.projectGoals}
          goals={ideationGoals.goals}
          userFlows={ideationData.userFlows}
        />
       
      </div>

      <div className="w-full max-w-7xl my-16 flex justify-center">
        <div className="w-full h-px bg-white/30 shadow-[0_0_12px_rgba(255,255,255,0.25)]" />
      </div>

      <div ref={prototypeRef}>
       
        <Prototypes
          Prototypetext={prototypesData.Prototypetext}
          HighFidelity={prototypesData.HighFidelity}
          images={prototypesData.images}
          demoVideo={prototypesData.demoVideo}
          designSolutions={prototypesData.designSolutions}
          variant="orbs"
        />
        
      </div>

      <div className="w-full max-w-7xl my-16 flex justify-center">
        <div className="w-full h-px bg-white/30 shadow-[0_0_12px_rgba(255,255,255,0.25)]" />
      </div>

      <div ref={conclusionRef}>
        <Conclusion Conclusiotext={conclusionData.conclusiontext} />
      </div>

      <div className="w-full max-w-7xl my-6 flex justify-center">
        <div className="w-full h-px bg-white/30 shadow-[0_0_12px_rgba(255,255,255,0.25)]" />
      </div>

      <div>
        <Learning items={challengesData} />
      </div>
    </div>
  );
}
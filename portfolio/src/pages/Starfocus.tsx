import ProjectCover from "../components/projects/cover";
import coverstarfocus from "../assets/images/coverstarfocus.svg";
import ProjectOverview from "../components/projects/projectOverview";
import Steps from "../components/projects/steps";
import { useLayoutEffect, useRef } from "react";
import Research from "../components/projects/research";
import { researchData } from "../data/starfocus/research";
import { ideationData } from "../data/starfocus/ideation";
import Ideation from "../components/projects/ideation";
import { ideationGoals } from "../data/starfocus/ideationGoals";
import Prototypes from "../components/projects/prototypes";
import { prototypesData } from "../data/starfocus/prototypes";
import Conclusion from "../components/projects/conclusion";
import { conclusionData } from "../data/starfocus/conclusion";
import { challengesData } from "../data/starfocus/larningchalenge";
import Learning from "../components/projects/learning";

export default function StarfocusPage() {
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
        title="Starfocus"
        subtitle="study case:"
        categories={[
          "Academic",
          "UI/UX design",
          "Mobile",
          "Android Studio",
          "Firebase",
          "Kotlin",
          "Java",
          "Figma",
          "Adobe Illustrator",
        ]}
        description={
          <>
            A gamified mobile app designed to <em>help children with ADHD</em>{" "}
            stay organized and focused through interactive tasks and rewards.
            Developed as a university project combining UI/UX design and
            full-stack development.
          </>
        }
        images={[coverstarfocus]}
        
        repoUrl="https://github.com/PI4-T1/StarFocus"
      />
    



      <div className="w-full max-w-7xl my-12 flex justify-center">
        <div className="w-full h-px bg-white/30 shadow-[0_0_12px_rgba(255,255,255,0.25)]" />
      </div>

     
      <ProjectOverview
        thechallenge={
          <>
            The main challenge was to create a digital solution that truly
            engages children with ADHD, helping them stay focused and organized
            despite common difficulties such as distraction and lack of
            routine.
          </>
        }
        goal={
          <>
            The primary goal was interactive immersion to provide children
            with ADHD a playful and engaging experience that motivates them to
            complete everyday tasks.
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
          Symptons={researchData.symptoms} 
          types={researchData.types} 
          dailylife={researchData.dailyLife} 
          charts={researchData.charts} 
          firstSource={researchData.sources.first} 
          secondSource={researchData.sources.second} 
          cognitiveTitle={researchData.painPoints[0].title} 
          cognitiveText={researchData.painPoints[0].text} 
          cognitiveIcon={researchData.painPoints[0].icon} 
          emotionalTitle={researchData.painPoints[1].title} 
          emotionalText={researchData.painPoints[1].text} 
          emotionalIcon={researchData.painPoints[1].icon} 
          socialTitle={researchData.painPoints[2].title} 
          socialText={researchData.painPoints[2].text} 
          socialIcon={researchData.painPoints[2].icon} 
          userneeds={researchData.userNeeds}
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

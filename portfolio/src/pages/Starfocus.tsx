// import Underconstructionpana from "../assets/images/Underconstructionpana.png";

import ProjectCover from "../components/projects/cover";
import { FaFigma, FaJava, FaHeart } from "react-icons/fa";
import { SiAdobeillustrator, SiKotlin } from "react-icons/si";
import loginandhomestar from "../assets/images/loginandhomestar.png"
import ProjectOverview from "../components/projects/projectOverview";
import Steps from "../components/projects/steps";
import { useRef } from "react";
import Research from "../components/projects/research";
import { MdOutlinePsychology , MdOutlineSchool  } from "react-icons/md";


export default function StarfocusPage() {

  const researchRef = useRef<HTMLDivElement>(null);
  const ideationRef = useRef<HTMLDivElement>(null);
  const prototypeRef = useRef<HTMLDivElement>(null);
  const conclusionRef = useRef<HTMLDivElement>(null);

  const tools = [
    { name: "Figma", icon: <FaFigma size={32} /> },
    { name: "Adobe Illustrator", icon: <SiAdobeillustrator size={32} /> },
    { name: "Kotlin", icon: <SiKotlin size={32} /> },
    { name: "Java", icon: <FaJava size={32} /> },
  ];

  const researchCharts = [
    {
      value: 6.5,
      label: "Around 5%–8% of the global population is diagnosed with ADHD, roughly 400 million people. (World)",
    },
    {
      value: 7.6,
      label: "7.6% of children and adolescents aged 6–17 are diagnosed with ADHD. (Brazil)",
    },
  ];


  return (
    <div className="w-full h-full items-center flex flex-col justify-center pt-10">

      <ProjectCover
          title="Starfocus"
          subtitle="study case:"
          tools={tools}
          categories={["Academic", "UI/UX design", "Mobile", "Android Studio"]}
          description={
              <>
              A gamified mobile app designed to <em>help children with ADHD</em> stay
              organized and focused through interactive tasks and rewards.
              Developed as a university project combining UI/UX design and full-stack
              development.
              </>
          }
          role="UI/UX Designer and Front-End & Back-End Developer."
          images={[loginandhomestar]}
      />
      <ProjectOverview
        overviewTitle="Project overview"
        overviewText={
            <>
            This app was developed as an academic project to address a real need
            for a specific target audience: <em className="text-[#D211EC] italic font-semibold">children with ADHD</em>. 
            It was designed to help them stay organized in an engaging and dynamic way.
            Rather than being just another task manager, the app transforms daily
            activities into a fun and rewarding experience through a gamified
            system.
            </>
        }
        thechallenge={
          <>
          The main challenge was to create a digital solution that truly engages 
          children with ADHD, helping them stay focused and organized despite common difficulties 
          such as distraction and lack of routine. Our team drew inspiration from personal experiences 
          and real stories to better understand their daily struggles and design a meaningful solution.
          </> 
        }
        goal={
          <>
          The primary goal was interactive immersion to provide children with ADHD a playful and engaging 
          experience that motivates them to complete everyday tasks with enjoyment. We aimed to combine 
          structured task management with quick rewards and positive reinforcement to build 
          consistent, productive habits.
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
          ResearchText=
          {<>
            We observed the daily routines of children with ADHD to identify challenges, pain points, and motivational factors.
            In addition, we conducted desk research, reviewing articles, studies, and existing apps to understand best practices
            in gamification, attention support, and engagement strategies. Insights on attention, impulsivity, and motivation guided
            the design of a gamified, engaging app tailored to their needs.
          </>} 
          Definition={
            <>  
            Attention Deficit Hyperactivity Disorder (ADHD) is a neurodevelopmental disorder characterized by 
            inattention, hyperactivity, and impulsivity.
            </>
          }
          Symptons={
            <ul className="list-disc pl-5 space-y-1">
              <li>Difficulty maintaining focus on long tasks</li>
              <li>Forgetting instructions or school materials</li>
              <li>Restlessness and impulsivity</li>
              <li>Difficulty following routines</li>
            </ul>
          }

          types={
            <ul className="list-disc pl-5 space-y-1">
              <li>
                <strong>Predominantly Inattentive:</strong> Difficulty maintaining attention
              </li>
              <li>
                <strong>Predominantly Hyperactive-Impulsive:</strong> Hyperactivity and impulsivity
              </li>
              <li>
                <strong>Combined Presentation:</strong> Combination of both types
              </li>
            </ul>
          }

          dailylife={
            <ul className="list-disc pl-5 space-y-1">
              <li>
                <strong>Academic:</strong> Delays and difficulty completing tasks
              </li>
              <li>
                <strong>Social:</strong> Frustration with rules and challenges interacting with peers
              </li>
              <li>
                <strong>Habits:</strong> Difficulty organizing daily activities
              </li>
            </ul>
          }

          //SOURCES ABOUT THE SEARCH
          firstSource={
          <>
            <span className="text-[#1B3AD3] font-semibold">
              Brazilian Institute Pensi. About Attention Deficit Hyperactivity Disorder (ADHD). 2023.
            </span>
            <br />
            <a
              href="https://institutopensi.org.br/falando-sobre-o-transtorno-do-deficit-de-atencao-com-hiperatividade-tdah"
              target="_blank"
              rel="noopener noreferrer"
              className="break-all hover:underline"
            >
              https://institutopensi.org.br/falando-sobre-o-transtorno-do-deficit-de-atencao-com-hiperatividade-tdah
            </a>
          </>
        }

        secondSource={
          <>
            <span className="text-[#1B3AD3] font-semibold">
              Brazilian Ministry of Health. Between 5% and 8% of the world population has ADHD. gov.br, 2022.
            </span>
            <br />
            <a
              href="https://www.gov.br/saude/pt-br/assuntos/noticias/2022/setembro/entre-5-e-8-da-populacao-mundial-apresenta-transtorno-de-deficit-de-atencao-com-hiperatividade"
              target="_blank"
              rel="noopener noreferrer"
              className="break-all hover:underline"
            >
              https://www.gov.br/saude/pt-br/assuntos/noticias/2022/setembro/entre-5-e-8-da-populacao-mundial-apresenta-transtorno-de-deficit-de-atencao-com-hiperatividade
            </a>
          </>
        }

        // CHARTS
        charts={researchCharts}

        // PAIN POINTS
        cognitiveTitle={"Cognitive challenges"}
        cognitiveText={
          <>
            Difficulty maintaining attention,impulsivity, disorganization.
          </>
        }

        emotionalTitle={"Emotional impact"}
        emotionalText={
          <>
             Low motivation, frustration, low self-esteem
          </>
        }
        socialTitle={"Social academic"}
        socialText={
          <>
             Struggles with schoolwork and peer interactions.
          </>
        }
        cognitiveIcon={<MdOutlinePsychology size={80} className="text-white/90" />}
        emotionalIcon={<FaHeart size={80} className="text-white/90" />}
        socialIcon={<MdOutlineSchool  size={80} className="text-white/90" />}
        userneeds={
          <>
            The app fosters motivation, quick rewards, guided organization, engaging interactions, 
            and a sense of belonging, while visual and auditory feedback reinforces progress and achievements.
          </>
        }
        />
      </div>

      <div ref={ideationRef}>
        {/* <IdeationSection /> */}
      </div>

      <div ref={prototypeRef}>
        {/* <PrototypesSection /> */}
      </div>

      <div ref={conclusionRef}>
        {/* <ConclusionSection /> */}
      </div>

      
    </div>

  );
}


// export default function StarfocusPage() {
//     return (
//         <div className="p-4 w-full h-full items-center flex flex-col justify-center">
//             <h1 className="text-3xl font-bold">Starfocus</h1>
//             <img 
//                 src={Underconstructionpana} 
//                 alt="Under construction" 
//                 className="h-1/2 w-1/2 object-cover rounded-lg"
//             />
//             <p className="text-2xl">Under construction.</p>
//         </div>
//     );
// }


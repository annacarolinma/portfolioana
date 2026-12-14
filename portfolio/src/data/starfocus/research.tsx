import { MdOutlinePsychology, MdOutlineSchool } from "react-icons/md";
import { FaHeart } from "react-icons/fa";

export const researchData = {
  intro: (
    <>
      We observed the daily routines of children with ADHD to identify challenges,
      pain points, and motivational factors. In addition, we conducted desk research,
      reviewing articles, studies, and existing apps to understand best practices in
      gamification, attention support, and engagement strategies. Insights on attention,
      impulsivity, and motivation guided the design of a gamified, engaging app tailored
      to their needs.
    </>
  ),

  definition: (
    <>
      Attention Deficit Hyperactivity Disorder (ADHD) is a neurodevelopmental disorder
      characterized by inattention, hyperactivity, and impulsivity.
    </>
  ),

  symptoms: (
    <ul className="list-disc pl-5 space-y-1">
      <li>Difficulty maintaining focus on long tasks</li>
      <li>Forgetting instructions or school materials</li>
      <li>Restlessness and impulsivity</li>
      <li>Difficulty following routines</li>
    </ul>
  ),

  types: (
    <ul className="list-disc pl-5 space-y-1">
      <li><strong>Predominantly Inattentive:</strong> Difficulty maintaining attention</li>
      <li><strong>Predominantly Hyperactive-Impulsive:</strong> Hyperactivity and impulsivity</li>
      <li><strong>Combined Presentation:</strong> Combination of both types</li>
    </ul>
  ),

  dailyLife: (
    <ul className="list-disc pl-5 space-y-1">
      <li><strong>Academic:</strong> Delays and difficulty completing tasks</li>
      <li><strong>Social:</strong> Frustration with rules and challenges interacting with peers</li>
      <li><strong>Habits:</strong> Difficulty organizing daily activities</li>
    </ul>
  ),

  charts: [
    {
      value: 6.5,
      label:
        "Around 5%–8% of the global population is diagnosed with ADHD, roughly 400 million people. (World)",
    },
    {
      value: 7.6,
      label:
        "7.6% of children and adolescents aged 6–17 are diagnosed with ADHD. (Brazil)",
    },
  ],

  sources: {
    first: (
      <>
        <span className="text-[#9B6BFF] font-semibold">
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
    ),
    second: (
      <>
        <span className="text-[#9B6BFF] font-semibold">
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
    ),
  },

  painPoints: [
    {
      title: "Cognitive challenges",
      text: <>Difficulty maintaining attention, impulsivity, disorganization.</>,
      icon: <MdOutlinePsychology size={80} className="text-white/90" />,
    },
    {
      title: "Emotional impact",
      text: <>Low motivation, frustration, low self-esteem.</>,
      icon: <FaHeart size={80} className="text-white/90" />,
    },
    {
      title: "Social academic",
      text: <>Struggles with schoolwork and peer interactions.</>,
      icon: <MdOutlineSchool size={80} className="text-white/90" />,
    },
  ],

  userNeeds: (
    <>
      The app fosters motivation, quick rewards, guided organization, engaging
      interactions, and a sense of belonging, while visual and auditory feedback
      reinforces progress and achievements.
    </>
  ),
} as const;

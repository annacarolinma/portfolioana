import starfocusui from "../assets/images/starfocusui.webp";
import orbsui from "../assets/images/orbsui.webp";
import type { Project } from "../components/home/projectFolder";

type HomeProject = Project & {
  area: "web" | "mobile";
  /** phrases of the description that get the marker highlight */
  marks: { en: string[]; pt: string[] };
};

export const PROJECTS: HomeProject[] = [
  {
    slug: "orbs",
    area: "web",
    image: orbsui,
    title: "Orbs",
    year: "2025",
    type: { en: "Web app · Team project", pt: "Aplicação web · Projeto em equipe" },
    description: {
      en: "A personal-finance app for young adults: track income and expenses, see the month in charts, estimate income tax and get AI tips.",
      pt: "Um app de finanças pessoais para jovens adultos: registre receitas e gastos, veja o mês em gráficos, estime o imposto de renda e receba dicas de IA.",
    },
    marks: { en: ["personal-finance app"], pt: ["finanças pessoais"] },
    role: {
      en: "UI/UX design + full-stack development of the calculator module",
      pt: "Design de UI/UX + desenvolvimento full stack do módulo de calculadora",
    },
    technologies: ["Next.js", "React", "Node.js", "Prisma", "PostgreSQL", "Supabase", "Tailwind", "Figma"],
    link: "/orbs",
  },
  {
    slug: "starfocus",
    area: "mobile",
    image: starfocusui,
    title: "Starfocus",
    year: "2024",
    type: { en: "Android app · Team project", pt: "App Android · Projeto em equipe" },
    description: {
      en: "A routine app for children with ADHD: finishing the day's tasks unlocks story chapters, a mini-game and outfits for a monster friend.",
      pt: "Um app de rotina para crianças com TDAH: concluir as tarefas do dia desbloqueia capítulos de uma história, um minijogo e roupas para um amigo monstrinho.",
    },
    marks: { en: ["children with ADHD"], pt: ["crianças com TDAH"] },
    role: {
      en: "UI/UX design, illustration and Android front-end",
      pt: "Design de UI/UX, ilustração e front-end Android",
    },
    technologies: ["Kotlin", "Java", "Firebase", "Android Studio", "Figma", "Illustrator"],
    link: "/starfocus",
  },
];

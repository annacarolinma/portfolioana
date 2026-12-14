import ProjectCard, { type Project } from "./projectCard";
import SectionHeader from "./sectionHeader";
import ScrollReveal from "../animations/scrollReveal";
import starfocusui from "../../assets/images/starfocusui.webp";
import orbsui from "../../assets/images/orbsui.webp";
import { FaGithub } from "react-icons/fa";
import { SITE } from "../../data/site";
import { useTr } from "../../i18n/LanguageContext";

const PROJECTS: Project[] = [
  {
    slug: "orbs",
    image: orbsui,
    title: "Orbs",
    type: { en: "Web app · Team project · 2025", pt: "Aplicação web · Projeto em equipe · 2025" },
    description: {
      en: "A personal-finance app for young adults: track income and expenses, see the month in charts, estimate income tax and get AI tips.",
      pt: "Um app de finanças pessoais para jovens adultos: registre receitas e gastos, veja o mês em gráficos, estime o imposto de renda e receba dicas de IA.",
    },
    role: {
      en: "UI/UX design + full-stack development of the calculator module",
      pt: "Design de UI/UX + desenvolvimento full stack do módulo de calculadora",
    },
    technologies: ["Next.js", "React", "Node.js", "Prisma", "PostgreSQL", "Supabase", "Tailwind", "Figma"],
    link: "/orbs",
  },
  {
    slug: "starfocus",
    image: starfocusui,
    title: "Starfocus",
    type: { en: "Android app · Team project · 2024", pt: "App Android · Projeto em equipe · 2024" },
    description: {
      en: "A routine app for children with ADHD: finishing the day's tasks unlocks story chapters, a mini-game and outfits for a monster friend.",
      pt: "Um app de rotina para crianças com TDAH: concluir as tarefas do dia desbloqueia capítulos de uma história, um minijogo e roupas para um amigo monstrinho.",
    },
    role: {
      en: "UI/UX design, illustration and Android front-end",
      pt: "Design de UI/UX, ilustração e front-end Android",
    },
    technologies: ["Kotlin", "Java", "Firebase", "Android Studio", "Figma", "Illustrator"],
    link: "/starfocus",
  },
];

export default function CardsProject() {
  const tr = useTr();

  return (
    <section className="mx-auto w-full max-w-6xl px-6">
      <SectionHeader
        label={tr({ en: "Projects", pt: "Projetos" })}
        title={tr({ en: "Things I've designed and built", pt: "Coisas que desenhei e construí" })}
        description={tr({
          en: "Each case study shows the problem, what we learned, the decisions behind the design and how it was built.",
          pt: "Cada estudo de caso mostra o problema, o que descobrimos, as decisões por trás do design e como foi construído.",
        })}
      />

      <div className="flex flex-col gap-8">
        {PROJECTS.map((project, i) => (
          <ScrollReveal key={project.slug} delay={120}>
            <ProjectCard project={project} index={i} />
          </ScrollReveal>
        ))}

        <a
          href={SITE.github}
          target="_blank"
          rel="noreferrer"
          className="group flex flex-col items-start justify-between gap-4 rounded-2xl border border-dashed border-white/15 p-6 transition hover:border-[#9B6BFF]/50 sm:flex-row sm:items-center"
        >
          <div>
            <p className="font-medium text-[#ECE9F3]">{tr({ en: "More on the way", pt: "Mais vindo aí" })}</p>
            <p className="mt-1 text-sm text-[#9C97AD]">
              {tr({
                en: "I'm working on new personal projects. You can follow them on GitHub.",
                pt: "Estou trabalhando em novos projetos pessoais. Dá pra acompanhar pelo GitHub.",
              })}
            </p>
          </div>
          <span className="inline-flex items-center gap-2 text-sm text-[#ECE9F3] transition group-hover:text-white">
            <FaGithub /> github.com/annacarolinma
          </span>
        </a>
      </div>
    </section>
  );
}

import { Folder, ProjectFolder, type Project, type FolderTheme } from "./projectFolder";
import SectionHeader from "./sectionHeader";
import starfocusui from "../../assets/images/starfocusui.webp";
import orbsui from "../../assets/images/orbsui.webp";
import { FaGithub } from "react-icons/fa";
import { HiArrowUpRight } from "react-icons/hi2";
import { SITE } from "../../data/site";
import { useTr } from "../../i18n/LanguageContext";

const PROJECTS: Project[] = [
  {
    slug: "orbs",
    image: orbsui,
    title: "Orbs",
    year: "2025",
    type: { en: "Web app · Team project", pt: "Aplicação web · Projeto em equipe" },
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
    year: "2024",
    type: { en: "Android app · Team project", pt: "App Android · Projeto em equipe" },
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

const THEMES: FolderTheme[] = ["dark", "violet"];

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

      {/* file folders: no wrapper around each one, or position: sticky stops working */}
      <div className="flex flex-col gap-10 md:gap-24">
        {PROJECTS.map((project, i) => (
          <ProjectFolder key={project.slug} project={project} index={i} theme={THEMES[i % THEMES.length]} />
        ))}

        <Folder index={PROJECTS.length} theme="light" label={tr({ en: "Coming soon", pt: "Em breve" })}>
          <a
            href={SITE.github}
            target="_blank"
            rel="noreferrer"
            className="group flex flex-col items-start justify-between gap-6 p-6 sm:flex-row sm:items-center sm:p-10"
          >
            <div>
              <p className="text-3xl font-bold tracking-tight sm:text-4xl">{tr({ en: "More on the way", pt: "Mais vindo aí" })}</p>
              <p className="mt-2 max-w-md text-[#0E0B17]/70">
                {tr({
                  en: "I'm working on new personal projects. You can follow them on GitHub.",
                  pt: "Estou trabalhando em novos projetos pessoais. Dá pra acompanhar pelo GitHub.",
                })}
              </p>
            </div>
            <span className="inline-flex items-center gap-2 border-b border-current pb-0.5 font-mono text-xs font-semibold uppercase tracking-[0.16em]">
              <FaGithub /> github.com/annacarolinma
              <HiArrowUpRight className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </span>
          </a>
        </Folder>
      </div>
    </section>
  );
}

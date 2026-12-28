import { Folder, ProjectFolder, type FolderTheme } from "./projectFolder";
import SectionHeader from "./sectionHeader";
import { PROJECTS } from "../../data/projects";
import { FaGithub } from "react-icons/fa";
import { HiArrowUpRight } from "react-icons/hi2";
import { SITE } from "../../data/site";
import { useTr } from "../../i18n/LanguageContext";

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
              <p className="mt-2 max-w-md text-[#0E0B14]/70">
                {tr({
                  en: "I'm working on new personal projects. You can follow them on GitHub.",
                  pt: "Estou trabalhando em novos projetos pessoais. Dá pra acompanhar pelo GitHub.",
                })}
              </p>
            </div>
            <span className="text-link font-mono text-xs font-semibold uppercase tracking-[0.16em]">
              <FaGithub aria-hidden="true" />
              <span className="text-link-label">github.com/annacarolinma</span>
              <HiArrowUpRight className="text-link-arrow" aria-hidden="true" />
            </span>
          </a>
        </Folder>
      </div>
    </section>
  );
}

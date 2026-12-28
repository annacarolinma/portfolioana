import { useState } from "react";
import { Link } from "react-router-dom";
import { FaGithub } from "react-icons/fa";
import { HiArrowUpRight, HiChevronLeft, HiChevronRight, HiMagnifyingGlass } from "react-icons/hi2";
import { PROJECTS } from "../../data/projects";
import { SITE } from "../../data/site";
import { useTr } from "../../i18n/LanguageContext";
import Marked from "./marked";

type Filter = "recent" | "web" | "mobile";

const toolButton =
  "flex h-9 w-9 items-center justify-center rounded-lg text-[#55505F] transition-colors hover:bg-[#EDE6FF] hover:text-[#0E0B14] disabled:opacity-35 disabled:hover:bg-transparent";

/** Projects shown as a desktop file window, with the selected project's details beside it. */
export default function ProjectsWindow() {
  const tr = useTr();
  const [filter, setFilter] = useState<Filter>("recent");
  const [searching, setSearching] = useState(false);
  const [query, setQuery] = useState("");
  const [selectedSlug, setSelectedSlug] = useState(PROJECTS[0].slug);

  const term = query.trim().toLowerCase();
  const visible = PROJECTS.filter((p) => filter === "recent" || p.area === filter)
    .filter((p) => !term || [p.title, ...p.technologies].some((v) => v.toLowerCase().includes(term)))
    .sort((a, b) => Number(b.year) - Number(a.year));
  const index = Math.max(0, visible.findIndex((p) => p.slug === selectedSlug));
  const selected = visible[index] ?? PROJECTS[0];
  const move = (by: number) => setSelectedSlug(visible[(index + by + visible.length) % visible.length].slug);

  const filters: { id: Filter; label: string }[] = [
    { id: "recent", label: tr({ en: "Recent", pt: "Recentes" }) },
    { id: "web", label: "Web" },
    { id: "mobile", label: "Mobile" },
  ];

  return (
    <section className="mx-auto w-full max-w-6xl px-6">
      <div className="grid gap-x-10 gap-y-8 lg:grid-cols-[1.7fr_1fr] lg:grid-rows-[auto_1fr]">
        <header className="flex flex-col gap-4 lg:col-start-2 lg:row-start-1">
          <span className="section-label">{tr({ en: "Projects", pt: "Projetos" })}</span>
          <h2 className="text-3xl font-bold tracking-tight text-[#0E0B14] sm:text-4xl">
            {tr({ en: "Things I've designed and built", pt: "Coisas que desenhei e construí" })}
          </h2>
          <p className="max-w-2xl leading-relaxed text-[#55505F]">
            <Marked
              text={tr({
                en: "Each case study shows the problem, what we learned, the decisions behind the design and how it was built.",
                pt: "Cada estudo de caso mostra o problema, o que descobrimos, as decisões por trás do design e como foi construído.",
              })}
              marks={[tr({ en: "decisions behind the design", pt: "decisões por trás do design" })]}
            />
          </p>
        </header>

        {/* window */}
        <div className="min-w-0 self-start overflow-hidden rounded-2xl border border-[#CBC7D6] bg-white shadow-[0_28px_60px_-36px_rgba(14,11,20,0.45)] lg:col-start-1 lg:row-span-2 lg:row-start-1">
          <div className="flex items-center gap-2 border-b border-[#DEDBE6] bg-[#FAFAFC] px-4 py-2">
            <span className="flex gap-1.5" aria-hidden="true">
              <span className="h-3 w-3 rounded-full bg-[#7C4DFF]" />
              <span className="h-3 w-3 rounded-full bg-[#C9B6FF]" />
              <span className="h-3 w-3 rounded-full bg-[#0E0B14]" />
            </span>
            <div className="ml-1 flex">
              <button type="button" className={toolButton} onClick={() => move(-1)} disabled={visible.length < 2} aria-label={tr({ en: "Previous project", pt: "Projeto anterior" })}>
                <HiChevronLeft />
              </button>
              <button type="button" className={toolButton} onClick={() => move(1)} disabled={visible.length < 2} aria-label={tr({ en: "Next project", pt: "Próximo projeto" })}>
                <HiChevronRight />
              </button>
            </div>
            {searching ? (
              <input
                autoFocus
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label={tr({ en: "Search projects", pt: "Buscar projetos" })}
                placeholder={tr({ en: "name or technology", pt: "nome ou tecnologia" })}
                className="min-w-0 flex-1 rounded-lg border border-[#CBC7D6] bg-white px-3 py-1 text-base text-[#0E0B14] outline-none focus:border-[#7C4DFF]"
              />
            ) : (
              <span className="min-w-0 flex-1 truncate text-center font-mono text-sm font-medium text-[#0E0B14]">
                {tr({ en: "~/projects", pt: "~/projetos" })}
              </span>
            )}
            <button
              type="button"
              className={toolButton}
              aria-label={tr({ en: "Search", pt: "Buscar" })}
              aria-expanded={searching}
              onClick={() => {
                setSearching((s) => !s);
                setQuery("");
              }}
            >
              <HiMagnifyingGlass />
            </button>
          </div>

          <div className="flex flex-col sm:flex-row">
            <div className="flex gap-1 border-b border-[#DEDBE6] bg-[#FAFAFC] p-2 sm:w-36 sm:shrink-0 sm:flex-col sm:border-r sm:border-b-0 sm:p-3">
              {filters.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  aria-pressed={filter === f.id}
                  onClick={() => setFilter(f.id)}
                  className={`min-h-10 flex-1 rounded-lg px-3 text-sm font-medium transition-colors sm:flex-none sm:text-left ${
                    filter === f.id ? "bg-[#EDE6FF] text-[#0E0B14]" : "text-[#55505F] hover:bg-white hover:text-[#0E0B14]"
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>

            <ul className="grid min-w-0 flex-1 content-start gap-3 p-4 sm:grid-cols-2">
              {visible.map((p) => (
                <li key={p.slug}>
                  <Link
                    to={p.link}
                    onMouseEnter={() => setSelectedSlug(p.slug)}
                    onFocus={() => setSelectedSlug(p.slug)}
                    className={`group flex h-full flex-col gap-2 rounded-xl p-2 transition-colors ${
                      selected.slug === p.slug ? "lg:bg-[#EDE6FF]" : ""
                    }`}
                  >
                    <span className="block overflow-hidden rounded-lg border border-[#DEDBE6] bg-[#0E0B14]">
                      <img src={p.image} alt="" loading="lazy" decoding="async" className="aspect-[355/224] w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]" />
                    </span>
                    <span className="px-1">
                      <span className="block font-semibold text-[#0E0B14]">{p.title}</span>
                      <span className="block text-xs text-[#55505F]">
                        {p.year} · {tr(p.type)}
                      </span>
                      {/* on small screens there is no side panel, so the role stays on the card */}
                      <span className="mt-1 block text-xs text-[#55505F] lg:hidden">{tr(p.role)}</span>
                    </span>
                  </Link>
                </li>
              ))}
              {visible.length === 0 && (
                <li className="p-2 text-sm text-[#55505F]">{tr({ en: "No project found.", pt: "Nenhum projeto encontrado." })}</li>
              )}
              {!term && (
                <li>
                  <a
                    href={SITE.github}
                    target="_blank"
                    rel="noreferrer"
                    className="flex h-full min-h-32 flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-[#CBC7D6] p-4 text-center transition-colors hover:border-[#7C4DFF]"
                  >
                    <FaGithub size={22} className="text-[#6A3FF0]" aria-hidden="true" />
                    <span className="font-semibold text-[#0E0B14]">{tr({ en: "More on the way", pt: "Mais vindo aí" })}</span>
                    <span className="text-xs text-[#55505F]">github.com/annacarolinma</span>
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>

        {/* details of the hovered or focused project */}
        <div className="hidden flex-col gap-4 self-start border-t border-[#DEDBE6] pt-6 lg:col-start-2 lg:row-start-2 lg:flex">
          <h3 className="text-2xl font-bold text-[#0E0B14]">{selected.title}</h3>
          <p className="text-sm leading-relaxed text-[#3A3545]">
            <Marked text={tr(selected.description)} marks={tr({ en: selected.marks.en.join("|"), pt: selected.marks.pt.join("|") }).split("|")} />
          </p>
          <p className="text-sm text-[#55505F]">
            <span className="font-semibold text-[#0E0B14]">{tr({ en: "My role:", pt: "Meu papel:" })}</span> {tr(selected.role)}
          </p>
          <ul className="flex flex-wrap gap-x-2 gap-y-3">
            {selected.technologies.map((tech) => (
              <li key={tech} className="tape">
                <span>{tech}</span>
              </li>
            ))}
          </ul>
          <Link to={selected.link} className="mt-2 inline-flex w-fit items-center gap-1.5 border-b border-current pb-0.5 text-sm font-semibold text-[#6A3FF0]">
            {tr({ en: "Read the case study", pt: "Ver estudo de caso" })} <HiArrowUpRight />
          </Link>
        </div>
      </div>
    </section>
  );
}

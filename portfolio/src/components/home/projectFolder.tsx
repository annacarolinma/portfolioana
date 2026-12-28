import type { CSSProperties, ReactNode } from "react";
import { Link } from "react-router-dom";
import { HiArrowUpRight } from "react-icons/hi2";
import { useTr } from "../../i18n/LanguageContext";
import Marked from "./marked";

type T = { en: string; pt: string };

export interface Project {
  slug: string;
  image: string;
  title: string;
  year: string;
  type: T;
  description: T;
  role: T;
  technologies: string[];
  link: string;
  /** phrases of the description that get the marker highlight */
  marks: { en: string[]; pt: string[] };
}

export type FolderTheme = "dark" | "violet" | "light";

const THEMES: Record<FolderTheme, { panel: string; tab: string; muted: string; frame: string }> = {
  dark: {
    panel: "bg-[#0E0B14] text-white",
    tab: "bg-[#0E0B14] text-[#C9B6FF]",
    muted: "text-[#B7B2C6]",
    frame: "border-white/10 bg-white",
  },
  violet: {
    panel: "bg-[#6A3FF0] text-white",
    tab: "bg-[#6A3FF0] text-white",
    muted: "text-white/90",
    frame: "border-white/25 bg-white",
  },
  light: {
    panel: "bg-[#EDE6FF] text-[#0E0B14]",
    tab: "bg-[#EDE6FF] text-[#0E0B14]",
    muted: "text-[#0E0B14]/75",
    frame: "border-[#0E0B14]/15 bg-white/30",
  },
};

/** One "file folder": a tab on top and a panel below. On desktop the folders stick and pile up,
 *  and each tab sits further to the right, so they line up like browser tabs. */
export function Folder({
  index,
  label,
  theme,
  children,
}: {
  index: number;
  label: string;
  theme: FolderTheme;
  children: ReactNode;
}) {
  const t = THEMES[theme];
  return (
    <div
      className={`folder folder-${theme} relative pt-11 [@media(min-width:900px)_and_(min-height:700px)]:sticky [@media(min-width:900px)_and_(min-height:700px)]:top-24`}
      style={{ zIndex: index + 1, "--tab-x": `${index * 196}px` } as CSSProperties}
    >
      <div
        className={`folder-tab absolute top-0 left-0 flex h-11 items-center gap-2 pl-5 pr-10 font-mono text-xs font-semibold uppercase tracking-[0.18em] md:left-[var(--tab-x)] ${t.tab}`}
      >
        {label}
      </div>
      <div
        className={`folder-panel relative rounded-2xl ${index === 0 ? "rounded-tl-none" : "max-md:rounded-tl-none"} shadow-[0_-12px_32px_-22px_rgba(14,11,20,0.35)] ${t.panel}`}
      >
        {children}
      </div>
    </div>
  );
}

export function ProjectFolder({ project, index, theme }: { project: Project; index: number; theme: FolderTheme }) {
  const tr = useTr();
  const t = THEMES[theme];
  const { image, title, year, type, description, role, technologies, link, marks } = project;
  const num = String(index + 1).padStart(2, "0");

  return (
    <Folder index={index} theme={theme} label={`${tr({ en: "Project", pt: "Projeto" })} ${num}`}>
      <Link to={link} className="group grid gap-8 p-6 sm:p-10 md:min-h-[460px] md:grid-cols-[1fr_1.15fr] md:items-center">
        <div className="flex flex-col gap-5">
          <p className={`flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] ${t.muted}`}>
            <span className="h-1.5 w-1.5 rounded-full bg-current" /> {year} · {tr(type)}
          </p>
          <h3 className="text-5xl font-bold tracking-tight sm:text-6xl">{title}</h3>
          <p className={`max-w-md leading-relaxed ${t.muted}`}>
            <Marked text={tr(description)} marks={tr({ en: marks.en.join("|"), pt: marks.pt.join("|") }).split("|")} />
          </p>
          <p className={`text-sm ${t.muted}`}>
            <span className="font-semibold opacity-100">{tr({ en: "My role:", pt: "Meu papel:" })}</span> {tr(role)}
          </p>
          <ul className="flex flex-wrap gap-x-2 gap-y-3">
            {technologies.map((tech) => (
              <li key={tech} className="tape">
                <span>{tech}</span>
              </li>
            ))}
          </ul>
          <span className="text-link mt-1 w-fit font-mono text-xs font-semibold uppercase tracking-[0.16em]">
            <span className="text-link-label">{tr({ en: "Read the case study", pt: "Ver estudo de caso" })}</span>
            <HiArrowUpRight className="text-link-arrow" aria-hidden="true" />
          </span>
        </div>

        <div className={`overflow-hidden rounded-xl border p-2 ${t.frame}`}>
          <img
            src={image}
            alt={title}
            loading="lazy"
            decoding="async"
            className="aspect-[355/224] w-full rounded-lg object-cover transition-transform duration-700 group-hover:scale-[1.03]"
          />
        </div>
      </Link>
    </Folder>
  );
}

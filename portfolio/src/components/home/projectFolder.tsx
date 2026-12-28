import type { CSSProperties, ReactNode } from "react";
import { Link } from "react-router-dom";
import { HiArrowUpRight } from "react-icons/hi2";
import { useTr } from "../../i18n/LanguageContext";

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
}

export type FolderTheme = "dark" | "violet" | "light";

const THEMES: Record<FolderTheme, { panel: string; tab: string; muted: string; pill: string; frame: string }> = {
  dark: {
    panel: "bg-[#1C1828] text-white",
    tab: "bg-[#1C1828] text-[#C9B6FF]",
    muted: "text-[#A9A3BA]",
    pill: "border-white/10 bg-white/[0.04] text-[#D6D1E3]",
    frame: "border-white/10 bg-[#0B0A10]",
  },
  violet: {
    panel: "bg-[#7C4DFF] text-white",
    tab: "bg-[#7C4DFF] text-white",
    muted: "text-white/80",
    pill: "border-white/25 bg-white/10 text-white",
    frame: "border-white/25 bg-[#5B33D6]",
  },
  light: {
    panel: "bg-[#C9B6FF] text-[#0E0B17]",
    tab: "bg-[#C9B6FF] text-[#0E0B17]",
    muted: "text-[#0E0B17]/70",
    pill: "border-[#0E0B17]/15 bg-white/30 text-[#0E0B17]",
    frame: "border-[#0E0B17]/15 bg-white/30",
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
      className="folder relative pt-11 md:sticky md:top-24"
      style={{ zIndex: index + 1, "--tab-x": `${index * 196}px` } as CSSProperties}
    >
      <div
        className={`folder-tab absolute top-0 left-0 flex h-11 items-center gap-2 pl-5 pr-10 font-mono text-xs font-semibold uppercase tracking-[0.18em] md:left-[var(--tab-x)] ${t.tab}`}
      >
        <span aria-hidden>✦</span> {label}
      </div>
      <div
        className={`folder-panel relative rounded-2xl ${index === 0 ? "rounded-tl-none" : "max-md:rounded-tl-none"} shadow-[0_-12px_40px_-20px_rgba(0,0,0,0.9)] ${t.panel}`}
      >
        {children}
      </div>
    </div>
  );
}

export function ProjectFolder({ project, index, theme }: { project: Project; index: number; theme: FolderTheme }) {
  const tr = useTr();
  const t = THEMES[theme];
  const { image, title, year, type, description, role, technologies, link } = project;
  const num = String(index + 1).padStart(2, "0");

  return (
    <Folder index={index} theme={theme} label={`${tr({ en: "Project", pt: "Projeto" })} ${num}`}>
      <Link to={link} className="group grid gap-8 p-6 sm:p-10 md:min-h-[460px] md:grid-cols-[1fr_1.15fr] md:items-center">
        <div className="flex flex-col gap-5">
          <p className={`flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] ${t.muted}`}>
            <span className="h-1.5 w-1.5 rounded-full bg-current" /> {year} · {tr(type)}
          </p>
          <h3 className="text-5xl font-bold tracking-tight sm:text-6xl">{title}</h3>
          <p className={`max-w-md leading-relaxed ${t.muted}`}>{tr(description)}</p>
          <p className={`text-sm ${t.muted}`}>
            <span className="font-semibold opacity-100">{tr({ en: "My role:", pt: "Meu papel:" })}</span> {tr(role)}
          </p>
          <ul className="flex flex-wrap gap-2">
            {technologies.map((tech) => (
              <li key={tech} className={`rounded-full border px-3 py-1 text-xs ${t.pill}`}>
                {tech}
              </li>
            ))}
          </ul>
          <span className="mt-1 inline-flex w-fit items-center gap-1.5 border-b border-current pb-0.5 font-mono text-xs font-semibold uppercase tracking-[0.16em]">
            {tr({ en: "Read the case study", pt: "Ver estudo de caso" })}
            <HiArrowUpRight className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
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

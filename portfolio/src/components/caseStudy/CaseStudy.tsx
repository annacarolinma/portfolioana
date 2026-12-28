import { Fragment, useEffect, useRef, useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { HiArrowLeft, HiArrowRight, HiArrowUpRight } from "react-icons/hi2";
import Prototypes from "../projects/prototypes";
import ProjectCover from "../projects/cover";
import ScrollReveal from "../animations/scrollReveal";
import { useTr } from "../../i18n/LanguageContext";
import type { CaseStudyData } from "./types";
import "./notebook.css";

/* ------------------------------------------------------------------ */
/* Small building blocks                                               */
/* ------------------------------------------------------------------ */

const PAD = "px-5 sm:px-10";
const SCROLL_MARGIN = "scroll-mt-32 lg:scroll-mt-24";

/** One notebook page with a ruled header row. */
function Section({ id, label, title, children }: { id: string; label: string; title: ReactNode; children: ReactNode }) {
  return (
    <section id={id} className={`nb-page ${SCROLL_MARGIN}`}>
      <div className={`${PAD} border-b border-[var(--rule)] py-6`}>
        <ScrollReveal>
          <span className="nb-label">{label}</span>
          <h2 className="nb-title mt-2 text-2xl text-[var(--ink)] sm:text-3xl">{title}</h2>
        </ScrollReveal>
      </div>
      <div className={`${PAD} py-8`}>{children}</div>
    </section>
  );
}

function Prose({ children }: { children: ReactNode }) {
  return <div className="max-w-3xl space-y-4 text-base leading-relaxed text-[var(--ink-2)] sm:text-lg">{children}</div>;
}

function Small({ children }: { children: ReactNode }) {
  return <span className="nb-label">{children}</span>;
}

/** Ruled row of the project sheet: label column on the left, value on the right. */
function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className={`${PAD} grid gap-2 border-b border-[var(--rule)] py-5 md:grid-cols-[11rem_minmax(0,1fr)] md:gap-6`}>
      <dt className="nb-label pt-1">{label}</dt>
      <dd className="min-w-0 text-[var(--ink)]">{children}</dd>
    </div>
  );
}

/** Screenshot mounted on the sheet as a figure. */
function ClippedPhoto({ src, alt, wide }: { src: string; alt: string; wide: boolean }) {
  return (
    <figure className={`shrink-0 border border-[var(--ink)] p-2 ${wide ? "w-64 max-w-full" : "w-36"}`}>
      <img src={src} alt={alt} loading="lazy" decoding="async" className="w-full" />
      <figcaption className="fig !mt-2">Fig. 2</figcaption>
    </figure>
  );
}

async function goTo(id: string) {
  const target = document.getElementById(id);
  if (!target) return;
  // lazy images above the target would load mid-scroll and push it down, so load them first
  const above = [...document.querySelectorAll<HTMLImageElement>('article img[loading="lazy"]')].filter(
    (img) => img.compareDocumentPosition(target) & Node.DOCUMENT_POSITION_FOLLOWING
  );
  above.forEach((img) => (img.loading = "eager"));
  await Promise.race([
    Promise.all(above.map((img) => img.decode().catch(() => {}))),
    new Promise((resolve) => setTimeout(resolve, 1200)),
  ]);
  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  target.scrollIntoView({ behavior: still ? "auto" : "smooth", block: "start" });
}

function ProjectSheet({ data }: { data: CaseStudyData }) {
  const tr = useTr();
  const { title, snapshot, summary, engineering, design } = data;
  const steps = [
    ["research", tr({ en: "Research", pt: "Pesquisa" })],
    ["decisions", tr({ en: "Decisions", pt: "Decisões" })],
    ["design", "Design"],
    ["engineering", tr({ en: "Engineering", pt: "Engenharia" })],
  ];

  return (
    <section id="sheet" className={`nb-page ${SCROLL_MARGIN}`} aria-labelledby="sheet-title">
      <div className={`${PAD} border-b-2 border-[var(--ink)] py-5`}>
        <h2 id="sheet-title" className="nb-title text-xl text-[var(--ink)] sm:text-2xl">
          {tr({ en: "Project sheet", pt: "Ficha do projeto" })}
        </h2>
      </div>

      <dl>
        <Row label={tr({ en: "Project", pt: "Projeto" })}>
          <div className="flex flex-wrap items-start justify-between gap-6">
            <p className="nb-title text-5xl leading-none sm:text-6xl">{title}</p>
            {design.screens[0] && <ClippedPhoto src={design.screens[0]} alt={title} wide={design.variant === "orbs"} />}
          </div>
        </Row>
        <Row label={tr({ en: "Description", pt: "Descrição" })}>
          <div className="space-y-4">
            {[
              [tr({ en: "Problem", pt: "Problema" }), summary.problem],
              [tr({ en: "Solution", pt: "Solução" }), summary.solution],
              [tr({ en: "Outcome", pt: "Resultado" }), summary.outcome],
            ].map(([k, v]) => (
              <p key={k} className="max-w-2xl leading-relaxed text-[var(--ink-2)]">
                <span className="font-semibold text-[var(--ink)]">{k}. </span>
                {v}
              </p>
            ))}
          </div>
        </Row>
        <Row label={tr({ en: "My role", pt: "Meu papel" })}>{snapshot.role}</Row>
        <Row label={tr({ en: "What I built", pt: "O que eu construí" })}>
          <ul className="max-w-2xl list-disc space-y-2 pl-4 leading-relaxed text-[var(--ink-2)] marker:text-[var(--ink)]">
            {engineering.myPart.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </Row>
        <Row label={tr({ en: "The process", pt: "Processo" })}>
          <ol className="flex flex-wrap gap-x-6 gap-y-1">
            {steps.map(([id, name], i) => (
              <li key={id}>
                <button type="button" onClick={() => goTo(id)} className="tap min-h-8 underline decoration-[var(--brass)] decoration-2 underline-offset-4 hover:decoration-[var(--ink)]">
                  <span className="mr-1.5 font-mono text-sm text-[var(--ink)]">{i + 1}.</span>
                  {name}
                </button>
              </li>
            ))}
          </ol>
        </Row>
        <Row label={tr({ en: "Platform", pt: "Plataforma" })}>{snapshot.platform}</Row>
        <Row label="Stack">
          <ul className="flex flex-wrap gap-x-2 gap-y-3">
            {snapshot.stack.map((s) => (
              <li key={s} className="tape">
                <span>{s}</span>
              </li>
            ))}
          </ul>
        </Row>
        <Row label="Links">
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            {snapshot.links.map((l) => (
              <a key={l.href} href={l.href} target="_blank" rel="noreferrer" className="tap text-link min-h-8 font-medium">
                <span className="text-link-label">{l.label}</span>
                <HiArrowUpRight className="text-link-arrow" aria-hidden="true" />
              </a>
            ))}
          </div>
        </Row>

        {/* two closing cells closing the sheet */}
        <div className="grid sm:grid-cols-2">
          {[
            [tr({ en: "Team", pt: "Equipe" }), snapshot.team],
            [tr({ en: "Timeline", pt: "Duração" }), snapshot.timeline],
          ].map(([k, v], i) => (
            <div key={k} className={`${PAD} py-5 ${i ? "border-t border-[var(--rule)] sm:border-t-0 sm:border-l sm:pl-6" : ""}`}>
              <dt className="nb-label">{k}</dt>
              <dd className="nb-value mt-2">{v}</dd>
            </div>
          ))}
        </div>
      </dl>
    </section>
  );
}

/** Index tabs: vertical dividers on the right edge on desktop, a sticky strip on smaller screens. */
function Tabs({ tabs }: { tabs: { id: string; label: string }[] }) {
  const tr = useTr();
  const [active, setActive] = useState(tabs[0].id);
  const listRef = useRef<HTMLUListElement>(null);
  const ids = tabs.map((t) => t.id).join(" ");

  useEffect(() => {
    // the section crossing a thin band in the upper part of the screen is the current one
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-25% 0px -70% 0px" }
    );
    ids.split(" ").forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [ids]);

  // keep the current tab visible in the horizontal strip
  useEffect(() => {
    const list = listRef.current;
    const tab = list?.querySelector<HTMLElement>("[aria-current]");
    if (list && tab) list.scrollTo({ left: tab.offsetLeft - (list.clientWidth - tab.offsetWidth) / 2 });
  }, [active]);

  return (
    <nav
      aria-label={tr({ en: "Case study sections", pt: "Seções do estudo de caso" })}
      className="sticky top-[60px] z-20 -mx-5 bg-[var(--paper)] px-5 pt-2 min-[700px]:-mx-6 min-[700px]:px-6 lg:top-24 lg:order-2 lg:!mx-0 lg:self-start lg:bg-transparent lg:!px-0 lg:pt-6"
    >
      <ul ref={listRef} className="relative flex gap-1 overflow-x-auto border-b border-[var(--rule)] lg:flex-col lg:items-start lg:overflow-visible lg:border-0">
        {tabs.map((t) => {
          const current = t.id === active;
          return (
            <li key={t.id} className="shrink-0">
              <button
                type="button"
                aria-current={current ? "true" : undefined}
                onClick={() => goTo(t.id)}
                className={`flex min-h-11 items-center justify-center border border-b-0 border-[var(--rule)] px-4 text-xs font-semibold tracking-wide whitespace-nowrap transition-[width,background-color] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[var(--ink)] lg:ml-[4px] lg:lg:lg:border-b lg:border-l-0 lg:px-2.5 lg:py-0 lg:[writing-mode:vertical-rl] lg:[@media(min-height:850px)]:px-4 ${
                  current
                    ? "bg-[var(--ink)] text-[var(--paper)] lg:w-12"
                    : "bg-[var(--paper)] hover:bg-[var(--paper-hi)] lg:w-10"
                }`}
              >
                {t.label}
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

function Architecture({ rows }: { rows: CaseStudyData["engineering"]["architecture"] }) {
  const tr = useTr();
  return (
    <div className="rounded-md border border-[var(--rule)] bg-[var(--paper)] p-4 sm:p-5">
      {/* side by side when there is room, top to bottom on phones */}
      <div className="flex flex-col divide-y divide-dashed divide-[var(--rule)] min-[900px]:gap-5 min-[900px]:divide-y-0">
        {rows.map((row, r) => (
          <div key={r} className="flex flex-col items-stretch gap-3 py-4 first:pt-0 last:pb-0 min-[900px]:flex-row min-[900px]:py-0">
            {row.map((node, i) => (
              <Fragment key={node.label}>
                {i > 0 && (
                  <div className="flex items-center justify-center text-[var(--ink-2)] max-[899px]:h-5 max-[899px]:rotate-90" aria-hidden="true">
                    <span className="h-px w-6 bg-[#221710]" />
                    <HiArrowRight className="-ml-1" />
                  </div>
                )}
                <div
                  className={`flex-1 border p-4 ${
                    node.mine ? "border-[var(--ink)] bg-[var(--paper-hi)]" : "border-[var(--rule)] bg-[var(--paper-hi)]"
                  }`}
                >
                  <p className="text-sm font-semibold text-[var(--ink)]">{node.label}</p>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--ink-2)]">{node.detail}</p>
                  {node.mine && (
                    <p className="mt-2 text-[11px] font-semibold text-[var(--ink)]">{tr({ en: "My part", pt: "Minha parte" })}</p>
                  )}
                </div>
              </Fragment>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

export default function CaseStudy({ data, next }: { data: CaseStudyData; next?: { title: string; to: string } }) {
  const tr = useTr();
  const { research, decisions, design, engineering, outcome, learnings } = data;

  return (
    <article className="wrap flex flex-col gap-12 pt-28 pb-20 md:pt-36">
      {/* Hero */}
      <header className="flex flex-col gap-10">
        <Link to="/#projects" className="tap inline-flex w-fit items-center gap-2 text-sm text-[var(--ink-2)] transition hover:text-[var(--ink)]">
          <HiArrowLeft /> {tr({ en: "Back to projects", pt: "Voltar para os projetos" })}
        </Link>

        {/* Cover (Ana's original layout) */}
        <ProjectCover
          title={data.title}
          subtitle={tr({ en: "case study:", pt: "estudo de caso:" })}
          categories={data.tags}
          description={data.tagline}
          images={[data.cover]}
        />

      </header>

      <div className="flex flex-col lg:grid lg:grid-cols-[minmax(0,1fr)_3.5rem]">
        <Tabs
          tabs={[
            { id: "sheet", label: tr({ en: "Sheet", pt: "Ficha" }) },
            { id: "problem", label: tr({ en: "Context", pt: "Contexto" }) },
            { id: "research", label: tr({ en: "Research", pt: "Pesquisa" }) },
            { id: "decisions", label: tr({ en: "Decisions", pt: "Decisões" }) },
            { id: "design", label: "Design" },
            { id: "engineering", label: tr({ en: "Engineering", pt: "Engenharia" }) },
            { id: "outcome", label: tr({ en: "Outcome", pt: "Resultado" }) },
          ]}
        />

        <div className="flex min-w-0 flex-col gap-10 pt-6 lg:order-1 lg:pt-0">
          <ProjectSheet data={data} />

      {/* Problem */}
      <Section id="problem" label={tr({ en: "Context", pt: "Contexto" })} title={tr({ en: "The problem", pt: "O problema" })}>
        <div className="grid items-start gap-8 lg:grid-cols-[1.6fr_1fr]">
          <Prose>{data.problem}</Prose>
          {data.stat && (
            <div className="rounded-md border border-[var(--rule)] bg-[var(--paper)] p-6">
              <p className="text-5xl font-bold">{data.stat.value}</p>
              <p className="mt-3 text-[var(--ink-2)]">{data.stat.label}</p>
              {data.stat.source && (
                <a href={data.stat.source.href} target="_blank" rel="noreferrer" className="tap mt-4 inline-block text-xs text-[var(--ink-2)] hover:text-[var(--ink)]">
                  {tr({ en: "Source:", pt: "Fonte:" })} {data.stat.source.label}
                </a>
              )}
            </div>
          )}
        </div>
      </Section>

      {/* Research */}
      <Section id="research" label={tr({ en: "Research", pt: "Pesquisa" })} title={tr({ en: "What we learned", pt: "O que descobrimos" })}>
        <Prose>{research.method}</Prose>
        <div className="mt-10 grid border-t border-[var(--rule)] md:grid-cols-3 md:divide-x md:divide-[var(--rule)]">
          {research.insights.map((ins, i) => (
            <div key={ins.title} className="border-b border-[var(--rule)] py-6 md:border-b-0 md:px-5 md:first:pl-0 md:last:pr-0">
              <span className="flex h-8 w-8 items-center justify-center border border-[var(--ink)] font-mono text-sm">
                {i + 1}
              </span>
              <h3 className="mt-4 text-lg font-semibold text-[var(--ink)]">{ins.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--ink-2)]">{ins.text}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Decisions */}
      <Section id="decisions" label={tr({ en: "Decisions", pt: "Decisões" })} title={tr({ en: "Key decisions", pt: "Principais decisões" })}>
        <div className="divide-y divide-[var(--rule)]">
          {decisions.map((d) => (
            <div key={d.title} className="grid gap-4 py-6 first:pt-0 last:pb-0 md:grid-cols-[1fr_1.4fr_1fr] md:gap-6">
              <h3 className="text-lg font-semibold text-[var(--ink)]">{d.title}</h3>
              <div>
                <Small>{tr({ en: "Why", pt: "Por quê" })}</Small>
                <p className="mt-1 text-sm leading-relaxed text-[var(--ink-2)]">{d.why}</p>
              </div>
              <div>
                <span className="text-xs font-mono font-medium text-[#4F3F2C]">
                  {tr({ en: "Instead of", pt: "Em vez de" })}
                </span>
                <p className="mt-1 text-sm leading-relaxed text-[var(--ink-2)]">{d.instead}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Design */}
      <Section id="design" label="Design" title={tr({ en: "Designing the experience", pt: "Desenhando a experiência" })}>
        <Prose>{design.intro}</Prose>

        <div className="mt-10 grid items-start gap-6 md:grid-cols-2">
          {design.flows.map((f, i) => (
            <figure key={f.title} className="overflow-hidden border border-[var(--rule)] bg-[var(--paper)]">
              <img src={f.image} alt={f.title} loading="lazy" className="w-full bg-[var(--paper-hi)] object-contain" />
              <figcaption className="border-t border-[var(--rule)] px-5 py-3 text-sm text-[var(--ink-2)]">
                Fig. {i + 3}: {tr({ en: "User flow:", pt: "Fluxo:" })} {f.title}
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="mt-6">
          <Prototypes
            Prototypetext={null}
            HighFidelity={null}
            images={design.screens}
            demoVideo={design.demoVideo}
            designSolutions={design.solutions}
            variant={design.variant}
            compact
          />
        </div>
      </Section>

      {/* Engineering */}
      <Section id="engineering" label={tr({ en: "Engineering", pt: "Engenharia" })} title={tr({ en: "How it's built", pt: "Como foi construído" })}>
        <Prose>{engineering.intro}</Prose>

        <div className="mt-10">
          <Architecture rows={engineering.architecture} />
        </div>

        {engineering.spotlight && (
          <div className="mt-10 border-t border-[var(--rule)] pt-6">
            <h3 className="text-lg font-semibold text-[var(--ink)]">{engineering.spotlight.title}</h3>
            <div className="mt-3 space-y-3 leading-relaxed text-[var(--ink-2)]">{engineering.spotlight.body}</div>
          </div>
        )}
      </Section>

      {/* Outcome + learnings */}
      <Section
        id="outcome"
        label={tr({ en: "Outcome", pt: "Resultado" })}
        title={tr({ en: "Outcome and what I learned", pt: "Resultado e o que aprendi" })}
      >
        <div className="grid gap-6 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <h3 className="font-semibold text-[var(--ink)]">{tr({ en: "What we delivered", pt: "O que entregamos" })}</h3>
            <ul className="mt-4 space-y-3">
              {outcome.items.map((item) => (
                <li key={item} className="flex gap-3 text-sm leading-relaxed text-[var(--ink-2)]">
                  <span className="mt-[7px] h-1.5 w-1.5 shrink-0 bg-[#221710]" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="divide-y divide-[var(--rule)]">
            {learnings.map((l) => (
              <div key={l.title} className="py-4 first:pt-0 last:pb-0">
                <h3 className="font-semibold text-[var(--ink)]">{l.title}</h3>
                <div className="mt-2 text-sm leading-relaxed text-[var(--ink-2)]">{l.text}</div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {next && (
        <Link to={next.to} className={`nb-page text-link-host group flex items-center justify-between px-6 py-8 sm:px-10`}>
          <div>
            <p className="text-sm text-[var(--ink-2)]">{tr({ en: "Next case study", pt: "Próximo estudo de caso" })}</p>
            <p className="mt-1 text-2xl font-bold text-[var(--ink)]">
              <span className="text-link-label">{next.title}</span>
            </p>
          </div>
          <HiArrowRight className="text-2xl text-[var(--ink)] transition group-hover:translate-x-1" />
        </Link>
      )}
        </div>
      </div>
    </article>
  );
}

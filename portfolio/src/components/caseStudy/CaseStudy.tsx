import { Fragment, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { HiArrowLeft, HiArrowRight, HiArrowUpRight } from "react-icons/hi2";
import Prototypes from "../projects/prototypes";
import ProjectCover from "../projects/cover";
import ScrollReveal from "../animations/scrollReveal";
import { useTr } from "../../i18n/LanguageContext";
import type { CaseStudyData } from "./types";

/* ------------------------------------------------------------------ */
/* Small building blocks                                               */
/* ------------------------------------------------------------------ */

const card = "rounded-2xl border border-white/[0.08] bg-[#110F18]/95 md:bg-[#110F18]/80 md:backdrop-blur";

function Section({ id, label, title, children }: { id: string; label: string; title: ReactNode; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-24">
      <ScrollReveal>
        <span className="section-label">{label}</span>
        <h2 className="mt-4 mb-8 text-3xl font-bold tracking-tight text-white sm:text-4xl">{title}</h2>
      </ScrollReveal>
      {children}
    </section>
  );
}

function Prose({ children }: { children: ReactNode }) {
  return <div className="max-w-3xl space-y-4 text-lg leading-relaxed text-[#B7B2C6]">{children}</div>;
}

function Small({ children }: { children: ReactNode }) {
  return <span className="text-xs font-semibold uppercase tracking-wider text-[#9B6BFF]">{children}</span>;
}

function Snapshot({ data }: { data: CaseStudyData["snapshot"] }) {
  const tr = useTr();
  const rows: [string, ReactNode][] = [
    [tr({ en: "Role", pt: "Papel" }), data.role],
    [tr({ en: "Team", pt: "Equipe" }), data.team],
    [tr({ en: "Timeline", pt: "Duração" }), data.timeline],
    [tr({ en: "Platform", pt: "Plataforma" }), data.platform],
  ];
  return (
    <aside className={`${card} p-6`}>
      <dl className="space-y-4">
        {rows.map(([k, v]) => (
          <div key={k}>
            <dt>
              <Small>{k}</Small>
            </dt>
            <dd className="mt-1 text-sm text-[#ECE9F3]">{v}</dd>
          </div>
        ))}
        <div>
          <dt>
            <Small>Stack</Small>
          </dt>
          <dd className="mt-2 flex flex-wrap gap-1.5">
            {data.stack.map((s) => (
              <span key={s} className="rounded-full border border-white/[0.08] bg-white/[0.03] px-2.5 py-0.5 text-xs text-[#CFC9DE]">
                {s}
              </span>
            ))}
          </dd>
        </div>
      </dl>
      <div className="mt-6 flex flex-col gap-2 border-t border-white/[0.06] pt-5">
        {data.links.map((l) => (
          <a
            key={l.href}
            href={l.href}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-between rounded-lg px-1 py-1 text-sm text-[#ECE9F3] transition hover:text-[#B794FF]"
          >
            {l.label} <HiArrowUpRight />
          </a>
        ))}
      </div>
    </aside>
  );
}

function Architecture({ rows }: { rows: CaseStudyData["engineering"]["architecture"] }) {
  const tr = useTr();
  return (
    <div className={`${card} overflow-x-auto p-6`}>
      <div className="flex min-w-[640px] flex-col gap-5">
        {rows.map((row, r) => (
          <div key={r} className="flex items-stretch gap-3">
            {row.map((node, i) => (
              <Fragment key={node.label}>
                {i > 0 && (
                  <div className="flex items-center text-[#6B6580]" aria-hidden="true">
                    <span className="h-px w-6 bg-[#6B6580]" />
                    <HiArrowRight className="-ml-1" />
                  </div>
                )}
                <div
                  className={`flex-1 rounded-xl border p-4 ${
                    node.mine ? "border-[#9B6BFF]/60 bg-[#9B6BFF]/10" : "border-white/[0.08] bg-white/[0.02]"
                  }`}
                >
                  <p className="text-sm font-semibold text-white">{node.label}</p>
                  <p className="mt-1 text-xs leading-relaxed text-[#9C97AD]">{node.detail}</p>
                  {node.mine && (
                    <p className="mt-2 text-[11px] font-semibold text-[#B794FF]">{tr({ en: "My part", pt: "Minha parte" })}</p>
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
  const { snapshot, summary, research, decisions, design, engineering, outcome, learnings } = data;

  return (
    <article className="mx-auto flex w-full max-w-6xl flex-col gap-28 px-6 pt-28 md:pt-36">
      {/* Hero */}
      <header className="flex flex-col gap-10">
        <Link to="/#projects" className="inline-flex w-fit items-center gap-2 text-sm text-[#9C97AD] transition hover:text-white">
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

        <div className="grid gap-6 lg:grid-cols-[300px_1fr]">
          <Snapshot data={snapshot} />
        {/* Summary */}
        <div className="grid gap-4">
          {(
            [
              [tr({ en: "Problem", pt: "Problema" }), summary.problem],
              [tr({ en: "Solution", pt: "Solução" }), summary.solution],
              [tr({ en: "Outcome", pt: "Resultado" }), summary.outcome],
            ] as const
          ).map(([k, v]) => (
            <div key={k} className={`${card} p-6`}>
              <Small>{k}</Small>
              <p className="mt-3 leading-relaxed text-[#ECE9F3]">{v}</p>
            </div>
          ))}
        </div>
        </div>
      </header>

      {/* Problem */}
      <Section id="problem" label={tr({ en: "Context", pt: "Contexto" })} title={tr({ en: "The problem", pt: "O problema" })}>
        <div className="grid items-start gap-8 lg:grid-cols-[1.6fr_1fr]">
          <Prose>{data.problem}</Prose>
          {data.stat && (
            <div className={`${card} p-6`}>
              <p className="text-5xl font-extrabold text-[#B794FF]">{data.stat.value}</p>
              <p className="mt-3 text-[#B7B2C6]">{data.stat.label}</p>
              {data.stat.source && (
                <a href={data.stat.source.href} target="_blank" rel="noreferrer" className="mt-4 inline-block text-xs text-[#6B6580] hover:text-[#B794FF]">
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
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {research.insights.map((ins, i) => (
            <div key={ins.title} className={`${card} p-6`}>
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#9B6BFF]/15 text-sm font-semibold text-[#C9B6FF]">
                {i + 1}
              </span>
              <h3 className="mt-4 text-lg font-semibold text-white">{ins.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#9C97AD]">{ins.text}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Decisions */}
      <Section id="decisions" label={tr({ en: "Decisions", pt: "Decisões" })} title={tr({ en: "Key decisions", pt: "Principais decisões" })}>
        <div className="grid gap-4 md:grid-cols-2">
          {decisions.map((d) => (
            <div key={d.title} className={`${card} flex flex-col gap-4 p-6`}>
              <h3 className="text-lg font-semibold text-white">{d.title}</h3>
              <div>
                <Small>{tr({ en: "Why", pt: "Por quê" })}</Small>
                <p className="mt-1 text-sm leading-relaxed text-[#B7B2C6]">{d.why}</p>
              </div>
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-[#6B6580]">
                  {tr({ en: "Instead of", pt: "Em vez de" })}
                </span>
                <p className="mt-1 text-sm leading-relaxed text-[#9C97AD]">{d.instead}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Design */}
      <Section id="design" label="Design" title={tr({ en: "Designing the experience", pt: "Desenhando a experiência" })}>
        <Prose>{design.intro}</Prose>

        <div className="mt-10 grid items-start gap-6 md:grid-cols-2">
          {design.flows.map((f) => (
            <figure key={f.title} className={`${card} overflow-hidden`}>
              <img src={f.image} alt={f.title} loading="lazy" className="w-full bg-white/[0.02] object-contain" />
              <figcaption className="border-t border-white/[0.06] px-5 py-3 text-sm text-[#9C97AD]">
                {tr({ en: "User flow:", pt: "Fluxo:" })} {f.title}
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

        <div className={`${card} mt-10 p-6`}>
          <h3 className="font-semibold text-white">{tr({ en: "What I built", pt: "O que eu construí" })}</h3>
          <ul className="mt-4 grid gap-x-10 gap-y-3 md:grid-cols-2">
            {engineering.myPart.map((item) => (
              <li key={item} className="flex gap-3 text-sm leading-relaxed text-[#B7B2C6]">
                <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#9B6BFF]" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        {engineering.spotlight && (
          <div className={`${card} mt-6 border-[#9B6BFF]/30 p-6`}>
            <h3 className="text-lg font-semibold text-white">{engineering.spotlight.title}</h3>
            <div className="mt-3 space-y-3 leading-relaxed text-[#B7B2C6]">{engineering.spotlight.body}</div>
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
          <div className={`${card} p-6`}>
            <h3 className="font-semibold text-white">{tr({ en: "What we delivered", pt: "O que entregamos" })}</h3>
            <ul className="mt-4 space-y-3">
              {outcome.items.map((item) => (
                <li key={item} className="flex gap-3 text-sm leading-relaxed text-[#B7B2C6]">
                  <span className="text-[#9B6BFF]">✓</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col gap-4">
            {learnings.map((l) => (
              <div key={l.title} className={`${card} p-6`}>
                <h3 className="font-semibold text-white">{l.title}</h3>
                <div className="mt-2 text-sm leading-relaxed text-[#9C97AD]">{l.text}</div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {next && (
        <Link to={next.to} className={`${card} group flex items-center justify-between p-8 transition hover:border-[#9B6BFF]/40`}>
          <div>
            <p className="text-sm text-[#9C97AD]">{tr({ en: "Next case study", pt: "Próximo estudo de caso" })}</p>
            <p className="mt-1 text-2xl font-bold text-white">{next.title}</p>
          </div>
          <HiArrowRight className="text-2xl text-[#B794FF] transition group-hover:translate-x-1" />
        </Link>
      )}
    </article>
  );
}

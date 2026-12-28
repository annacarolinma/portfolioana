import type { CSSProperties, ReactNode } from "react";
import { FaGithub, FaLinkedinIn, FaBehance } from "react-icons/fa";
import { HiArrowRight } from "react-icons/hi2";
import Brace from "../../assets/svg/brace.tsx";
import TextType from "./texttype";
import { SITE } from "../../data/site";
import SectionLink from "../../utils/sectionLink";
import { useLang, useTr } from "../../i18n/LanguageContext";

/** Short hand-drawn arrow from a tag toward the name. */
function Arrow({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 40 34" className={`tag-arrow pointer-events-none absolute hidden h-[34px] w-10 lg:block ${className}`} aria-hidden="true">
      <g fill="none" stroke="#6A3FF0" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path className="tag-shaft" pathLength={1} d="M3 5 C 19 4 29 13 30 30" />
        <path className="tag-head" pathLength={1} d="M23 23 L30 31 L37 23" />
      </g>
    </svg>
  );
}

/** Sticker tag: the slot holds position and tilt, the pill inside pops in, floats and straightens on hover.
 *  `order` staggers the entrance; `nudge` is the direction its arrow points. */
function Tag({ order, float, nudge, className, arrow, children }: {
  order: number;
  float: string;
  nudge: [number, number];
  className: string;
  arrow: string;
  children: ReactNode;
}) {
  const vars = { "--order": order, "--float": float, "--nx": `${nudge[0]}px`, "--ny": `${nudge[1]}px` } as CSSProperties;
  return (
    <li className={`tag-slot ${className}`} style={vars}>
      <span className="name-tag">{children}</span>
      <Arrow className={arrow} />
    </li>
  );
}

export default function Apresentation() {
  const { lang } = useLang();
  const tr = useTr();
  const greeting = tr({ en: "Hello World, my name is", pt: "Olá mundo, meu nome é" });

  return (
    <section className="mx-auto flex min-h-svh w-full max-w-6xl flex-col items-center justify-center px-6 pt-20 pb-10 text-center">
      <div className="flex w-full min-w-0 flex-col items-center">
        {/* Hello World and Ana's brace, on one line centered over the name */}
        <div className="hello-animate flex justify-center">
          <div className="flex items-baseline gap-3 font-mono text-xl sm:text-3xl" style={{ "--chars": greeting.length } as CSSProperties}>
            <span className="brace-slide flex self-center">
              <Brace className="!h-10 sm:!h-14" />
            </span>
            {/* the hidden copy keeps the final width, so the centered line doesn't shift while typing */}
            <div className="grid text-left">
              <span className="invisible col-start-1 row-start-1 tracking-tight" aria-hidden="true">
                {greeting}
              </span>
              <div className="col-start-1 row-start-1">
                <TextType
                  key={lang}
                  as="p"
                  text={greeting}
                  typingSpeed={60}
                  initialDelay={800}
                  loop={false}
                  showCursor={false}
                  className="text-xl text-[#0E0B14] sm:text-3xl font-mono"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Name, the focal point: her Figma selection box, with tags around it on large screens */}
        <div className="hello-animate relative mt-8 w-full lg:mt-10" style={{ animationDelay: "0.2s" }}>
          <h1 className="font-silkscreen text-[clamp(3rem,9vw,7rem)] leading-[1.05] text-[#0E0B14]">
            <span className="selection">
              Ana <span className="text-gradient">Carolina</span>
              {/* Figma-like selection box, with the motion from Ana's original selector animation */}
              <span className="selection-box" aria-hidden="true">
                <span className="handle" />
                <span className="handle" />
                <span className="handle" />
                <span className="handle" />
                <span className="size-tag">designer & developer</span>
              </span>
            </span>
          </h1>

          {/* large screens: tags sit clear of the box, two above the corners and one below on the right */}
          <ul className="mt-12 flex flex-wrap justify-center gap-3 lg:contents">
            <Tag order={0} float="4.2s" nudge={[3, 3]} className="[--tilt:-6deg] lg:absolute lg:bottom-[calc(100%+1.875rem)] lg:left-2" arrow="top-1/2 left-full ml-1">
              Full stack
            </Tag>
            <Tag order={1} float="5.3s" nudge={[-3, 3]} className="[--tilt:6deg] lg:absolute lg:right-2 lg:bottom-[calc(100%+1.875rem)]" arrow="top-1/2 right-full mr-1 -scale-x-100">
              UI/UX design
            </Tag>
            <Tag order={2} float="4.7s" nudge={[-3, -3]} className="[--tilt:-3deg] lg:absolute lg:top-[calc(100%+1.875rem)] lg:right-2" arrow="right-full bottom-1/2 mr-1 -scale-x-100 -scale-y-100">
              {tr({ en: "Software Engineering", pt: "Engenharia de Software" })}
            </Tag>
          </ul>
        </div>

        <h2 className="hello-animate mt-10 text-2xl lg:mt-20 font-semibold leading-snug text-[#0E0B14] sm:text-3xl" style={{ animationDelay: "0.35s" }}>
          {tr({
            en: <>Full-stack developer with a <span className="text-gradient">designer's eye</span>.</>,
            pt: <>Desenvolvedora full stack com <span className="text-gradient">olhar de designer</span>.</>,
          })}
        </h2>

        <p className="hello-animate mt-6 max-w-xl text-base leading-relaxed text-[#55505F] sm:text-lg" style={{ animationDelay: "0.45s" }}>
          {tr({
            en: "I build web products end to end: screens in Figma, front-end, API and database.",
            pt: "Cuido de produtos web por inteiro: telas no Figma, front-end, API e banco de dados.",
          })}
        </p>

        <div className="hello-animate mt-8 flex flex-wrap justify-center gap-3" style={{ animationDelay: "0.55s" }}>
          <SectionLink to="/#projects" className="btn-primary">
            {tr({ en: "See my projects", pt: "Ver projetos" })} <HiArrowRight />
          </SectionLink>
          <SectionLink to="/#contact" className="btn-secondary">
            {tr({ en: "Get in touch", pt: "Falar comigo" })}
          </SectionLink>
        </div>

        <div className="hello-animate mt-6 flex flex-wrap items-center justify-center gap-4 text-[#55505F]" style={{ animationDelay: "0.65s" }}>
          <a href={SITE.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="tap justify-center transition-colors hover:text-[#0E0B14]">
            <FaGithub size={20} />
          </a>
          <a href={SITE.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="tap justify-center transition-colors hover:text-[#0E0B14]">
            <FaLinkedinIn size={20} />
          </a>
          <a href={SITE.behance} target="_blank" rel="noreferrer" aria-label="Behance" className="tap justify-center transition-colors hover:text-[#0E0B14]">
            <FaBehance size={20} />
          </a>
          <span className="hidden h-px w-10 bg-[#DEDBE6] sm:block" />
          <a href={`mailto:${SITE.email}`} className="tap text-sm transition-colors hover:text-[#0E0B14]">
            {SITE.email}
          </a>
        </div>
      </div>

    </section>
  );
}

import { FaGithub, FaLinkedinIn, FaBehance } from "react-icons/fa";
import { HiArrowRight } from "react-icons/hi2";
import Brace from "../../assets/svg/brace.tsx";
import TextType from "./texttype";
import Keycaps from "./keycaps";
import { SITE } from "../../data/site";
import SectionLink from "../../utils/sectionLink";
import { useLang, useTr } from "../../i18n/LanguageContext";

export default function Apresentation() {
  const { lang } = useLang();
  const tr = useTr();

  return (
    <section className="mx-auto grid w-full max-w-6xl items-center gap-16 px-6 pt-32 pb-10 md:pt-40 lg:grid-cols-[1.15fr_auto]">
      {/* Left: text */}
      <div className="flex min-w-0 flex-col items-start">
        {/* Hello World, with Ana's brace */}
        <div className="hello-animate flex items-center gap-3">
          <Brace className="!h-10 sm:!h-14" />
          <TextType
            key={lang}
            as="p"
            text={tr({ en: "Hello World,", pt: "Olá mundo," })}
            typingSpeed={60}
            loop={false}
            showCursor={false}
            className="text-2xl text-[#ECE9F3] sm:text-3xl font-mono"
          />
        </div>

        <h1 className="hello-animate mt-5 text-5xl font-extrabold tracking-tight text-white sm:text-7xl" style={{ animationDelay: "0.2s" }}>
          {tr({ en: "I'm", pt: "Eu sou a" })}{" "}
          <span className="selection">
            Ana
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

        <h2 className="hello-animate mt-12 text-2xl font-semibold leading-snug text-[#ECE9F3] sm:text-3xl" style={{ animationDelay: "0.35s" }}>
          {tr({
            en: <>Full-stack developer with a <span className="text-gradient">designer's eye</span>.</>,
            pt: <>Desenvolvedora full stack com <span className="text-gradient">olhar de designer</span>.</>,
          })}
        </h2>

        <p className="hello-animate mt-5 max-w-xl text-base leading-relaxed text-[#9C97AD] sm:text-lg" style={{ animationDelay: "0.45s" }}>
          {tr({
            en: "I studied Software Engineering at PUC-Campinas, but I started out designing blogs and book covers. Today I do both: I design the screens in Figma and write the code that brings them to life, front and back.",
            pt: "Me formei em Engenharia de Software na PUC-Campinas, mas comecei desenhando blogs e capas de livro. Hoje faço as duas coisas: desenho as telas no Figma e escrevo o código que dá vida a elas, do front ao back.",
          })}
        </p>

        <div className="hello-animate mt-8 flex flex-wrap gap-3" style={{ animationDelay: "0.55s" }}>
          <SectionLink to="/#projects" className="btn-primary">
            {tr({ en: "See my projects", pt: "Ver projetos" })} <HiArrowRight />
          </SectionLink>
          <SectionLink to="/#contact" className="btn-secondary">
            {tr({ en: "Get in touch", pt: "Falar comigo" })}
          </SectionLink>
        </div>

        <div className="hello-animate mt-8 flex flex-wrap items-center gap-4 text-[#9C97AD]" style={{ animationDelay: "0.65s" }}>
          <a href={SITE.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="transition-colors hover:text-white">
            <FaGithub size={20} />
          </a>
          <a href={SITE.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="transition-colors hover:text-white">
            <FaLinkedinIn size={20} />
          </a>
          <a href={SITE.behance} target="_blank" rel="noreferrer" aria-label="Behance" className="transition-colors hover:text-white">
            <FaBehance size={20} />
          </a>
          <span className="hidden h-px w-10 bg-white/15 sm:block" />
          <a href={`mailto:${SITE.email}`} className="text-sm transition-colors hover:text-white">
            {SITE.email}
          </a>
        </div>
      </div>

      {/* Right: keycaps */}
      <div className="hello-animate flex justify-center" style={{ animationDelay: "0.4s" }}>
        <Keycaps />
      </div>
    </section>
  );
}

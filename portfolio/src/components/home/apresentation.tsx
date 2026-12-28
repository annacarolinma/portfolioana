import type { CSSProperties } from "react";
import Brace from "../../assets/svg/brace.tsx";
import TextType from "./texttype";
import Gears from "./gears";
import { SITE } from "../../data/site";
import SectionLink from "../../utils/sectionLink";
import { useLang, useTr } from "../../i18n/LanguageContext";

export default function Apresentation() {
  const { lang } = useLang();
  const tr = useTr();
  const greeting = tr({ en: "Hello World, my name is", pt: "Olá mundo, meu nome é" });

  return (
    <section className="wrap">
      <div className="plate-top">
        <div className="name-block">
          <div className="hello" style={{ "--chars": greeting.length } as CSSProperties}>
            <Brace fill="#221710" className="brace" />
            {/* the hidden copy keeps the final width, so the centered line doesn't shift while typing */}
            <div className="type">
              <span className="invisible" aria-hidden="true">{greeting}</span>
              <div>
                <TextType key={lang} as="p" text={greeting} typingSpeed={60} initialDelay={800} loop={false} showCursor={false} />
              </div>
            </div>
          </div>
          <h1 className="name">
            <span className="selection">
              <span className="n">Ana</span> <span className="n">Carolina</span>
              {/* Figma-like selection box, with the motion from Ana's original selector animation */}
              <span className="box" aria-hidden="true">
                <i />
                <i />
                <i />
                <i />
                <span className="size">designer &amp; developer</span>
              </span>
            </span>
          </h1>
        </div>
        <Gears />
      </div>

      <ul className="tags">
        <li>Full stack</li>
        <li>UI/UX design</li>
        <li>{tr({ en: "Software Engineering", pt: "Engenharia de Software" })}</li>
      </ul>

      <div className="intro">
        <h2 className="sub">
          {tr({ en: "Full-stack developer with a designer's eye.", pt: "Desenvolvedora full stack com olhar de designer." })}
        </h2>
        <div>
          <p className="lead">
            {tr({
              en: "I build web products end to end: screens in Figma, front-end, API and database.",
              pt: "Cuido de produtos web por inteiro: telas no Figma, front-end, API e banco de dados.",
            })}
          </p>
          <div className="mt-7 flex flex-wrap gap-4">
            <SectionLink to="/#projects" className="btn-primary">
              {tr({ en: "See my projects", pt: "Ver projetos" })}
            </SectionLink>
            <SectionLink to="/#contact" className="btn-secondary">
              {tr({ en: "Get in touch", pt: "Falar comigo" })}
            </SectionLink>
          </div>
          <div className="links">
            <a href={SITE.github} target="_blank" rel="noreferrer">GitHub</a>
            <a href={SITE.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            <a href={SITE.behance} target="_blank" rel="noreferrer">Behance</a>
            <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
          </div>
        </div>
      </div>
    </section>
  );
}

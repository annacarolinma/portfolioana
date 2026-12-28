import { Link } from "react-router-dom";
import Journey from "../components/aboutMe/journey";
import ana from "../assets/images/ana.jpg";
import { useTr } from "../i18n/LanguageContext";

const WHAT_I_DO = [
  {
    title: { en: "Design", pt: "Design" },
    text: {
      en: "Research, user flows, wireframes and high-fidelity prototypes in Figma. I care a lot about hierarchy and accessibility.",
      pt: "Pesquisa, fluxos, wireframes e protótipos em alta fidelidade no Figma. Me importo muito com hierarquia e acessibilidade.",
    },
  },
  {
    title: { en: "Front-end", pt: "Front-end" },
    text: {
      en: "Turning those screens into responsive interfaces with React, TypeScript and Tailwind, without losing details along the way.",
      pt: "Transformo essas telas em interfaces responsivas com React, TypeScript e Tailwind, sem perder os detalhes no caminho.",
    },
  },
  {
    title: { en: "Back-end", pt: "Back-end" },
    text: {
      en: "APIs and data models with Node.js, NestJS, Python/FastAPI, SQL and graph databases.",
      pt: "APIs e modelagem de dados com Node.js, NestJS, Python/FastAPI, bancos SQL e de grafos.",
    },
  },
];

export default function About() {
  const tr = useTr();

  return (
    <div className="wrap flex flex-col gap-20 pt-28 pb-20 md:pt-36">
      {/* Intro */}
      <section className="grid items-start gap-12 md:grid-cols-[1.4fr_1fr]">
        <div className="flex flex-col gap-6">
          <h1 className="plate-h2 border-b-[3px] border-double border-[var(--rule)] pb-4">
            {tr({
              en: <>Hi, I'm <span className="font-silkscreen font-normal">Ana</span>.</>,
              pt: <>Oi, eu sou a <span className="font-silkscreen font-normal">Ana</span>.</>,
            })}
          </h1>
          <div className="max-w-2xl space-y-4 text-lg leading-relaxed text-[var(--ink-2)]">
            {tr({
              en: (
                <>
                  <p>
                    I'm a <strong className="font-semibold text-[var(--ink)]">full-stack developer</strong> from Brazil, and I
                    recently graduated in Software Engineering at PUC-Campinas.
                  </p>
                  <p>
                    Design came first: as a teenager I customized blogs, made Photoshop tutorials and designed book covers
                    for writers on Wattpad. College gave me the engineering side. Now I like owning a product from both ends:
                    understanding who uses it, designing the experience and writing the code that makes it work.
                  </p>
                  <p>
                    Lately I've been working mostly on full-stack projects with React, TypeScript, Python and graph databases.
                  </p>
                </>
              ),
              pt: (
                <>
                  <p>
                    Sou <strong className="font-semibold text-[var(--ink)]">desenvolvedora full stack</strong> e me formei
                    recentemente em Engenharia de Software na PUC-Campinas.
                  </p>
                  <p>
                    O design veio primeiro: na adolescência eu customizava blogs, fazia tutoriais de Photoshop e criava capas
                    de livro para escritores no Wattpad. A faculdade me trouxe o lado da engenharia. Hoje gosto de cuidar de um
                    produto dos dois lados: entender quem usa, desenhar a experiência e escrever o código que faz tudo funcionar.
                  </p>
                  <p>
                    Ultimamente tenho trabalhado principalmente em projetos full stack com React, TypeScript, Python e bancos
                    de grafos.
                  </p>
                </>
              ),
            })}
          </div>
          <div className="flex flex-wrap gap-4 pt-2">
            <Link to="/#projects" className="btn-primary">
              {tr({ en: "See my projects", pt: "Ver projetos" })}
            </Link>
            <Link to="/#contact" className="btn-secondary">
              {tr({ en: "Get in touch", pt: "Falar comigo" })}
            </Link>
          </div>
        </div>

        <figure className="plate mx-auto w-full max-w-[340px] p-4">
          <img src={ana} alt="Ana Carolina" className="aspect-[4/5] w-full border border-[var(--ink)] object-cover" />
          <figcaption className="fig">Fig. 1: Ana Carolina</figcaption>
        </figure>
      </section>

      {/* What I do */}
      <section>
        <h2 className="plate-h2">{tr({ en: "What I do", pt: "O que eu faço" })}</h2>
        <div className="plate mt-8 grid divide-y divide-[var(--rule)] md:grid-cols-3 md:divide-x md:divide-y-0">
          {WHAT_I_DO.map(({ title, text }) => (
            <div key={title.en} className="p-6">
              <h3 className="mb-3 border-b border-[var(--rule)] pb-2 text-[22px] font-bold">{tr(title)}</h3>
              <p className="text-[15px] text-[var(--ink-2)]">{tr(text)}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Journey */}
      <Journey />
    </div>
  );
}

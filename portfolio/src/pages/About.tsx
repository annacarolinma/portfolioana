import { HiArrowRight, HiOutlineSwatch, HiOutlineCodeBracket, HiOutlineServerStack } from "react-icons/hi2";
import { Link } from "react-router-dom";
import TiltedCard from "../components/animations/tiltedCard";
import Journey from "../components/aboutMe/journey";
import ana from "../assets/images/ana.jpg";
import { useTr } from "../i18n/LanguageContext";

const WHAT_I_DO = [
  {
    icon: HiOutlineSwatch,
    title: { en: "Design", pt: "Design" },
    text: {
      en: "Research, user flows, wireframes and high-fidelity prototypes in Figma. I care a lot about hierarchy and accessibility.",
      pt: "Pesquisa, fluxos, wireframes e protótipos em alta fidelidade no Figma. Me importo muito com hierarquia e acessibilidade.",
    },
  },
  {
    icon: HiOutlineCodeBracket,
    title: { en: "Front-end", pt: "Front-end" },
    text: {
      en: "Turning those screens into responsive interfaces with React, TypeScript and Tailwind, without losing details along the way.",
      pt: "Transformo essas telas em interfaces responsivas com React, TypeScript e Tailwind, sem perder os detalhes no caminho.",
    },
  },
  {
    icon: HiOutlineServerStack,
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
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-24 px-6 pt-32 md:pt-40">
      {/* Intro */}
      <section className="grid items-center gap-12 md:grid-cols-[1.4fr_1fr]">
        <div className="hello-animate flex flex-col gap-6">
          <span className="section-label">{tr({ en: "About me", pt: "Sobre mim" })}</span>
          <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-6xl">
            {tr({
              en: <>Hi, I'm <span className="font-silkscreen text-gradient">Ana</span>.</>,
              pt: <>Oi, eu sou a <span className="font-silkscreen text-gradient">Ana</span>.</>,
            })}
          </h1>
          <div className="max-w-2xl space-y-4 text-lg leading-relaxed text-[#B7B2C6]">
            {tr({
              en: (
                <>
                  <p>
                    I'm a <strong className="font-semibold text-white">full-stack developer</strong> from Brazil, and I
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
                    Sou <strong className="font-semibold text-white">desenvolvedora full stack</strong> e me formei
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
          <div className="flex flex-wrap gap-3 pt-2">
            <Link to="/#projects" className="btn-primary">
              {tr({ en: "See my projects", pt: "Ver projetos" })} <HiArrowRight />
            </Link>
            <Link to="/#contact" className="btn-secondary">
              {tr({ en: "Get in touch", pt: "Falar comigo" })}
            </Link>
          </div>
        </div>

        <div className="hello-animate flex justify-center" style={{ animationDelay: "0.2s" }}>
          <TiltedCard
            imageSrc={ana}
            altText="Ana Carolina"
            captionText="Ana Carolina"
            imageWidth="300px"
            imageHeight="375px"
            containerHeight="395px"
            containerWidth="300px"
            scaleOnHover={1.04}
            rotateAmplitude={8}
            showMobileWarning={false}
          />
        </div>
      </section>

      {/* What I do */}
      <section>
        <span className="section-label">{tr({ en: "What I do", pt: "O que eu faço" })}</span>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {WHAT_I_DO.map(({ icon: Icon, title, text }) => (
            <div
              key={title.en}
              className="rounded-2xl border border-white/[0.08] bg-[#110F18]/95 md:bg-[#110F18]/80 p-6 md:backdrop-blur transition-colors hover:border-[#9B6BFF]/35"
            >
              <span className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-[#9B6BFF]/15 text-[#C9B6FF]">
                <Icon size={20} />
              </span>
              <h3 className="mb-2 font-semibold text-white">{tr(title)}</h3>
              <p className="text-sm leading-relaxed text-[#9C97AD]">{tr(text)}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Journey */}
      <section>
        <Journey />
      </section>
    </div>
  );
}

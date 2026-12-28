import { Link } from "react-router-dom";
import { PROJECTS } from "../../data/projects";
import { SITE } from "../../data/site";
import { useTr } from "../../i18n/LanguageContext";
import Marked from "./marked";

/** Each project as a specification sheet with its numbered figure. */
export default function CardsProject() {
  const tr = useTr();

  return (
    <section className="band projects">
      <div className="wrap">
        <div className="head">
          <h2 className="plate-h2">{tr({ en: "Things I've designed and built", pt: "Coisas que desenhei e construí" })}</h2>
          <p>
            {tr({
              en: "Each case study shows the problem, what we learned, the decisions behind the design and how it was built.",
              pt: "Cada estudo de caso mostra o problema, o que descobrimos, as decisões por trás do design e como foi construído.",
            })}
          </p>
        </div>

        {PROJECTS.map((p, i) => (
          <article key={p.slug} className={`sheet ${i % 2 ? "flip" : ""}`}>
            <figure>
              <img src={p.image} alt={p.title} loading="lazy" decoding="async" />
              <figcaption className="fig">Fig. {i + 1}: {p.title}</figcaption>
            </figure>
            <div className="spec">
              <h3>{p.title}</h3>
              <p className="meta">{p.year} · {tr(p.type)}</p>
              <p className="d">
                <Marked text={tr(p.description)} marks={tr(p.marks)} />
              </p>
              <p className="role">
                <b>{tr({ en: "My role:", pt: "Meu papel:" })}</b> {tr(p.role)}
              </p>
              <p className="techs">{p.technologies.join(", ")}</p>
              <Link to={p.link} className="more">{tr({ en: "Read the case study", pt: "Ver estudo de caso" })}</Link>
            </div>
          </article>
        ))}

        <div className="soon">
          <div>
            <h3>{tr({ en: "More on the way", pt: "Mais vindo aí" })}</h3>
            <p>
              {tr({
                en: "I'm working on new personal projects. You can follow them on GitHub.",
                pt: "Estou trabalhando em novos projetos pessoais. Dá pra acompanhar pelo GitHub.",
              })}
            </p>
          </div>
          <a className="more" href={SITE.github} target="_blank" rel="noreferrer">
            {SITE.github.replace("https://", "")}
          </a>
        </div>
      </div>
    </section>
  );
}

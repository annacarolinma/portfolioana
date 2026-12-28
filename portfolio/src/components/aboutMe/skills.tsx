import { SKILL_GROUPS } from "../../data/skills";
import { useTr } from "../../i18n/LanguageContext";

/** Skills as a parts list. */
export default function Skills() {
  const tr = useTr();
  return (
    <section className="band dark">
      <div className="wrap">
        <div className="head">
          <h2 className="plate-h2">{tr({ en: "What I work with", pt: "Com o que eu trabalho" })}</h2>
          <p>{tr({ en: "From the first wireframe to the database.", pt: "Do primeiro wireframe ao banco de dados." })}</p>
        </div>
        <div className="parts">
          {SKILL_GROUPS.map((group) => (
            <div key={group.title.en} className="row">
              <h3>{tr(group.title)}</h3>
              <ul>
                {group.skills.map((skill) => (
                  <li key={skill.name}>{skill.name}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

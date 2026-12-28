import { motion } from "framer-motion";
import SectionHeader from "../home/sectionHeader";
import Marked from "../home/marked";
import { SKILL_GROUPS } from "../../data/skills";
import { useTr } from "../../i18n/LanguageContext";

export default function Skills() {
  const tr = useTr();
  return (
    <section className="mx-auto w-full max-w-6xl px-6">
      <SectionHeader
        label={tr({ en: "Skills", pt: "Habilidades" })}
        title={tr({ en: "What I work with", pt: "Com o que eu trabalho" })}
        description={
          <Marked
            text={tr({ en: "From the first wireframe to the database.", pt: "Do primeiro wireframe ao banco de dados." })}
            marks={[tr({ en: "first wireframe", pt: "primeiro wireframe" })]}
          />
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {SKILL_GROUPS.map((group, gi) => (
          <motion.div
            key={group.title.en}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.45, delay: gi * 0.08 }}
            className="rounded-2xl border border-[#DEDBE6] bg-white p-5 transition-colors hover:border-[#7C4DFF]/35"
          >
            <div className="mb-5 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#EDE6FF] text-[#6A3FF0]">
                  <group.icon size={18} />
                </span>
                <h3 className="font-semibold text-[#0E0B14]">{tr(group.title)}</h3>
              </div>
            </div>

            <ul className="flex flex-wrap gap-x-2 gap-y-3">
              {group.skills.map((skill) => (
                <li key={skill.name} className="tape">
                  <span>
                    <skill.icon className="shrink-0" size={14} />
                    {skill.name}
                  </span>
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

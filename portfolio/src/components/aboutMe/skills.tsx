import { motion } from "framer-motion";
import type { IconType } from "react-icons";
import {
  SiFigma, SiAdobephotoshop, SiAdobeillustrator, SiReact, SiNextdotjs, SiNodedotjs,
  SiPhp, SiGithub, SiGit, SiTailwindcss, SiJavascript, SiTypescript, SiPython,
  SiMysql, SiFirebase, SiPostgresql, SiMongodb, SiPrisma, SiKotlin, SiFastapi, SiNeo4J, SiNestjs,
} from "react-icons/si";
import { FaJava } from "react-icons/fa";
import { HiOutlineCodeBracket, HiOutlineServerStack, HiOutlineCircleStack, HiOutlineSwatch } from "react-icons/hi2";
import SectionHeader from "../home/sectionHeader";
import { useTr } from "../../i18n/LanguageContext";

type Skill = { name: string; icon: IconType };
type Group = { title: { en: string; pt: string }; icon: IconType; skills: Skill[] };

const GROUPS: Group[] = [
  {
    title: { en: "Front-end", pt: "Front-end" },
    icon: HiOutlineCodeBracket,
    skills: [
      { name: "React", icon: SiReact },
      { name: "TypeScript", icon: SiTypescript },
      { name: "JavaScript", icon: SiJavascript },
      { name: "Next.js", icon: SiNextdotjs },
      { name: "Tailwind CSS", icon: SiTailwindcss },
      { name: "Kotlin", icon: SiKotlin },
    ],
  },
  {
    title: { en: "Back-end", pt: "Back-end" },
    icon: HiOutlineServerStack,
    skills: [
      { name: "Node.js", icon: SiNodedotjs },
      { name: "NestJS", icon: SiNestjs },
      { name: "Python", icon: SiPython },
      { name: "FastAPI", icon: SiFastapi },
      { name: "Java", icon: FaJava },
      { name: "PHP", icon: SiPhp },
    ],
  },
  {
    title: { en: "Data", pt: "Dados" },
    icon: HiOutlineCircleStack,
    skills: [
      { name: "PostgreSQL", icon: SiPostgresql },
      { name: "MySQL", icon: SiMysql },
      { name: "MongoDB", icon: SiMongodb },
      { name: "Neo4j", icon: SiNeo4J },
      { name: "Prisma", icon: SiPrisma },
      { name: "Firebase", icon: SiFirebase },
    ],
  },
  {
    title: { en: "Design & tools", pt: "Design e ferramentas" },
    icon: HiOutlineSwatch,
    skills: [
      { name: "Figma", icon: SiFigma },
      { name: "Photoshop", icon: SiAdobephotoshop },
      { name: "Illustrator", icon: SiAdobeillustrator },
      { name: "Git", icon: SiGit },
      { name: "GitHub", icon: SiGithub },
    ],
  },
];

export default function Skills() {
  const tr = useTr();
  return (
    <section className="mx-auto w-full max-w-6xl px-6">
      <SectionHeader
        label={tr({ en: "Skills", pt: "Habilidades" })}
        title={tr({ en: "What I work with", pt: "Com o que eu trabalho" })}
        description={tr({
          en: "From the first wireframe to the database.",
          pt: "Do primeiro wireframe ao banco de dados.",
        })}
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {GROUPS.map((group, gi) => (
          <motion.div
            key={group.title.en}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.45, delay: gi * 0.08 }}
            className="rounded-2xl border border-white/[0.08] bg-[#110F18]/95 md:bg-[#110F18]/80 p-5 md:backdrop-blur transition-colors hover:border-[#9B6BFF]/35"
          >
            <div className="mb-5 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#9B6BFF]/15 text-[#D4C6FF]">
                  <group.icon size={18} />
                </span>
                <h3 className="font-semibold text-white">{tr(group.title)}</h3>
              </div>
            </div>

            <ul className="flex flex-col gap-2.5">
              {group.skills.map((skill) => (
                <li key={skill.name} className="flex items-center gap-3 text-sm text-[#CFC9DE]">
                  <skill.icon className="shrink-0 text-[#9C97AD]" size={16} />
                  {skill.name}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

// Skills by area, used by the Skills section and the footer terminal.
import type { IconType } from "react-icons";
import {
  SiFigma, SiAdobephotoshop, SiAdobeillustrator, SiReact, SiNextdotjs, SiNodedotjs,
  SiPhp, SiGithub, SiGit, SiTailwindcss, SiJavascript, SiTypescript, SiPython,
  SiMysql, SiFirebase, SiPostgresql, SiMongodb, SiPrisma, SiKotlin, SiFastapi, SiNeo4J, SiNestjs,
} from "react-icons/si";
import { FaJava } from "react-icons/fa";
import { HiOutlineCodeBracket, HiOutlineServerStack, HiOutlineCircleStack, HiOutlineSwatch } from "react-icons/hi2";

type Skill = { name: string; icon: IconType };
type Group = { title: { en: string; pt: string }; icon: IconType; skills: Skill[] };

export const SKILL_GROUPS: Group[] = [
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

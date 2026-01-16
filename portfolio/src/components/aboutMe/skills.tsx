import { motion } from "framer-motion";
import {
  SiFigma,
  SiAdobephotoshop,
  SiAdobeillustrator,
  SiReact,
  SiNodedotjs,
  SiPhp,
  SiGithub,
  SiGit,
  SiTailwindcss,
  SiJavascript,
  SiTypescript,
  SiPython,
  SiMysql,
  SiFirebase,
  SiPostgresql,
  SiMongodb,
  SiPrisma 
} from "react-icons/si";
import { FaJava } from "react-icons/fa";


type Skill = {
  name: string;
  icon: React.ReactNode;
};

const skills: Skill[] = [
  { name: "Figma", icon: <SiFigma /> },
  { name: "Photoshop", icon: <SiAdobephotoshop /> },
  { name: "Illustrator", icon: <SiAdobeillustrator /> },

  { name: "Git", icon: <SiGit /> },
  { name: "GitHub", icon: <SiGithub /> },

  { name: "JavaScript", icon: <SiJavascript /> },
  { name: "TypeScript", icon: <SiTypescript /> },
  { name: "React", icon: <SiReact /> },
  { name: "Tailwind CSS", icon: <SiTailwindcss /> },
  { name: "Node.js", icon: <SiNodedotjs /> },

  { name: "PHP", icon: <SiPhp /> },
  { name: "Java", icon: <FaJava /> },
  { name: "Python", icon: <SiPython /> },

  { name: "MySQL", icon: <SiMysql /> },
  { name: "PostgreSQL", icon: <SiPostgresql /> },
  { name: "MongoDB", icon: <SiMongodb /> },
  { name: "Firebase", icon: <SiFirebase /> },
  { name: "Prisma", icon: <SiPrisma/> },
];


const containerVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 10 },
  show: { opacity: 1, y: 0 },
};

export default function Skills() {
  return (
    <div className="sm:w-3/5 flex flex-col justify-center items-center p-8">
      {/* Title */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4 }}
        className="pb-6"
      >
       <h1 className="text-xl">
        Skills
       </h1>
      </motion.div>

      {/* Skills list */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="flex flex-wrap items-center justify-center gap-4"
      >
        {skills.map((skill) => (
          <motion.div
            key={skill.name}
            variants={itemVariants}
            whileHover={{
              scale: 1.05,
              y: -2,
            }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className="
              flex items-center gap-2
              px-4 py-1.5
              border border-white/60
              rounded-full
              text-sm
              font-medium
              text-white
              cursor-default
              hover:bg-white hover:text-black
              transition-colors
            "
          >
            <span className="text-base">{skill.icon}</span>
            <span>{skill.name}</span>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}

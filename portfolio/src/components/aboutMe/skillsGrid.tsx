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

const skills = [
  { icon: SiFigma, color: "#A259FF" },
  { icon: SiAdobephotoshop, color: "#31A8FF" },
  { icon: SiAdobeillustrator, color: "#FF9A00" },

  { icon: SiGit, color: "#F05032" },
  { icon: SiGithub, color: "#ffffff" },

  { icon: SiJavascript, color: "#F7DF1E" },
  { icon: SiTypescript, color: "#3178C6" },
  { icon: SiReact, color: "#61DAFB" },
  { icon: SiTailwindcss, color: "#38BDF8" },
  { icon: SiNodedotjs, color: "#3C873A" },

  { icon: SiPhp, color: "#777BB4" },
  { icon: FaJava, color: "#E76F00" },
  { icon: SiPython, color: "#3776AB" },

  { icon: SiMysql, color: "#4479A1" },
  { icon: SiPostgresql, color: "#336791" },
  { icon: SiMongodb, color: "#47A248" },
  { icon: SiFirebase, color: "#FFCA28" },
    { icon: SiPrisma, color: "#2D3748" },
];

export default function SkillsIconsGrid() {
  return (
    <div className="w-full flex flex-col gap-6">
      {/* Title */}
      <motion.h2
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4 }}
        className="text-xl sm:text-2xl md:text-3xl font-spacemono text-[#D9D9D9]"
      >
        Skills
      </motion.h2>

      {/* Grid */}
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        variants={{
          hidden: {},
          show: { transition: { staggerChildren: 0.06 } },
        }}
        className="grid grid-cols-3 sm:grid-cols-6 md:grid-cols-6 gap-4 justify-items-start"
      >
        {skills.map((skill, index) => {
          const Icon = skill.icon;
          return (
            <motion.div
              key={index}
              variants={{
                hidden: { opacity: 0, scale: 0.8 },
                show: { opacity: 1, scale: 1 },
              }}
              whileHover={{ scale: 1.1, y: -4 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="w-14 h-14 sm:w-16 sm:h-16 flex items-center justify-center rounded-xl bg-white/5 border border-white/10 backdrop-blur"
            >
              <Icon className="text-2xl sm:text-3xl" style={{ color: skill.color }} />
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
}

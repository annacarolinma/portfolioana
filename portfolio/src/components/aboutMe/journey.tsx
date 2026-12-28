import { motion, type Variants } from "framer-motion";
import { useTr } from "../../i18n/LanguageContext";

const journey = [
  {
    year: { en: "2016", pt: "2016" },
    title: { en: "It started with blogs", pt: "Tudo começou com blogs" },
    text: {
      en: "On Tumblr and Amino I joined design communities and touched HTML for the first time, customizing my blogs. I shared Photoshop tutorials, started a YouTube channel about design and made book covers for writers on Wattpad, my first real clients and briefs.",
      pt: "No Tumblr e no Amino entrei em comunidades de design e tive meu primeiro contato com HTML, customizando meus blogs. Compartilhei tutoriais de Photoshop, criei um canal no YouTube sobre design e fiz capas de livro para escritores no Wattpad, meus primeiros clientes e briefings de verdade.",
    },
  },
  {
    year: { en: "Design → UI/UX", pt: "Design → UI/UX" },
    title: { en: "From pretty to useful", pt: "Do bonito ao útil" },
    text: {
      en: "Over time I got more interested in how people use things than in how they look: usability, interaction, accessibility and how it feels to navigate a product.",
      pt: "Com o tempo, fiquei mais interessada em como as pessoas usam as coisas do que em como elas parecem: usabilidade, interação, acessibilidade e a sensação de navegar por um produto.",
    },
  },
  {
    year: { en: "Software Engineering", pt: "Engenharia de Software" },
    title: { en: "Learning to build it", pt: "Aprendendo a construir" },
    text: {
      en: "At PUC-Campinas I learned to turn ideas into working systems: logic, data structures, architecture and how front-end and back-end fit together. Every semester project became a chance to design and code at the same time.",
      pt: "Na PUC-Campinas aprendi a transformar ideias em sistemas funcionando: lógica, estruturas de dados, arquitetura e como front-end e back-end se conectam. Cada projeto de semestre virou uma chance de desenhar e programar ao mesmo tempo.",
    },
  },
  {
    year: { en: "Today", pt: "Hoje" },
    title: { en: "Full-stack, with a designer's eye", pt: "Full stack, com olhar de designer" },
    text: {
      en: "I work across the whole product, from interface design to React front-ends and the APIs and databases behind them. Right now I'm going deeper into back-end and AI through new projects.",
      pt: "Trabalho no produto inteiro, do design de interface ao front em React e às APIs e bancos de dados por trás dele. Agora estou me aprofundando em back-end e IA com projetos novos.",
    },
  },
];


export default function Journey() {
    const tr = useTr();

    const containerVariants = {
        hidden: {},
        show: {
            transition: {
            staggerChildren: 0.15,
            },
        },
    };

    const itemVariants: Variants = {
        hidden: { opacity: 0, y: 20 },
        show: {
            opacity: 1,
            y: 0,
            transition: {
            duration: 0.4,
            ease: [0.25, 0.1, 0.25, 1] as [number, number, number, number],
            },
        },
    };


    const dotVariants: Variants = {
        hidden: { scale: 0 },
        show: {
            scale: 1,
            transition: {
            type: "spring",
            stiffness: 300,
            damping: 20,
            },
        },
    };

  return (
    <section className="w-full max-w-3xl space-y-10">
      {/* Title */}
      <motion.h2
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4 }}
        className="text-2xl sm:text-3xl font-bold text-[#0E0B14]"
      >
        {tr({ en: "My journey", pt: "Minha trajetória" })}
      </motion.h2>

      {/* Timeline */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="relative border-l border-[#DEDBE6] pl-6 space-y-10"
      >
        {journey.map((item, index) => (
          <motion.div
            key={index}
            variants={itemVariants}
            className="relative"
          >
            {/* Dot */}
            <motion.span
              variants={dotVariants}
              className="absolute -left-[32px] top-1 w-4 h-4 rounded-full bg-gradient-to-br from-[#6A3FF0] to-[#6A3FF0]"
            />

            <span className="text-sm text-[#6A3FF0] font-medium">
              {tr(item.year)}
            </span>

            <h3 className="text-lg font-medium text-[#0E0B14] mt-1">
              {tr(item.title)}
            </h3>

            <p className="text-[#55505F] mt-2 leading-relaxed">
              {tr(item.text)}
            </p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}


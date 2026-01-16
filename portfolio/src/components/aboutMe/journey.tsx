import { motion, type Variants } from "framer-motion";

const journey = [
  {
    year: "2016",
    title: "The Beginning — Tumblr, Amino & Visual Communities",
    text: "My creative journey began on Tumblr and Amino, where I engaged with design-focused communities and had my first contact with HTML through blog customization. I created visual blogs, shared Photoshop tutorials, and later launched a YouTube channel to teach design techniques. During this time, I also worked on freelance projects on Wattpad, creating book covers and gaining my first experience with real clients and creative briefs."
  },
  {
    year: "Design → UI/UX",
    title: "From Visual Design to User Experience",
    text: "Over time, my interest evolved from purely visual design to user-centered experiences. I began to focus on usability, interaction, accessibility, and how people feel when navigating digital products — shifting my mindset from aesthetics alone to purposeful design."
  },
  {
    year: "Software Engineering",
    title: "Turning Ideas into Real Products",
    text: "During my academic journey in Software Engineering at PUC-Campinas, I learned how to transform ideas into functional systems. This phase strengthened my understanding of logic, data structures, software architecture, and how front-end and back-end connect to create scalable products."
  },
  {
    year: "Today",
    title: "UI/UX Designer & Front-end Developer",
    text: "Today, I work at the intersection of design and development, crafting intuitive, efficient, and visually thoughtful interfaces. I combine design thinking with front-end engineering while continuously learning, refining my process, and evolving as a professional."
  }
];


export default function Journey() {

    const containerVariants = {
        hidden: {},
        show: {
            transition: {
            staggerChildren: 0.80,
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
    <section className="w-full max-w-3xl px-8 space-y-10">
      {/* Title */}
      <motion.h2
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4 }}
        className="text-2xl sm:text-3xl font-spacemono text-[#D9D9D9]"
      >
        My Journey
      </motion.h2>

      {/* Timeline */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="relative border-l border-white/20 pl-6 space-y-10"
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
              className="absolute -left-[32px] top-1 w-4 h-4 rounded-full bg-[#D211EC]"
            />

            <span className="text-sm text-[#D211EC] font-medium">
              {item.year}
            </span>

            <h3 className="text-lg font-medium text-white mt-1">
              {item.title}
            </h3>

            <p className="text-[#D9D9D9]/80 mt-2 leading-relaxed">
              {item.text}
            </p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}


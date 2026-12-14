import { Link } from "react-router-dom";
import { HiArrowRight } from "react-icons/hi2";
import { useTr } from "../../i18n/LanguageContext";

type T = { en: string; pt: string };

export interface Project {
  slug: string;
  image: string;
  title: string;
  type: T; // e.g. "Android app · Team project"
  description: T;
  role: T;
  technologies: string[];
  link: string;
}

const ProjectCard = ({ project, index }: { project: Project; index: number }) => {
  const tr = useTr();
  const { image, title, type, description, role, technologies, link } = project;
  const reverse = index % 2 === 1;

  return (
    <Link to={link} className="group block">
      <article className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#110F18]/95 md:bg-[#110F18]/80 md:backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-[#9B6BFF]/40 hover:shadow-[0_20px_60px_-25px_rgba(155,107,255,0.45)]">
        <div className={`flex flex-col md:flex-row ${reverse ? "md:flex-row-reverse" : ""}`}>
          {/* image */}
          <div className="relative flex items-center overflow-hidden bg-[#0B0A10] md:w-[46%]">
            <img
              src={image}
              alt={`${title}`}
              loading="lazy"
              className="aspect-[355/224] w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </div>

          {/* content */}
          <div className="flex flex-1 flex-col justify-between gap-6 p-6 sm:p-8">
            <div className="flex flex-col gap-4">
              <p className="text-sm text-[#9C97AD]">{tr(type)}</p>
              <h3 className="text-2xl font-bold text-white sm:text-3xl">{title}</h3>
              <p className="leading-relaxed text-[#B7B2C6]">{tr(description)}</p>

              <p className="text-sm text-[#9C97AD]">
                <span className="font-medium text-[#C9B6FF]">{tr({ en: "My role:", pt: "Meu papel:" })}</span> {tr(role)}
              </p>

              <ul className="flex flex-wrap gap-2">
                {technologies.map((tech) => (
                  <li key={tech} className="rounded-full border border-white/[0.08] bg-white/[0.03] px-3 py-1 text-xs text-[#CFC9DE]">
                    {tech}
                  </li>
                ))}
              </ul>
            </div>

            <span className="inline-flex items-center gap-2 text-sm font-semibold text-[#C9B6FF]">
              {tr({ en: "Read the case study", pt: "Ler o estudo de caso" })}
              <HiArrowRight className="transition-transform group-hover:translate-x-1" />
            </span>
          </div>
        </div>
      </article>
    </Link>
  );
};

export default ProjectCard;

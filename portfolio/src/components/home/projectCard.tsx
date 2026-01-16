import { Link } from "react-router-dom";

interface ProjectCardProps {
  image: string;
  title: string;
  description: string;
  technologies?: string[];
  link?: string;
}

const ProjectCard = ({
  image,
  title,
  description,
  technologies = [],
  link,
}: ProjectCardProps) => {
  const Card = (
    <article
      className="
        group relative
        w-full
        rounded-2xl overflow-hidden
        bg-gradient-to-b from-[#1B1E23] to-[#14161A]
        border border-white/10
        transition-all duration-300
        hover:-translate-y-2 hover:shadow-xl hover:shadow-[#D211EC]/10
      "
    >
      <div className="flex flex-col sm:flex-row">
        {/* Image */}
        <div className="relative sm:w-89 h-48 sm:h-auto overflow-hidden">
          <img
            src={image}
            alt={title}
            className="
              w-full h-full object-cover
              transition-transform duration-500
              group-hover:scale-110
            "
          />

          {/* Overlay */}
          <div
            className="
              absolute inset-0
              bg-gradient-to-r sm:bg-gradient-to-l
              from-black/70 via-black/20 to-transparent
            "
          />
        </div>

        {/* Content */}
        <div className="flex flex-col justify-between p-6 gap-4">
          <div className="flex flex-col gap-3">
            <h2 className="text-xl font-semibold text-white">
              {title}
            </h2>

            {/* Technologies */}
            {technologies.length > 0 && (
              <ul className="flex flex-wrap gap-2">
                {technologies.map((tech) => (
                  <li
                    key={tech}
                    className="
                      text-xs font-medium
                      px-2 py-1 rounded-full
                      bg-white/5 text-[#CFCFD8]
                      border border-white/10
                    "
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            )}

            <p className="text-sm text-[#B5B5C0] leading-relaxed line-clamp-3">
              {description}
            </p>
          </div>

          {/* CTA */}
          <span
            className="
              inline-flex items-center gap-2
              text-sm font-semibold
              text-[#D211EC]
              opacity-80 group-hover:opacity-100
              transition-opacity
            "
          >
            View case
            <span className="transition-transform group-hover:translate-x-1">
              →
            </span>
          </span>
        </div>
      </div>
    </article>
  );

  return link ? (
    <Link to={link} className="block">
      {Card}
    </Link>
  ) : (
    Card
  );
};

export default ProjectCard;

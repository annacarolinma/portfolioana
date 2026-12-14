import { FaGithub, FaLinkedinIn, FaBehance } from "react-icons/fa";
import SectionLink from "../../utils/sectionLink";
import { NAV_LINKS, SITE } from "../../data/site";
import { useTr } from "../../i18n/LanguageContext";

export default function Footer() {
  const year = new Date().getFullYear();
  const tr = useTr();

  return (
    <footer className="mt-24 border-t border-white/[0.06]">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-6 py-10 md:flex-row md:items-center md:justify-between">
        <div className="space-y-2">
          <p className="font-silkscreen text-base">Ana Carolina</p>
          <p className="text-sm text-[#9C97AD]">
            {tr({ en: "Designed and built by me", pt: "Desenhado e desenvolvido por mim" })} · {year}
          </p>
        </div>

        <ul className="flex flex-wrap gap-5 text-sm text-[#9C97AD]">
          {NAV_LINKS.map((link) => (
            <li key={link.to}>
              <SectionLink to={link.to} className="transition-colors hover:text-[#ECE9F3]">
                {tr(link.label)}
              </SectionLink>
            </li>
          ))}
        </ul>

        <div className="flex gap-3 text-[#9C97AD]">
          <a href={SITE.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="transition-colors hover:text-[#ECE9F3]">
            <FaGithub size={20} />
          </a>
          <a href={SITE.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="transition-colors hover:text-[#ECE9F3]">
            <FaLinkedinIn size={20} />
          </a>
          <a href={SITE.behance} target="_blank" rel="noreferrer" aria-label="Behance" className="transition-colors hover:text-[#ECE9F3]">
            <FaBehance size={20} />
          </a>
        </div>
      </div>
    </footer>
  );
}

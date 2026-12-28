import { FaBehance, FaGithub, FaLinkedinIn } from "react-icons/fa";
import { HiOutlineCodeBracket, HiOutlineEnvelope, HiOutlineFolder } from "react-icons/hi2";
import SectionLink from "../../utils/sectionLink";
import { SITE } from "../../data/site";
import { useTr } from "../../i18n/LanguageContext";

export default function Dock() {
  const tr = useTr();
  const sections = [
    { to: "/#projects", label: tr({ en: "Projects", pt: "Projetos" }), Icon: HiOutlineFolder, active: true },
    { to: "/#stack", label: tr({ en: "Skills", pt: "Habilidades" }), Icon: HiOutlineCodeBracket },
    { to: "/#contact", label: tr({ en: "Contact", pt: "Contato" }), Icon: HiOutlineEnvelope },
  ];
  const external = [
    { href: SITE.github, label: "GitHub", Icon: FaGithub },
    { href: SITE.linkedin, label: "LinkedIn", Icon: FaLinkedinIn },
    { href: SITE.behance, label: "Behance", Icon: FaBehance },
  ];

  return (
    <nav aria-label={tr({ en: "Shortcuts", pt: "Atalhos" })} className="mt-8 flex justify-center">
      <ul className="dock">
        {sections.map(({ to, label, Icon, active }) => (
          <li key={to}>
            <SectionLink to={to} className="dock-item">
              <span className="dock-icon bg-[#EDE6FF] text-[#6A3FF0]">
                <Icon size={22} aria-hidden="true" />
              </span>
              <span className="dock-label">{label}</span>
              {active && <span className="dock-dot" aria-hidden="true" />}
            </SectionLink>
          </li>
        ))}
        <li className="dock-separator" aria-hidden="true" />
        {external.map(({ href, label, Icon }) => (
          <li key={label}>
            <a href={href} target="_blank" rel="noreferrer" className="dock-item">
              <span className="dock-icon bg-[#0E0B14] text-white">
                <Icon size={20} aria-hidden="true" />
              </span>
              <span className="dock-label">{label}</span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

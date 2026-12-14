import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { IoMdClose, IoMdMenu } from "react-icons/io";
import SectionLink from "../../utils/sectionLink";
import { NAV_LINKS } from "../../data/site";
import { useTr } from "../../i18n/LanguageContext";
import LanguageToggle from "./languageToggle";

export default function Topbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname, hash } = useLocation();
  const tr = useTr();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // close the mobile menu after navigating
  useEffect(() => setMenuOpen(false), [pathname, hash]);

  const isActive = (to: string) =>
    to.startsWith("/#") ? pathname === "/" && hash === to.slice(1) : pathname === to;

  return (
    <header
      className={`fixed top-0 left-0 z-50 w-full transition-all duration-300 ${
        scrolled ? "border-b border-white/[0.06] bg-[#08070D]/95 md:bg-[#08070D]/75 md:backdrop-blur-xl" : "border-b border-transparent"
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <Link to="/" className="font-silkscreen text-lg text-[#ECE9F3]" aria-label="Home">
          Ana Carolina
        </Link>

        {/* Desktop */}
        <div className="hidden items-center gap-6 md:flex">
          <ul className="flex items-center gap-1 text-sm">
            {NAV_LINKS.map((link) => (
              <li key={link.to}>
                <SectionLink to={link.to}
                  className={`relative rounded-md px-3 py-2 transition-colors ${
                    isActive(link.to) ? "text-white" : "text-[#9C97AD] hover:text-white"
                  }`}
                >
                  {tr(link.label)}
                </SectionLink>
              </li>
            ))}
          </ul>
          <LanguageToggle />
        </div>

        {/* Mobile */}
        <div className="flex items-center gap-3 md:hidden">
          <LanguageToggle />
          <button
            className="text-2xl text-[#ECE9F3]"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <IoMdClose /> : <IoMdMenu />}
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div className="border-t border-white/[0.06] bg-[#08070D]/95 md:backdrop-blur-xl md:hidden">
          <ul className="flex flex-col px-6 py-4">
            {NAV_LINKS.map((link) => (
              <li key={link.to}>
                <SectionLink to={link.to} onClick={() => setMenuOpen(false)} className="block py-3 text-lg text-[#ECE9F3]">
                  {tr(link.label)}
                </SectionLink>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}

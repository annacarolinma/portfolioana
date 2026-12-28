import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import { Link, useLocation } from "react-router-dom";
import SectionLink from "../../utils/sectionLink";
import { NAV_LINKS } from "../../data/site";
import { useLang, useTr } from "../../i18n/LanguageContext";
import LanguageToggle from "./languageToggle";
import "./topBar.css";

const HOME_SECTIONS = ["projects", "stack", "contact"];
const stagger = (i: number): CSSProperties => ({ animationDelay: `${0.15 + i * 0.04}s` });

/** Which nav link matches what is on screen: the section being read on the home, or the current page. */
function useActiveLink() {
  const { pathname } = useLocation();
  const [section, setSection] = useState<string | null>(null);

  useEffect(() => {
    if (pathname !== "/") return;
    const elements = HOME_SECTIONS.map((id) => document.getElementById(id)).filter((el) => el !== null);
    // the last section whose top has passed the middle of the screen is the one being read
    const update = () => {
      const passed = elements.filter((el) => el.getBoundingClientRect().top < window.innerHeight * 0.5);
      setSection(passed.length ? passed[passed.length - 1].id : null);
    };
    const observer = new IntersectionObserver(update, { rootMargin: "-49% 0px -49% 0px" });
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  if (pathname !== "/") return pathname;
  return section && `/#${section}`;
}

type Box = { x: number; width: number };

/** Desktop links with a lilac preview under the pointer and a purple line that slides to the active one. */
function DesktopLinks() {
  const tr = useTr();
  const { lang } = useLang();
  const active = useActiveLink();
  const listRef = useRef<HTMLUListElement>(null);
  const [hovered, setHovered] = useState<string | null>(null);
  const [boxes, setBoxes] = useState<Record<string, Box>>({});
  // no slide on the very first placement
  const [ready, setReady] = useState(false);

  useLayoutEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const measure = () =>
      setBoxes(
        Object.fromEntries(
          [...list.querySelectorAll<HTMLElement>("li[data-to]")].map((li) => [li.dataset.to, { x: li.offsetLeft, width: li.offsetWidth }])
        )
      );
    measure();
    // fonts loading and language changes resize the links
    const observer = new ResizeObserver(measure);
    observer.observe(list);
    list.querySelectorAll("li").forEach((li) => observer.observe(li));
    return () => observer.disconnect();
  }, [lang]);

  useEffect(() => {
    const frame = requestAnimationFrame(() => setReady(Boolean(active)));
    return () => cancelAnimationFrame(frame);
  }, [active]);

  const mark = (key: string | null, inset: number) => {
    const box = key ? boxes[key] : undefined;
    return box ? { transform: `translateX(${box.x + inset}px)`, width: box.width - inset * 2 } : undefined;
  };

  return (
    <ul ref={listRef} className="relative flex items-center gap-1 text-sm" onPointerLeave={() => setHovered(null)}>
      <li aria-hidden="true" className={`tb-mark tb-preview ${ready ? "is-ready" : ""} ${hovered ? "is-shown" : ""}`} style={mark(hovered, 0)} />
      <li aria-hidden="true" className={`tb-mark tb-active ${ready ? "is-ready" : ""} ${active && boxes[active] ? "is-shown" : ""}`} style={mark(active, 12)} />
      {NAV_LINKS.map((link, i) => (
        <li
          key={link.to}
          data-to={link.to}
          className="tb-item relative"
          style={stagger(i)}
          onPointerEnter={(e) => e.pointerType === "mouse" && setHovered(link.to)}
        >
          <SectionLink
            to={link.to}
            className={`tap block rounded-full px-3 py-2 transition-colors ${active === link.to ? "font-medium text-[#0E0B14]" : "text-[#55505F] hover:text-[#0E0B14]"}`}
          >
            {tr(link.label)}
          </SectionLink>
        </li>
      ))}
    </ul>
  );
}

export default function Topbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname, hash } = useLocation();
  const tr = useTr();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // close the mobile menu after navigating, or with Escape
  useEffect(() => setMenuOpen(false), [pathname, hash]);
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  return (
    <header className={`tb fixed top-0 left-0 z-50 w-full ${scrolled ? "is-scrolled" : ""} ${menuOpen ? "max-md:bg-white" : ""}`}>
      <nav className="tb-row mx-auto flex max-w-6xl items-center justify-between px-6">
        <Link to="/" className="tap tb-logo font-silkscreen text-lg text-[#0E0B14]" aria-label="Home">
          {[..."Ana Carolina"].map((letter, i) => (
            <span key={i} aria-hidden="true" style={{ animationDelay: `${i * 0.03}s` }}>
              {letter}
            </span>
          ))}
        </Link>

        {/* Desktop */}
        <div className="hidden items-center gap-6 md:flex">
          <DesktopLinks />
          <div className="tb-item" style={stagger(NAV_LINKS.length)}>
            <LanguageToggle />
          </div>
        </div>

        {/* Mobile */}
        <div className="flex items-center gap-2 md:hidden">
          <LanguageToggle />
          <button
            type="button"
            className="tb-burger relative h-11 w-11"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? tr({ en: "Close menu", pt: "Fechar menu" }) : tr({ en: "Open menu", pt: "Abrir menu" })}
            aria-expanded={menuOpen}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </nav>

      <div className={`tb-menu md:hidden ${menuOpen ? "is-open" : ""}`}>
        <div className="overflow-hidden">
          <ul className="flex flex-col px-6 py-4">
            {NAV_LINKS.map((link) => (
              <li key={link.to}>
                <SectionLink to={link.to} onClick={() => setMenuOpen(false)} className="block py-3 text-lg text-[#0E0B14]">
                  {tr(link.label)}
                </SectionLink>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </header>
  );
}

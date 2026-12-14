import type { MouseEvent, ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";

interface SectionLinkProps {
  to: string; // "/about" or "/#projects"
  className?: string;
  children: ReactNode;
  "aria-label"?: string;
  /** called on every click (e.g. to close the mobile menu) */
  onClick?: () => void;
}

/**
 * Link that always works for sections on the same page.
 * A plain link to "/#projects" does nothing when the URL is already "/#projects",
 * so here we scroll to the section ourselves in that case.
 * The address never keeps the "#section" part, so a reload opens the page at the top.
 */
export default function SectionLink({ to, className, children, onClick: onAnyClick, ...rest }: SectionLinkProps) {
  const { pathname } = useLocation();

  const onClick = (e: MouseEvent<HTMLAnchorElement>) => {
    onAnyClick?.();
    const [path, id] = to.split("#");
    if (!id) return;
    const targetPath = path || "/";
    if (pathname !== targetPath) return; // different page: the router + ScrollToTop handle it

    const el = document.getElementById(id);
    if (!el) return;
    e.preventDefault();
    el.scrollIntoView({ behavior: "smooth", block: "start" });
    // keep the address clean (no #section), so reloading opens the page at the top
    window.history.replaceState(window.history.state, "", targetPath);
  };

  return (
    <Link to={to} onClick={onClick} className={className} {...rest}>
      {children}
    </Link>
  );
}

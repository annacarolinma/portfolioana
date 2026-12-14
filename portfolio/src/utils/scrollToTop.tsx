import { useLocation } from "react-router-dom";
import { useLayoutEffect } from "react";

// Always start at the top on reload, instead of the browser restoring the old position.
if (typeof window !== "undefined" && "scrollRestoration" in window.history) {
  window.history.scrollRestoration = "manual";
}

/** Remove "#section" from the address bar, so a reload opens the page at the top. */
function clearHash() {
  const { pathname, search } = window.location;
  window.history.replaceState(window.history.state, "", pathname + search);
}

/**
 * On every page change: jump to the top, or to the #section in the URL.
 * The jump to the top must be instant: the site uses `scroll-behavior: smooth`,
 * and a smooth scroll gets interrupted while the new (lazy-loaded) page renders,
 * leaving the user at the bottom of the next page.
 */
export default function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useLayoutEffect(() => {
    if (hash) {
      // wait until the target section exists (pages are lazy-loaded)
      const id = hash.slice(1);
      let tries = 0;
      let frame = 0;
      const tryScroll = () => {
        const el = document.getElementById(id);
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
          clearHash();
        } else if (tries++ < 60) {
          frame = requestAnimationFrame(tryScroll);
        }
      };
      tryScroll();
      return () => cancelAnimationFrame(frame);
    }

    const toTop = () => window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    toTop();
    // run again once the lazy page has rendered
    const frame = requestAnimationFrame(toTop);
    const timer = window.setTimeout(toTop, 120);
    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(timer);
    };
  }, [pathname, hash]);

  return null;
}

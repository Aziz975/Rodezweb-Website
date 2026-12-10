import { useEffect, useLayoutEffect } from "react";
import { useLocation } from "react-router-dom";

// The section a path belongs to. Opening a job (/careers/:slug) shows a popup
// over the Careers page, so moving between those two must keep the scroll.
const section = (pathname) =>
  pathname.startsWith("/careers") ? "/careers" : pathname;

let lastSection = null;

// Opens every new page at the top instead of keeping the previous page's
// scroll position. Links with a #anchor are left to scroll to their anchor.
const ScrollToTop = () => {
  const { pathname, hash } = useLocation();

  useLayoutEffect(() => {
    const current = section(pathname);
    const changed = current !== lastSection;
    lastSection = current;
    if (!changed || hash) return;
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname, hash]);

  // Clicking a link to the page you are already on also goes back to the top.
  useEffect(() => {
    const onClick = (event) => {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = event.target.closest?.("a[href]");
      if (!link || link.target === "_blank" || link.origin !== window.location.origin) return;
      if (link.hash) return;
      if (link.pathname === window.location.pathname) {
        window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
      }
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return null;
};

export default ScrollToTop;

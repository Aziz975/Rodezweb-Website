import { useEffect } from "react";

/*
  Site-wide page motion, switched on once in App.jsx. The styles are in index.css.

  Scroll reveal: put data-reveal on an element and it animates in when it scrolls
  into view. Values: "up" (default), "down", "left", "right", "zoom", "fade".
  Delay it with style={{ "--reveal-delay": "0.2s" }}.

  Spotlight: elements with the fx-spot class get --mx / --my set to the pointer
  position, so a soft glow can follow the mouse.

  Elements are only hidden after this has run (html.reveal-ready), so if the
  script fails nothing stays invisible.
*/
export default function usePageMotion(pathname) {
  // Scroll reveal
  useEffect(() => {
    const root = document.documentElement;
    // Data attributes, not classes: React rewrites an element's class list whenever its state changes
    const reveal = (el) => {
      el.setAttribute("data-revealed", "");
      // Drop the entrance transition afterwards, so the element's own hover transitions work again
      const done = () => el.setAttribute("data-reveal-done", "");
      el.addEventListener("transitionend", done, { once: true });
      setTimeout(done, 2500);
    };

    if (!("IntersectionObserver" in window)) {
      document.querySelectorAll("[data-reveal]").forEach(reveal);
      return undefined;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          // Also reveal anything already scrolled past (e.g. after jumping to an #anchor)
          if (entry.isIntersecting || entry.boundingClientRect.bottom < 0) {
            reveal(entry.target);
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 }
    );

    // Tracked per run: React may run this effect twice, and each run needs its own list
    const watched = new WeakSet();
    const watch = (scope) => {
      const list = scope.matches?.("[data-reveal]") ? [scope] : [];
      scope.querySelectorAll?.("[data-reveal]").forEach((el) => list.push(el));
      list.forEach((el) => {
        if (watched.has(el) || el.hasAttribute("data-revealed")) return;
        watched.add(el);
        io.observe(el);
      });
    };

    root.classList.add("reveal-ready");
    watch(document.body);

    // Pages render content later (data from the API, route changes), so watch for new elements
    const mo = new MutationObserver((records) => {
      records.forEach((r) => r.addedNodes.forEach((n) => n.nodeType === 1 && watch(n)));
    });
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, []);

  // Spotlight that follows the pointer on .fx-spot elements
  useEffect(() => {
    const onMove = (e) => {
      const el = e.target.closest?.(".fx-spot");
      if (!el) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${e.clientX - r.left}px`);
      el.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    document.addEventListener("pointermove", onMove, { passive: true });
    return () => document.removeEventListener("pointermove", onMove);
  }, []);

  // Short fade-and-rise each time a new page opens
  useEffect(() => {
    const main = document.querySelector(".site-main");
    if (!main || pathname.startsWith("/services/shopify-development")) return;
    main.classList.remove("page-enter");
    void main.offsetWidth; // restart the animation
    main.classList.add("page-enter");
    const end = () => main.classList.remove("page-enter");
    main.addEventListener("animationend", end, { once: true });
    return () => main.removeEventListener("animationend", end);
  }, [pathname]);
}

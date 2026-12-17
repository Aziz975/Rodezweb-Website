import { Link } from "react-router-dom";

/*
  Shared look for the first section of a page (taken from the WordPress page):
  grid lines, orange glow, outlined badge and pill buttons.
  The CSS (.rw-hero-grid, .rw-up, .rw-grad-text) is in index.css.
  The section itself needs "relative overflow-hidden", and its content "relative".
*/

// glow: position of the orange light, e.g. "left-1/3" or "left-1/2"
export function HeroBackground({ glow = "left-1/3" }) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="rw-hero-grid absolute inset-0" />
      <div className={`absolute top-0 h-[480px] w-[900px] -translate-x-1/2 rounded-full bg-[#ff6b3d]/20 blur-[130px] ${glow}`} />
    </div>
  );
}

export function HeroBadge({ children }) {
  return (
    <span className="rw-up inline-flex items-center gap-2 rounded-full border border-[#ff6b3d]/40 bg-[#ff6b3d]/10 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#ff6b3d]">
      <i className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#ff6b3d]" />
      {children}
    </span>
  );
}

const grad = "bg-gradient-to-r from-[#ff6b3d] to-[#f15a38]";

// Pill button with a colour that slides up on hover. "#id" links stay on the page.
export function HeroButton({ to, ghost, children }) {
  const Tag = to.startsWith("#") ? "a" : Link;
  const target = to.startsWith("#") ? { href: to } : { to };

  return (
    <Tag
      {...target}
      className={`group relative inline-flex items-center overflow-hidden rounded-full border px-7 py-3.5 text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5 ${
        ghost
          ? "border-white/10 bg-white/10 text-white hover:border-[#ff6b3d] light:border-black/10 light:bg-black/[0.08] light:text-[#1c1c1c] light:hover:text-white"
          : `border-transparent text-white hover:border-black ${grad}`
      }`}
    >
      <span
        aria-hidden="true"
        className={`absolute inset-0 translate-y-full transition-transform duration-300 ease-out group-hover:translate-y-0 ${ghost ? grad : "bg-black"}`}
      />
      <span className="relative z-10 flex items-center gap-2">{children}</span>
    </Tag>
  );
}

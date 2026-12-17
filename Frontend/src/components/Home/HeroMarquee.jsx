import { Link } from "react-router-dom";
import { useHomeContent } from "../../lib/homeContent";

/*
  Home hero: full-screen, centered headline with a pill badge,
  a gradient line, an underlined phrase and two buttons. Same look as the
  Digital Marketing page hero: grid lines and an orange glow.

  It fills the whole first screen, including the area behind the navbar:
  the negative top margin pulls it up under the navbar, and the same
  amount of top padding keeps the content clear of it.
  Navbar height = bar + top gap: 64 + 12 = 76px on mobile,
  64 + 16 = 80px from sm, 76 + 16 = 92px from lg (see Navbar.jsx).

  The text is edited in the admin panel (/admin/home). The built-in text is
  in lib/homeContent.js. Empty fields are left out.

  Colours come from the CSS variables below, so bright mode works too.
*/

const grad = "bg-gradient-to-r from-[#ff6b3d] to-[#f15a38]";

// Pill button with a colour that slides up on hover (same as the Digital Marketing page)
const HeroButton = ({ to, ghost, children }) => (
  <Link
    to={to}
    className={`group relative inline-flex h-[54px] min-w-[220px] items-center justify-center overflow-hidden rounded-full border px-8 text-[16px] font-semibold transition-all duration-300 hover:-translate-y-0.5 sm:h-[60px] sm:text-[17px] ${
      ghost
        ? "border-[color:var(--hero-line)] bg-[color:var(--hero-chip)] text-[color:var(--hero-text)] hover:border-[#ff6b3d] hover:text-white"
        : `border-transparent text-white ${grad} hover:border-black`
    }`}
  >
    <span
      aria-hidden="true"
      className={`absolute inset-0 translate-y-full transition-transform duration-300 ease-out group-hover:translate-y-0 ${ghost ? grad : "bg-black"}`}
    />
    <span className="relative z-10">{children}</span>
  </Link>
);

export default function HeroMarquee() {
  const { hero, ready } = useHomeContent();

  return (
    <section data-nav-offset className="hero-root relative -mt-[76px] flex min-h-svh w-full items-center justify-center overflow-hidden bg-[color:var(--hero-bg)] px-5 pb-16 pt-[116px] text-[color:var(--hero-text)] sm:-mt-[80px] sm:pt-[120px] lg:-mt-[92px] lg:pt-[132px]">
      <style>{`
        .hero-root {
          --hero-bg: #1a1a1a;
          --hero-text: #ffffff;
          --hero-muted: rgba(255, 255, 255, 0.65);
          --hero-line: rgba(255, 255, 255, 0.1);
          --hero-chip: rgba(255, 255, 255, 0.1);
          --hero-grid: rgba(255, 255, 255, 0.06);
          transition: background-color 0.3s ease, color 0.3s ease;
        }
        html.light .hero-root {
          --hero-bg: #ffffff;
          --hero-text: #1c1c1c;
          --hero-muted: rgba(28, 28, 28, 0.7);
          --hero-line: rgba(0, 0, 0, 0.1);
          --hero-chip: rgba(0, 0, 0, 0.08);
          --hero-grid: rgba(0, 0, 0, 0.07);
        }
        .hero-grid {
          background-image:
            linear-gradient(var(--hero-grid) 1px, transparent 1px),
            linear-gradient(90deg, var(--hero-grid) 1px, transparent 1px);
          background-size: 70px 70px;
          -webkit-mask-image: radial-gradient(ellipse 85% 75% at 50% 30%, #000 30%, transparent 100%);
          mask-image: radial-gradient(ellipse 85% 75% at 50% 30%, #000 30%, transparent 100%);
        }
        @keyframes heroUp {
          from { opacity: 0; transform: translateY(26px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .hero-ready .hero-up { animation: heroUp 0.8s ease-out both; }
        @media (prefers-reduced-motion: reduce) {
          .hero-ready .hero-up { animation: none; }
        }
      `}</style>

      {/* Grid lines and orange glow */}
      <div aria-hidden="true" className="hero-grid pointer-events-none absolute inset-0" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-[#ff6b3d]/20 blur-[130px]"
      />

      {/* Hidden for a moment on a first visit, so the built-in text never flashes before the saved one */}
      <div
        className={`relative mx-auto flex w-full max-w-[1150px] flex-col items-center text-center ${
          ready ? "hero-ready" : "opacity-0"
        }`}
      >
        {/* Badge */}
        {hero.badge && (
          <span className="hero-up inline-flex items-center gap-2 rounded-full border border-[#ff6b3d]/40 bg-[#ff6b3d]/10 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#ff6b3d] sm:px-5 sm:text-[12px] sm:tracking-[0.2em]">
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#ff6b3d]" />
            {hero.badge}
          </span>
        )}

        {/* Headline */}
        <h1
          className="hero-up mt-8 font-extrabold leading-[1.12] tracking-[-0.04em] sm:mt-10"
          style={{ fontSize: "clamp(2.2rem, 1rem + 4.6vw, 5.2rem)", animationDelay: "0.1s" }}
        >
          {hero.line1}
          {hero.highlight && (
            <>
              <br />
              <span className={`inline-block bg-clip-text px-1 pb-[0.12em] text-transparent ${grad}`}>
                {hero.highlight}
              </span>
            </>
          )}
          {(hero.line3 || hero.underline) && <br />}
          {hero.line3}{" "}
          {hero.underline && (
            <span className="underline decoration-[#ff6b3d] decoration-[0.09em] underline-offset-[0.12em]">
              {hero.underline}
            </span>
          )}
        </h1>

        {/* Sub text */}
        {hero.description && (
          <p style={{ animationDelay: "0.2s" }} className="hero-up mt-7 max-w-[680px] text-[15px] font-medium leading-relaxed text-[color:var(--hero-muted)] sm:mt-9 sm:text-[18px]">
            {hero.description}
          </p>
        )}

        {/* Buttons */}
        <div
          style={{ animationDelay: "0.3s" }}
          className="hero-up mt-9 flex flex-col items-center gap-4 sm:mt-11 sm:flex-row sm:gap-5"
        >
          {hero.button1 && <HeroButton ghost to="/services">{hero.button1}</HeroButton>}
          {hero.button2 && <HeroButton to="/contact">{hero.button2}</HeroButton>}
        </div>
      </div>
    </section>
  );
}

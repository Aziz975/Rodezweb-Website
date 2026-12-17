import { Link } from "react-router-dom";
import { useHomeContent } from "../../lib/homeContent";

/*
  Home hero: full-screen, centered headline with a pill badge,
  a highlighted line, an underlined phrase and two buttons.

  It fills the whole first screen, including the area behind the navbar:
  the negative top margin pulls it up under the navbar, and the same
  amount of top padding keeps the content clear of it.
  Navbar height = bar + top gap: 64 + 12 = 76px on mobile,
  64 + 16 = 80px from sm, 76 + 16 = 92px from lg (see Navbar.jsx).

  The text is edited in the admin panel (/admin/home). The built-in text is
  in lib/homeContent.js. Empty fields are left out.

  Colours come from the CSS variables below, so bright mode works too.
*/

export default function HeroMarquee() {
  const { hero, ready } = useHomeContent();

  return (
    <section data-nav-offset className="hero-root relative -mt-[76px] flex min-h-svh w-full items-center justify-center overflow-hidden bg-[color:var(--hero-bg)] px-5 pb-16 pt-[116px] text-[color:var(--hero-text)] sm:-mt-[80px] sm:pt-[120px] lg:-mt-[92px] lg:pt-[132px]">
      <style>{`
        .hero-root {
          --hero-bg: #121212;
          --hero-text: #ffffff;
          --hero-muted: #b5b5b5;
          --hero-glow: rgba(232, 85, 45, 0.32);
          --hero-badge-bg: rgba(232, 85, 45, 0.16);
          --hero-badge-text: #ffb59f;
          --hero-mark-bg: rgba(232, 85, 45, 0.22);
          --hero-ghost-bg: transparent;
          --hero-ghost-border: rgba(255, 255, 255, 0.25);
          --hero-solid-bg: #ffffff;
          --hero-solid-text: #0d0d0b;
        }
        html.light .hero-root {
          --hero-bg: #fff8f5;
          --hero-text: #0d0d0b;
          --hero-muted: #555555;
          --hero-glow: rgba(232, 85, 45, 0.22);
          --hero-badge-bg: rgba(232, 85, 45, 0.14);
          --hero-badge-text: #b83a14;
          --hero-mark-bg: rgba(232, 85, 45, 0.18);
          --hero-ghost-bg: #ffffff;
          --hero-ghost-border: rgba(13, 13, 11, 0.12);
          --hero-solid-bg: #0d0d0b;
          --hero-solid-text: #ffffff;
        }
      `}</style>

      {/* Soft glow at the top */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[-18%] h-[520px] w-[min(1100px,120vw)] -translate-x-1/2 rounded-full blur-3xl"
        style={{ background: "radial-gradient(closest-side, var(--hero-glow), transparent)" }}
      />

      {/* Hidden for a moment on a first visit, so the built-in text never flashes before the saved one */}
      <div
        className={`relative mx-auto flex w-full max-w-[1150px] flex-col items-center text-center transition-opacity duration-300 ${
          ready ? "opacity-100" : "opacity-0"
        }`}
      >
        {/* Badge */}
        {hero.badge && (
          <span className="inline-flex items-center gap-3 rounded-full bg-[color:var(--hero-badge-bg)] px-5 py-2.5 text-[14px] font-semibold text-[color:var(--hero-badge-text)] sm:px-7 sm:py-3 sm:text-[17px]">
            <span className="h-2 w-2 rounded-full bg-[#e8552d] sm:h-2.5 sm:w-2.5" />
            {hero.badge}
          </span>
        )}

        {/* Headline */}
        <h1
          className="mt-8 font-extrabold leading-[1.12] tracking-[-0.04em] sm:mt-10"
          style={{ fontSize: "clamp(2.2rem, 1rem + 4.6vw, 5.2rem)" }}
        >
          {hero.line1}
          {hero.highlight && (
            <>
              <br />
              <span className="mt-1 inline-block rounded-md bg-[color:var(--hero-mark-bg)] px-3 py-0.5 sm:px-4">
                {hero.highlight}
              </span>
            </>
          )}
          {(hero.line3 || hero.underline) && <br />}
          {hero.line3}{" "}
          {hero.underline && (
            <span className="underline decoration-[#e8552d] decoration-[0.09em] underline-offset-[0.12em]">
              {hero.underline}
            </span>
          )}
        </h1>

        {/* Sub text */}
        {hero.description && (
          <p className="mt-7 max-w-[680px] text-[15px] font-medium leading-relaxed text-[color:var(--hero-muted)] sm:mt-9 sm:text-[18px]">
            {hero.description}
          </p>
        )}

        {/* Buttons */}
        <div className="mt-9 flex flex-col items-center gap-4 sm:mt-11 sm:flex-row sm:gap-6">
          {hero.button1 && (
            <Link
              to="/services"
              className="inline-flex h-[56px] min-w-[220px] items-center justify-center rounded-full border border-[color:var(--hero-ghost-border)] bg-[color:var(--hero-ghost-bg)] px-9 text-[16px] font-semibold text-[color:var(--hero-text)] transition-colors hover:border-[#e8552d] sm:h-[64px] sm:text-[18px]"
            >
              {hero.button1}
            </Link>
          )}
          {hero.button2 && (
            <Link
              to="/contact"
              className="inline-flex h-[56px] min-w-[220px] items-center justify-center rounded-full bg-[color:var(--hero-solid-bg)] px-9 text-[16px] font-semibold text-[color:var(--hero-solid-text)] transition-transform hover:-translate-y-0.5 sm:h-[64px] sm:text-[18px]"
            >
              {hero.button2}
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}

import { useEffect, useRef } from "react";
import {
  Apple,
  ArrowUpRight,
  Smartphone,
} from "lucide-react";

// Add your hero image path later
const HERO_IMAGE = "/images/wp-landing.png";

const FONT_URL =
  "https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&display=swap";

// Shared style for the round platform icons (smaller on phones, bigger from sm up)
const ICON_CIRCLE =
  "flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#292929] text-white transition-colors hover:bg-[#333333] sm:h-[52px] sm:w-[52px] light:bg-[#eeeeee] light:text-[#1c1c1c] light:hover:bg-[#e2e2e2]";

/* Reusable parallax hook.
   - wrapRef: the section (overflow-hidden)
   - imgRef: the image inside it (taller than the section)
   - speed: 0.3 = image scrolls at about 70% of the page speed
   - maxRatio: max movement as a fraction of the section height (null = automatic).
     Keep it equal to or smaller than the image's extra height on each side
     (e.g. h-[140%] top-[-20%] -> 0.2), so no gaps ever show.
   - scale: optional zoom (e.g. 1.06). Use it with images that keep their natural height:
     maxRatio should then be (scale - 1) / 2. */
function useParallax(wrapRef, imgRef, { speed = 0.3, maxRatio = 0.2, scale = 1, centerY = false } = {}) {
  useEffect(() => {
    // Respect users who prefer no motion
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;

    const update = () => {
      frame = 0;

      const wrap = wrapRef.current;
      const img = imgRef.current;
      if (!wrap || !img) return;

      const rect = wrap.getBoundingClientRect();
      if (rect.bottom < 0 || rect.top > window.innerHeight) return; // off screen

      const distance = window.innerHeight / 2 - (rect.top + rect.height / 2);
      // maxRatio null = auto: use the image's real extra height on each side
      const max =
        maxRatio == null
          ? Math.max(0, (img.offsetHeight - rect.height) / 2)
          : rect.height * maxRatio;
      const y = Math.max(-max, Math.min(max, distance * speed));

      // centerY: the image sits at top-1/2, so keep it shifted up by half its own height
      const ty = centerY ? `calc(-50% + ${y}px)` : `${y}px`;
      img.style.transform = `translate3d(0, ${ty}, 0) scale(${scale})`;
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [wrapRef, imgRef, speed, maxRatio, scale, centerY]);
}

export default function Hero() {
  // hero banner parallax
  const heroRef = useRef(null);
  const imgRef = useRef(null);
  useParallax(heroRef, imgRef, { speed: 0.3, maxRatio: 0.2 });

  // technology showcase parallax
  const techRef = useRef(null);
  const techImgRef = useRef(null);
  useParallax(techRef, techImgRef, { speed: 0.3, maxRatio: null, centerY: true });

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#1e1e1e] font-['Plus_Jakarta_Sans',system-ui,sans-serif] text-[#fdfaf9] transition-colors duration-300 light:bg-[#fafafa] light:text-[#1c1c1c]">
      <link rel="stylesheet" href={FONT_URL} />

      {/* ================= HERO BANNER ================= */}
      <section
        ref={heroRef}
        className="relative flex min-h-[200px] items-center justify-center overflow-hidden bg-[#1e1e1e] px-4 sm:min-h-[260px] sm:px-5 md:min-h-[290px] lg:min-h-[320px] xl:min-h-[360px] 2xl:min-h-[420px]"
      >
        {/* Hero image */}
        {HERO_IMAGE && (
          <img
            ref={imgRef}
            src={HERO_IMAGE}
            alt="App development background"
            className="absolute left-0 top-[-20%] h-[140%] w-full object-cover will-change-transform"
          />
        )}

        {/* Hero title */}
        <div className="relative z-10 w-full px-2 py-10 text-center sm:px-4 sm:py-16 lg:py-20">
          <h1 className="break-words text-[clamp(1.75rem,7vw,5.8rem)] font-bold leading-[1.1] tracking-[-0.04em] text-white">
            APP DEVELOPMENT
          </h1>
        </div>
      </section>

      {/* ================= MAIN CONTENT ================= */}
      <section className="bg-[#1e1e1e] px-5 py-12 transition-colors duration-300 sm:px-8 sm:py-16 md:py-20 lg:px-[7.2%] lg:py-[110px] xl:py-[130px] light:bg-[#fafafa]">
        <div className="mx-auto grid max-w-[1600px] grid-cols-1 items-center gap-8 sm:gap-10 lg:grid-cols-[1.45fr_0.9fr] lg:gap-[6%]">

          {/* LEFT CONTENT */}
          <div>
            <h2 className="text-[clamp(2rem,5.2vw,5rem)] font-bold leading-[1.08] tracking-[-0.045em] text-[#fdfaf9] light:text-[#1c1c1c]">
              Your Next Stage of Growth Starts
            </h2>

            <h3 className="mt-4 text-[clamp(1.25rem,2.8vw,2.7rem)] font-bold leading-tight tracking-[-0.04em] text-[#a0a0a0] sm:mt-5 light:text-[#666666]">
              With the Right Application
            </h3>
          </div>

          {/* RIGHT CONTENT */}
          <div className="flex flex-col gap-5 sm:gap-6 md:max-w-[680px] lg:max-w-none lg:pt-1">
            <p className="text-[clamp(0.95rem,1.15vw,1.3rem)] leading-[1.7] text-[#f0eeee] sm:leading-[1.75] light:text-[#555555]">
              Custom web and mobile applications designed to streamline
              operations, improve customer experiences, and unlock new
              opportunities for growth.
            </p>

            {/* CTA + Platform Icons */}
            <div className="flex flex-wrap items-center gap-3">

              {/* Discovery call button: full width on phones, auto width from sm up */}
              <a
                href="#contact"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#f15a3a] px-5 py-3 text-sm font-medium text-white transition-all duration-300 hover:bg-[#ff704d] hover:shadow-[0_0_25px_rgba(241,90,58,0.2)] sm:w-auto sm:px-6 sm:text-base"
              >
                Book A Discovery Call
                <ArrowUpRight size={18} />
              </a>

              {/* Icons stay together in one row on every screen */}
              <div className="flex items-center gap-2 sm:gap-3">
                {/* Android */}
                <div title="Android Development" className={ICON_CIRCLE}>
                  <Smartphone className="h-[22px] w-[22px] sm:h-[26px] sm:w-[26px]" strokeWidth={1.8} />
                </div>

                {/* AWS */}
                <div title="AWS Cloud" className={ICON_CIRCLE}>
                  <span className="relative text-[15px] font-bold tracking-tight sm:text-[17px]">
                    aws
                    <span className="absolute -bottom-1 left-0 right-0 mx-auto h-[2px] w-[22px] rounded-full bg-[#fdfaf9] light:bg-[#1c1c1c]" />
                  </span>
                </div>

                {/* App Store */}
                <div title="App Store" className={ICON_CIRCLE}>
                  <svg
                    viewBox="0 0 24 24"
                    className="h-[22px] w-[22px] sm:h-[25px] sm:w-[25px]"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M12 5.5 5 18" />
                    <path d="m8.5 5.5 7 13" />
                    <path d="M4.5 14.5h15" />
                  </svg>
                </div>

                {/* Apple */}
                <div title="Apple Development" className={ICON_CIRCLE}>
                  <Apple className="h-[21px] w-[21px] sm:h-[25px] sm:w-[25px]" fill="currentColor" strokeWidth={1.5} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= TECHNOLOGY SHOWCASE ================= */}
      {/* Dark space above/below + a wide band showing the middle of the photo (same crop as the live site) */}
      <section className="w-full bg-[#1d1d1d] pb-6 pt-4 sm:pb-10 sm:pt-12 lg:pb-[80px] lg:pt-[100px] xl:pt-[130px]">
        <div
          ref={techRef}
          className="relative aspect-[4/3] w-full overflow-hidden min-[480px]:aspect-[16/9] md:aspect-[2/1] lg:aspect-[1900/710]"
        >
          {/* full width, centered with top-1/2 so only the middle shows.
              min-h-full + object-cover make sure the band is always filled, even on tall/narrow screens */}
          <img
            ref={techImgRef}
            src="/images/Smartphone-Display-Layout.png"
            alt="Smartphone display layout showing a custom mobile app home screen"
            className="absolute left-0 top-1/2 block h-auto min-h-full w-full max-w-none object-cover will-change-transform"
            style={{ transform: "translate3d(0, -50%, 0)" }}
          />
        </div>
      </section>
    </div>
  );
}
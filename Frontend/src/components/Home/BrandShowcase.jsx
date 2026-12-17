import { useRef, useState } from "react";
import { useHomeContent } from "../../lib/homeContent";

/*
  Showcase under the hero:
  - A phone in the middle with a video: starts paused, the middle button
    plays it with sound / pauses it; the corner button mutes.
  - Project cards travel along an arc behind the phone: they appear at the
    left edge, rise over the phone and disappear at the right edge.
  - "Brands We've Grown": two rows of client logos scrolling in opposite
    directions.

  ── EDIT HERE ───────────────────────────────────────────────────────
  Phone video: change it in the admin panel (/admin/home).
  CARDS     : images that fly across (any images in /public/images).
  BRANDS    : client logos for the two scrolling rows.
*/

const CARDS = [
  {
    name: "Website Development",
    src: "/work/website.jpg",
  },
  {
    name: "E-commerce Development",
    src: "/work/ecommerce.jpg",
  },
  {
    name: "D2C Brand Solutions",
    src: "/work/d2c.jpg",
  },
  {
    name: "Mobile App Development",
    src: "/work/mobile-app.jpg",
  },
  {
    name: "Branding & Creative Design",
    src: "/work/web-app.jpg",
  },
  {
    name: "Social Media Marketing",
    src: "/work/social-media.jpg",
  },

];

const BRANDS = [
  { name: "Khorraj", src: "/images/KOORRAJ.avif" },
  { name: "Rudra-ratan", src: "/images/rudra-ratan.jpg" },
  { name: "Zero-label", src: "/images/ZERO_LABEL_LOGO.avif" },
  { name: "Shri-Jain", src: "/images/logo-dark.svg" },
  { name: "La-Diamentes", src: "/images/Ld_New_Logo.avif" },
  { name: "La-Diamentes", src: "/images/Ld_New_Logo.avif" },
  { name: "Konsole", src: "/images/Konsole.png" },
  { name: "Circulogy", src: "/images/circulogy.png" },
  
  { name: "La-Diamentes", src: "/images/Ld_New_Logo.avif" },
  { name: "Konsole", src: "/images/Konsole.png" },
  { name: "Circulogy", src: "/images/circulogy.png" },
  { name: "Khorraj", src: "/images/KOORRAJ.avif" },
  { name: "Rudra-ratan", src: "/images/rudra-ratan.jpg" },
  { name: "Zero-label", src: "/images/ZERO_LABEL_LOGO.avif" },
  { name: "Shri-Jain", src: "/images/logo-dark.svg" },


];

// Seconds for one card to cross from left to right
const CARD_DURATION = 36;

const half = Math.ceil(BRANDS.length / 2);
const ROW_ONE = BRANDS.slice(0, half);
const ROW_TWO = BRANDS.slice(half);

function LogoRow({ brands, reverse = false }) {
  // Rendered twice so the -50% loop is seamless
  const items = [...brands, ...brands];
  return (
    <div className="bs-fade overflow-hidden">
      <ul className={`flex w-max gap-3 sm:gap-4 ${reverse ? "bs-logos-rev" : "bs-logos"}`}>
        {items.map((brand, i) => (
          <li
            key={`${brand.src}-${i}`}
            aria-hidden={i >= brands.length}
            className="flex h-[58px] w-[140px] shrink-0 items-center justify-center rounded-xl border border-[color:var(--bs-chip-border)] bg-white px-4 sm:h-[68px] sm:w-[170px]"
          >
            <img
              src={brand.src}
              alt={i >= brands.length ? "" : brand.name}
              loading="lazy"
              className="max-h-[38px] max-w-full object-contain sm:max-h-[44px]"
            />
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function BrandShowcase() {
  const videoRef = useRef(null);
  const { videoSrc, ready } = useHomeContent();
  const [muted, setMuted] = useState(false);
  const [playing, setPlaying] = useState(false);

  // Starts paused; the first click plays WITH sound (allowed because the visitor clicked)
  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.muted = false;
      setMuted(false);
      video.play().catch(() => { });
    } else {
      video.pause();
    }
  };

  const toggleSound = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setMuted(video.muted);
  };

  return (
    <section className="bs-root w-full overflow-hidden bg-[color:var(--bs-bg)] pb-20 pt-6 text-[color:var(--bs-text)] lg:pb-28">
      <style>{`
        .bs-root {
          --bs-bg: #121212;
          --bs-text: #ffffff;
          --bs-chip-border: rgba(255, 255, 255, 0.08);
          --bs-card-bg: #1b1b1d;
          --bs-card-edge: rgba(255, 255, 255, 0.28);
          --bs-card-shadow: 0 22px 45px rgba(0, 0, 0, 0.5), 0 0 34px rgba(240, 90, 45, 0.16);
        }
        html.light .bs-root {
          --bs-bg: #fff8f5;
          --bs-text: #0d0d0b;
          --bs-chip-border: rgba(13, 13, 11, 0.12);
          --bs-card-bg: #ffffff;
          --bs-card-edge: rgba(240, 90, 45, 0.25);
          --bs-card-shadow: 0 20px 40px rgba(70, 35, 20, 0.16), 0 0 28px rgba(240, 90, 45, 0.1);
        }

        /* How far the whole arc sits below its highest position. Small on phones,
           where lower cards would disappear behind the phone. */
        .bs-root { --bs-drop: 0%; }
        @media (min-width: 640px)  { .bs-root { --bs-drop: 3%; } }
        @media (min-width: 1024px) { .bs-root { --bs-drop: 6%; } }

        /* Cards fly along an arc: left edge -> over the phone -> right edge */
        @keyframes bs-arc {
          0%     { left: -14%; top: calc(82% + var(--bs-drop)); transform: translate(-50%, -50%) rotate(-32deg); opacity: 0; }
          8%     { opacity: 1; }
          12.5%  { left: 6%;   top: calc(56% + var(--bs-drop)); transform: translate(-50%, -50%) rotate(-24deg); }
          25%    { left: 22%;  top: calc(32% + var(--bs-drop)); transform: translate(-50%, -50%) rotate(-16deg); }
          37.5%  { left: 36%;  top: calc(17% + var(--bs-drop)); transform: translate(-50%, -50%) rotate(-8deg); }
          50%    { left: 50%;  top: calc(12% + var(--bs-drop)); transform: translate(-50%, -50%) rotate(0deg); }
          62.5%  { left: 64%;  top: calc(17% + var(--bs-drop)); transform: translate(-50%, -50%) rotate(8deg); }
          75%    { left: 78%;  top: calc(32% + var(--bs-drop)); transform: translate(-50%, -50%) rotate(16deg); }
          87.5%  { left: 94%;  top: calc(56% + var(--bs-drop)); transform: translate(-50%, -50%) rotate(24deg); }
          92%    { opacity: 1; }
          100%   { left: 114%; top: calc(82% + var(--bs-drop)); transform: translate(-50%, -50%) rotate(32deg); opacity: 0; }
        }
        /* Frame: gradient border, thin gap, then the picture */
        .bs-card {
          animation: bs-arc ${CARD_DURATION}s linear infinite;
          border: 2px solid transparent;
          background:
            linear-gradient(var(--bs-card-bg), var(--bs-card-bg)) padding-box,
            linear-gradient(140deg, #ff8a5c 0%, #f05a2d 30%, var(--bs-card-edge) 58%, #8b5cf6 100%) border-box;
          box-shadow: var(--bs-card-shadow);
        }

        @keyframes bs-scroll { from { transform: translateX(0); } to { transform: translateX(-50%); } }
        .bs-logos     { animation: bs-scroll 40s linear infinite; }
        .bs-logos-rev { animation: bs-scroll 40s linear infinite reverse; }

        /* Soft fade at both ends of the logo rows */
        .bs-fade {
          -webkit-mask-image: linear-gradient(to right, transparent, #000 8%, #000 92%, transparent);
                  mask-image: linear-gradient(to right, transparent, #000 8%, #000 92%, transparent);
        }

        /* Reduced motion: freeze everything where it is (cards stay spread on the arc) */
        @media (prefers-reduced-motion: reduce) {
          .bs-card, .bs-logos, .bs-logos-rev { animation-play-state: paused; }
        }
      `}</style>

      {/* Stage: flying cards + phone */}
      <div className="relative mx-auto h-[500px] w-full max-w-[1400px] sm:h-[600px] lg:h-[780px]">
        {/* Cards (behind the phone) */}
        <div aria-hidden="true" className="absolute inset-0 z-10">
          {CARDS.map((card, i) => (
            <div
              key={card.src}
              className="bs-card absolute h-[114px] w-[114px] rounded-[18px] p-1 sm:h-[156px] sm:w-[156px] sm:rounded-[22px] sm:p-1.5 lg:h-[240px] lg:w-[240px] lg:rounded-[28px] lg:p-2"
              style={{
                animationDelay: `${-(CARD_DURATION / CARDS.length) * i}s`,
              }}
            >
              <img
                src={card.src}
                alt={card.name}
                loading="eager"
                className="h-full w-full rounded-[12px] object-fill sm:rounded-[14px] lg:rounded-[18px]"
              />
            </div>
          ))}
        </div>

        {/* Phone */}
        <div className="absolute bottom-0 left-1/2 z-20 w-[240px] -translate-x-1/2 sm:w-[280px] lg:w-[340px]">
          <div className="relative aspect-[9/17] rounded-[44px] bg-[#0d0d0b] p-[10px] shadow-[0_30px_60px_rgba(0,0,0,0.45)] ring-1 ring-white/15">
            <div className="relative h-full w-full overflow-hidden rounded-[34px] bg-black">
              {/* "#t=0.1" + preload=metadata shows the first frame without downloading the whole video */}
              <video
                ref={videoRef}
                src={ready ? `${videoSrc}#t=0.1` : undefined}
                loop
                playsInline
                preload="metadata"
                onPlay={() => setPlaying(true)}
                onPause={() => setPlaying(false)}
                className="h-full w-full object-cover"
              />

              {/* Dynamic island */}
              <span className="absolute left-1/2 top-2.5 h-[22px] w-[80px] -translate-x-1/2 rounded-full bg-black" />

              {/* Play / pause: the whole screen is clickable, the icon sits in the middle.
                  Always visible while paused; while playing it only shows on hover / keyboard focus. */}
              <button
                type="button"
                onClick={togglePlay}
                aria-label={playing ? "Pause video" : "Play video with sound"}
                className="group absolute inset-0 flex items-center justify-center focus:outline-none"
              >
                <span
                  className={`flex h-16 w-16 items-center justify-center rounded-full bg-black/55 text-white ring-1 ring-white/25 backdrop-blur transition-all duration-300 group-hover:scale-105 group-hover:bg-black/75 group-focus-visible:ring-2 group-focus-visible:ring-white sm:h-20 sm:w-20 ${playing ? "opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100" : "opacity-100"
                    }`}
                >
                  {playing ? (
                    <svg viewBox="0 0 24 24" className="h-7 w-7 sm:h-8 sm:w-8" fill="currentColor" aria-hidden="true">
                      <rect x="6" y="5" width="4" height="14" rx="1" />
                      <rect x="14" y="5" width="4" height="14" rx="1" />
                    </svg>
                  ) : (
                    <svg viewBox="0 0 24 24" className="ml-1 h-7 w-7 sm:h-8 sm:w-8" fill="currentColor" aria-hidden="true">
                      <path d="M7 4.5v15a1 1 0 0 0 1.5.86l12.5-7.5a1 1 0 0 0 0-1.72L8.5 3.64A1 1 0 0 0 7 4.5z" />
                    </svg>
                  )}
                </span>
              </button>

              {/* Sound toggle (above the play/pause layer) */}
              <button
                type="button"
                onClick={toggleSound}
                aria-label={muted ? "Turn sound on" : "Turn sound off"}
                className="absolute bottom-4 right-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-black/55 text-white backdrop-blur transition-colors hover:bg-black/75"
              >
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M11 5 6 9H3v6h3l5 4V5z" fill="currentColor" />
                  {muted ? (
                    <path d="M22 9l-6 6M16 9l6 6" />
                  ) : (
                    <path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13" />
                  )}
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Brands */}
      <h2 className="mt-14 px-5 text-center text-[26px] font-bold tracking-tight sm:text-[34px]">
        Brands We’ve Grown
      </h2>
      <div className="mt-8 flex flex-col gap-3 sm:gap-4">
        <LogoRow brands={ROW_ONE} />
        <LogoRow brands={ROW_TWO} reverse />
      </div>
    </section>
  );
}

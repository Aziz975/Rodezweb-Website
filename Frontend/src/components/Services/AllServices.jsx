
import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";

// Same hero photo the original site uses
const HERO_IMAGE =
  "https://theme.madsparrow.me/most/wp-content/uploads/2022/11/stock-photo-1040234435.jpg";

const FONT_URL =
  "https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&display=swap";

// Replace with your real WhatsApp number (used by the commented-out button at the bottom)
// const WHATSAPP_URL =
//   "https://wa.me/91XXXXXXXXXX?text=Hi%2C%20I%20want%20a%20free%20consultation%20for%20my%20project";

// Icon drawings (24x24, outline style)
const iconProps = {
  viewBox: "0 0 24 24",
  width: 30,
  height: 30,
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
};

const icons = {
  code: (
    <svg {...iconProps}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <path d="M3 9h18" />
      <path d="m10 13.5-2 2 2 2M14 13.5l2 2-2 2" />
    </svg>
  ),
  layers: (
    <svg {...iconProps}>
      <path d="m12 3 9 5-9 5-9-5 9-5Z" />
      <path d="m3 12.5 9 5 9-5" />
      <path d="m3 17 9 5 9-5" />
    </svg>
  ),
  search: (
    <svg {...iconProps}>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
      <path d="M8 12.5 10 10l2 2 2.5-3" />
    </svg>
  ),
  chart: (
    <svg {...iconProps}>
      <path d="M3 3v18h18" />
      <path d="m7 15 4-4 3 3 5-6" />
      <path d="M15 8h4v4" />
    </svg>
  ),
  sparkle: (
    <svg {...iconProps}>
      <path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z" />
      <path d="M19 16l.7 1.8 1.8.7-1.8.7L19 21l-.7-1.8-1.8-.7 1.8-.7L19 16Z" />
    </svg>
  ),
  megaphone: (
    <svg {...iconProps}>
      <path d="M3 10v4a1 1 0 0 0 1 1h3l6 4V5L7 9H4a1 1 0 0 0-1 1Z" />
      <path d="M17 9a4 4 0 0 1 0 6" />
      <path d="M19.5 6.5a8 8 0 0 1 0 11" />
    </svg>
  ),
  cart: (
    <svg {...iconProps}>
      <path d="M3 4h2l2.4 11.2a1 1 0 0 0 1 .8h8.9a1 1 0 0 0 1-.8L20 8H6" />
      <circle cx="9.5" cy="19.5" r="1.3" />
      <circle cx="17" cy="19.5" r="1.3" />
    </svg>
  ),
  pen: (
    <svg {...iconProps}>
      <path d="M4 20h4L19 9a2.8 2.8 0 0 0-4-4L4 16v4Z" />
      <path d="m13.5 6.5 4 4" />
      <path d="M12 20h8" />
    </svg>
  ),
  phone: (
    <svg {...iconProps}>
      <rect x="6" y="2.5" width="12" height="19" rx="3" />
      <path d="M10.5 18.5h3" />
    </svg>
  ),
};

// accent: the card's colour (glow, border, icon). href: where the card links.
const services = [
  {
    title: "Website Development",
    text: "Build fast, secure, and scalable websites that combine functionality with performance to support your business growth.",
    icon: icons.code,
    accent: "#6366f1",
    href: "/services/web-development",
  },
  {
    title: "Website Design",
    text: "Create visually stunning, user-focused designs that capture attention and deliver exceptional experiences across every device.",
    icon: icons.layers,
    accent: "#ef4444",
    href: "/services/web-development",
  },
  {
    title: "Search Engine Optimization (SEO)",
    text: "Increase your visibility on search engines and attract high-quality traffic with proven optimization strategies.",
    icon: icons.search,
    accent: "#14b8a6",
    href: "/services/digital-marketing",
  },
  {
    title: "Performance Marketing",
    text: "Generate leads, drive conversions, and maximize return on investment through data-driven advertising campaigns.",
    icon: icons.chart,
    accent: "#ec4899",
    href: "/services/digital-marketing",
  },
  {
    title: "Branding & Identity",
    text: "Develop a memorable brand identity that communicates your values and sets you apart from competitors.",
    icon: icons.sparkle,
    accent: "#10b981",
    href: "/contact",
  },
  {
    title: "Social Media Marketing",
    text: "Strengthen your brand presence and connect with your audience through engaging social media campaigns.",
    icon: icons.megaphone,
    accent: "#f05a2d",
    href: "/services/digital-marketing",
  },
  {
    title: "E-Commerce Solutions",
    text: "Launch and scale online stores designed to provide seamless shopping experiences and higher conversions.",
    icon: icons.cart,
    accent: "#f59e0b",
    href: "/services/shopify-development",
  },
  {
    title: "Content Marketing",
    text: "Create valuable content that educates, engages, and converts your audience while strengthening your brand authority.",
    icon: icons.pen,
    accent: "#0ea5e9",
    href: "/services/digital-marketing",
  },
  {
    title: "Mobile App Development",
    text: "Powerful mobile applications that deliver seamless user experiences across iOS and Android platforms.",
    icon: icons.phone,
    accent: "#8b5cf6",
    href: "/services/app-development",
  },
];

// Hover effects for the service cards (spotlight follows the mouse via --mx / --my)
const CARD_CSS = `
  .as-grid {
    --as-bg: #1e1e1e;
    --as-card: #232323;
    --as-border: rgba(255, 255, 255, 0.08);
    --as-title: #fdfaf9;
    --as-text: #bdbdbd;
    --as-number: rgba(255, 255, 255, 0.05);
    --as-link: #fdfaf9;
    --as-shadow: rgba(0, 0, 0, 0.55);
  }
  html.light .as-grid {
    --as-bg: #fafafa;
    --as-card: #ffffff;
    --as-border: rgba(20, 20, 20, 0.09);
    --as-title: #1c1c1c;
    --as-text: #555555;
    --as-number: rgba(20, 20, 20, 0.05);
    --as-link: #1c1c1c;
    --as-shadow: rgba(20, 20, 20, 0.18);
  }

  .as-card {
    --mx: 50%;
    --my: 0%;
    transition: transform 0.5s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.5s ease;
  }
  .as-card:hover,
  .as-card:focus-visible {
    transform: translateY(-10px);
    box-shadow: 0 30px 60px -28px var(--as-shadow),
                0 18px 40px -24px color-mix(in srgb, var(--accent) 70%, transparent);
  }
  .as-card:focus-visible { outline: 2px solid var(--accent); outline-offset: 4px; }

  /* 1px border that lights up around the cursor */
  .as-border { background: var(--as-border); }
  .as-border::after {
    content: "";
    position: absolute;
    inset: 0;
    border-radius: inherit;
    background: radial-gradient(280px circle at var(--mx) var(--my), var(--accent), transparent 70%);
    opacity: 0;
    transition: opacity 0.4s ease;
  }
  .as-card:hover .as-border::after { opacity: 1; }

  /* Soft coloured spotlight inside the card */
  .as-spot {
    background: radial-gradient(420px circle at var(--mx) var(--my),
                color-mix(in srgb, var(--accent) 18%, transparent), transparent 60%);
    opacity: 0;
    transition: opacity 0.4s ease;
  }
  .as-card:hover .as-spot { opacity: 1; }

  /* Light sweep across the card on hover */
  .as-shine {
    background: linear-gradient(115deg, transparent 35%, rgba(255, 255, 255, 0.10) 50%, transparent 65%);
    transform: translateX(-120%);
  }
  html.light .as-shine {
    background: linear-gradient(115deg, transparent 35%, rgba(255, 255, 255, 0.7) 50%, transparent 65%);
  }
  .as-card:hover .as-shine { transform: translateX(120%); transition: transform 0.9s ease; }

  /* Icon tile: tinted -> filled with the accent colour */
  .as-icon {
    color: var(--accent);
    background: color-mix(in srgb, var(--accent) 14%, transparent);
    box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--accent) 30%, transparent);
    transition: transform 0.5s cubic-bezier(0.22, 1, 0.36, 1), background 0.35s ease, color 0.35s ease, box-shadow 0.35s ease;
  }
  .as-card:hover .as-icon {
    color: #ffffff;
    background: var(--accent);
    box-shadow: 0 12px 28px -8px var(--accent);
    transform: rotate(-8deg) scale(1.08);
  }

  .as-title { color: var(--as-title); transition: color 0.3s ease; }
  .as-card:hover .as-title { color: var(--accent); }
  html.light .as-card:hover .as-title { color: color-mix(in srgb, var(--accent) 80%, #000); }

  .as-arrow { transition: transform 0.4s cubic-bezier(0.22, 1, 0.36, 1), background 0.3s ease, color 0.3s ease, border-color 0.3s ease; }
  .as-card:hover .as-arrow {
    transform: translateX(4px) rotate(-45deg);
    background: var(--accent);
    border-color: var(--accent);
    color: #ffffff;
  }
  .as-more { transition: opacity 0.35s ease, transform 0.35s ease; }
  @media (hover: hover) {
    .as-more { opacity: 0; transform: translateX(-8px); }
    .as-card:hover .as-more { opacity: 1; transform: none; }
  }

  @media (prefers-reduced-motion: reduce) {
    .as-card, .as-icon, .as-arrow, .as-shine, .as-more { transition: none !important; }
    .as-card:hover, .as-card:hover .as-icon, .as-card:hover .as-arrow { transform: none; }
  }
`;

// Moves the spotlight to the mouse position inside the card
const trackPointer = (e) => {
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  el.style.setProperty("--mx", `${e.clientX - r.left}px`);
  el.style.setProperty("--my", `${e.clientY - r.top}px`);
};

// Reusable scroll reveal animation
function Reveal({
  children,
  className = "",
  delay = 0,
  y = 45,
  duration = 0.7,
}) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={
        shouldReduceMotion
          ? { opacity: 1, y: 0 }
          : { opacity: 0, y }
      }
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.2 }}
      transition={{
        duration: shouldReduceMotion ? 0 : duration,
        delay: shouldReduceMotion ? 0 : delay,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.div>
  );
}

// Letter-by-letter heading reveal
function LetterReveal({ text, className = "" }) {
  const shouldReduceMotion = useReducedMotion();

  const letters = Array.from(text);

  return (
    <span className={className} aria-label={text} role="text">
      <span
        aria-hidden="true"
        className="inline-flex flex-wrap justify-center"
      >
        {letters.map((letter, index) => (
          <motion.span
            key={`${letter}-${index}`}
            className="inline-block whitespace-pre"
            initial={
              shouldReduceMotion
                ? { opacity: 1, y: 0, rotateX: 0 }
                : { opacity: 0, y: 45, rotateX: -75 }
            }
            whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
            viewport={{ once: false, amount: 0.6 }}
            transition={{
              duration: shouldReduceMotion ? 0 : 0.55,
              delay: shouldReduceMotion ? 0 : index * 0.035,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {letter === " " ? "\u00A0" : letter}
          </motion.span>
        ))}
      </span>
    </span>
  );
}

export default function AllServices() {
  const heroRef = useRef(null);
  const imgRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  // Parallax effect
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    let frame = 0;

    const update = () => {
      frame = 0;

      const hero = heroRef.current;
      const img = imgRef.current;

      if (!hero || !img) return;

      const rect = hero.getBoundingClientRect();

      if (rect.bottom < 0 || rect.top > window.innerHeight) return;

      const distance =
        window.innerHeight / 2 - (rect.top + rect.height / 2);

      const max = rect.height * 0.2;
      const y = Math.max(-max, Math.min(max, distance * 0.3));

      img.style.transform = `translate3d(0, ${y}px, 0)`;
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
  }, []);

  return (
    <div className="min-h-screen bg-[#1e1e1e] font-['Plus_Jakarta_Sans',system-ui,sans-serif] text-[#fdfaf9] transition-colors duration-300 light:bg-[#fafafa] light:text-[#222222]">
      <link rel="stylesheet" href={FONT_URL} />

      {/* ---------- Hero ---------- */}
      {/* <section
        ref={heroRef}
        data-nav-hero
        className="relative flex min-h-[461px] items-center justify-center overflow-hidden bg-gradient-to-b from-[#d99a55] via-[#e0831f] to-[#8a4a14] px-6 text-center"
      >
        <motion.img
          ref={imgRef}
          src={HERO_IMAGE}
          alt=""
          initial={
            shouldReduceMotion
              ? { opacity: 1, scale: 1 }
              : { opacity: 0, scale: 1.12 }
          }
          animate={{ opacity: 1, scale: 1 }}
          transition={{
            duration: shouldReduceMotion ? 0 : 1.3,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="absolute left-0 top-[-20%] h-[140%] w-full max-w-none object-cover will-change-transform"
        />

        <div className="absolute inset-0 bg-black/35" />

        <div className="relative z-10 py-16 text-white">
          <Reveal y={25} duration={0.8}>
            <p className="rw-eyebrow mb-5 flex items-center justify-center gap-2">
              <span className="rw-dot" aria-hidden="true" />
              Services
            </p>
          </Reveal>

          <h1 className="rw-heading">
            <LetterReveal text="Services That Help Your" />
            <br />
            <LetterReveal text="Business Grow Online" />
          </h1>
        </div>
      </section> */}

        <section
  ref={heroRef}
  data-nav-hero
  className="relative flex min-h-[360px] items-center justify-center overflow-hidden bg-gradient-to-b from-[#d99a55] via-[#e0831f] to-[#8a4a14] px-4 text-center sm:min-h-[420px] sm:px-6 lg:min-h-[461px]"
>
  <motion.img
    ref={imgRef}
    src={HERO_IMAGE}
    alt=""
    initial={
      shouldReduceMotion
        ? { opacity: 1, scale: 1 }
        : { opacity: 0, scale: 1.12 }
    }
    animate={{ opacity: 1, scale: 1 }}
    transition={{
      duration: shouldReduceMotion ? 0 : 1.3,
      ease: [0.22, 1, 0.36, 1],
    }}
    className="absolute left-0 top-[-20%] h-[140%] w-full max-w-none object-cover object-center will-change-transform"
  />

  <div className="absolute inset-0 bg-black/35" />

  <div className="relative z-10 w-full max-w-5xl py-12 text-white sm:py-14 lg:py-16">
    <Reveal y={25} duration={0.8}>
      <p className="rw-eyebrow mb-4 flex items-center justify-center gap-2 sm:mb-5">
        <span className="rw-dot" aria-hidden="true" />
        Services
      </p>
    </Reveal>

    <h1 className="rw-heading text-balance">
      <LetterReveal text="Services That Help Your" />
      <br className="hidden sm:block" />
      <span className="sm:hidden"> </span>
      <LetterReveal text="Business Grow Online" />
    </h1>
  </div>
</section>

      {/* ---------- Services grid ---------- */}
      <section className="as-grid relative overflow-hidden bg-[color:var(--as-bg)] px-6 py-16 transition-colors duration-300 lg:px-[8%] lg:py-[100px]">
        <style>{CARD_CSS}</style>

        {/* Section intro */}
        <Reveal y={30} className="mx-auto mb-14 max-w-[760px] text-center lg:mb-20">
          <p className="rw-eyebrow flex items-center justify-center gap-2 text-[color:var(--as-text)]">
            <span className="rw-dot" aria-hidden="true" />
            What We Do
          </p>
          <h2 className="rw-heading mt-4 text-[color:var(--as-title)]">
            Everything You Need To <span className="text-[#f05a2d]">Grow Online</span>
          </h2>
          <p className="rw-text mt-4 text-[color:var(--as-text)]">
            From your first website to campaigns that bring in customers every day, pick a service to see how we can help.
          </p>
        </Reveal>

        <div className="mx-auto grid max-w-[1600px] gap-7 md:grid-cols-2 lg:grid-cols-3 lg:gap-9">
          {services.map((s, index) => (
            <Reveal
              key={s.title}
              delay={(index % 3) * 0.12}
              y={55}
              duration={0.75}
              className="h-full"
            >
              <Link
                to={s.href}
                onMouseMove={trackPointer}
                aria-label={`${s.title}: learn more`}
                className="as-card group relative block h-full rounded-[28px] p-px"
                style={{ "--accent": s.accent }}
              >
                {/* Border (lights up near the cursor) */}
                <span aria-hidden="true" className="as-border pointer-events-none absolute inset-0 rounded-[28px]" />

                {/* Card body */}
                <div className="relative flex h-full flex-col overflow-hidden rounded-[27px] bg-[color:var(--as-card)] px-8 pb-8 pt-9">
                  <span aria-hidden="true" className="as-spot pointer-events-none absolute inset-0" />
                  <span aria-hidden="true" className="as-shine pointer-events-none absolute inset-0" />

                  {/* Big number in the corner */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute right-6 top-4 select-none text-[64px] font-extrabold leading-none text-[color:var(--as-number)]"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  {/* Icon */}
                  <span className="as-icon relative flex h-16 w-16 items-center justify-center rounded-2xl">
                    {s.icon}
                  </span>

                  <h3 className="as-title rw-card-title relative mt-7 font-bold">{s.title}</h3>
                  <p className="rw-text relative mt-3 flex-1 text-[color:var(--as-text)]">{s.text}</p>

                  {/* Learn more */}
                  <span className="relative mt-7 flex items-center justify-between">
                    <span className="as-more text-[14px] font-semibold text-[color:var(--as-link)]">Learn more</span>
                    <span
                      aria-hidden="true"
                      className="as-arrow flex h-11 w-11 items-center justify-center rounded-full border border-[color:var(--as-border)] text-[color:var(--as-link)]"
                    >
                      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 12h14M13 6l6 6-6 6" />
                      </svg>
                    </span>
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>

        {/* CTA */}
        <Reveal y={30} className="mx-auto mt-16 flex max-w-[1600px] flex-col items-center gap-5 text-center lg:mt-24">
          <p className="rw-lead text-[color:var(--as-title)]">Not sure which service you need?</p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-full bg-[#f05a2d] px-8 py-4 text-[15px] font-bold text-white shadow-[0_12px_30px_rgba(240,90,45,0.35)] transition hover:-translate-y-0.5 hover:brightness-110"
          >
            Get a Free Consultation
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </Link>
        </Reveal>
      </section>

      {/* ---------- WhatsApp floating button ---------- */}
      {/* <motion.a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Get a free project consultation on WhatsApp"
        initial={
          shouldReduceMotion
            ? { opacity: 1, scale: 1 }
            : { opacity: 0, scale: 0.7 }
        }
        animate={{ opacity: 1, scale: 1 }}
        transition={{
          duration: shouldReduceMotion ? 0 : 0.6,
          delay: shouldReduceMotion ? 0 : 1,
          ease: [0.22, 1, 0.36, 1],
        }}
        whileHover={
          shouldReduceMotion ? {} : { scale: 1.07 }
        }
        whileTap={
          shouldReduceMotion ? {} : { scale: 0.95 }
        }
        className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-3 rounded-full bg-[#25d366] p-3.5 font-[Arial,Helvetica,sans-serif] text-lg text-white no-underline focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-[3px] focus-visible:outline-white md:py-3 md:pl-5 md:pr-7"
      >
        <svg viewBox="0 0 24 24" width="30" height="30" aria-hidden="true">
          <path
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            d="M12 3a9 9 0 0 0-7.7 13.6L3 21l4.5-1.2A9 9 0 1 0 12 3Z"
          />
          <path
            fill="currentColor"
            d="M16.4 14.3c-.2-.1-1.3-.6-1.5-.7-.2-.1-.4-.1-.5.1l-.7.9c-.1.2-.3.2-.5.1a6 6 0 0 1-3-2.6c-.2-.3.2-.3.6-1 .1-.1 0-.3 0-.4l-.7-1.6c-.2-.4-.3-.4-.5-.4h-.4a.8.8 0 0 0-.6.3 2.5 2.5 0 0 0-.8 1.9c0 1.1.8 2.2.9 2.3.1.2 1.6 2.5 3.9 3.5 1.5.6 2 .6 2.7.5.4-.1 1.3-.5 1.5-1.1.2-.5.2-1 .1-1.1l-.5-.3Z"
          />
        </svg>

        <span className="hidden md:inline">
          Get Free Consultation for the Project !
        </span>
      </motion.a> */}
    </div>
  );
}

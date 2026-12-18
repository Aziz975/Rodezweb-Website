import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Search, Compass, Rocket, TrendingUp, ArrowUpRight } from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Understand",
    text: "Deep research and discovery to uncover opportunities.",
    icon: Search,
    tags: ["Research", "Audit"],
  },
  {
    number: "02",
    title: "Strategize",
    text: "Data-driven planning to set clear goals, channels, and a roadmap.",
    icon: Compass,
    tags: ["Goals", "Roadmap"],
  },
  {
    number: "03",
    title: "Execute",
    text: "Design, development, and campaigns brought to life with precision.",
    icon: Rocket,
    tags: ["Design", "Build"],
  },
  {
    number: "04",
    title: "Optimize",
    text: "Continuous testing and improvement to drive long-term growth.",
    icon: TrendingUp,
    tags: ["Testing", "Growth"],
  },
];

/* Scroll progress at which cards 02, 03 and 04 appear */
const THRESHOLDS = [0.2, 0.45, 0.7];

const EASE = [0.22, 1, 0.36, 1];

/* Moves the soft light on a card to follow the mouse */
const trackPointer = (event) => {
  const card = event.currentTarget;
  const rect = card.getBoundingClientRect();
  card.style.setProperty("--mx", `${event.clientX - rect.left}px`);
  card.style.setProperty("--my", `${event.clientY - rect.top}px`);
};

export default function ProcessSection() {
  const trackRef = useRef(null);
  const headingRef = useRef(null);

  const [count, setCount] = useState(1);
  const [animationKey, setAnimationKey] = useState(0);

  const shouldReduceMotion = useReducedMotion();

  /* Replay the animation whenever the heading enters the viewport again. */
  useEffect(() => {
    const heading = headingRef.current;
    if (!heading) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setAnimationKey((prev) => prev + 1);
          setCount(1);
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(heading);
    return () => observer.disconnect();
  }, []);

  /* Cards appear one by one as the user scrolls through the pinned panel. */
  useEffect(() => {
    let raf = 0;

    const update = () => {
      raf = 0;
      const el = trackRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const total = rect.height - window.innerHeight;
      const progress =
        total > 0 ? Math.min(1, Math.max(0, -rect.top / total)) : 0;

      const next = 1 + THRESHOLDS.filter((t) => progress >= t).length;
      setCount((prev) => (prev === next ? prev : next));
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  const still = shouldReduceMotion;

  const headingAnimation = {
    hidden: { opacity: 0, y: still ? 0 : 45 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: still ? 0 : 0.8, ease: EASE },
    },
  };

  const descriptionAnimation = {
    hidden: { opacity: 0, y: still ? 0 : 25 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: still ? 0 : 0.8,
        delay: still ? 0 : 0.2,
        ease: "easeOut",
      },
    },
  };

  const panelAnimation = {
    hidden: { opacity: 0, scale: still ? 1 : 0.94, y: still ? 0 : 35 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        duration: still ? 0 : 0.9,
        delay: still ? 0 : 0.15,
        ease: EASE,
      },
    },
  };

  /* Each card flips up from below, slightly tilted, then settles */
  const cardAnimation = {
    hidden: {
      opacity: 0,
      y: still ? 0 : 80,
      scale: still ? 1 : 0.85,
      rotateX: still ? 0 : -25,
      filter: still ? "blur(0px)" : "blur(6px)",
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      rotateX: 0,
      filter: "blur(0px)",
      transition: { duration: still ? 0 : 0.8, ease: EASE },
    },
  };

  const activeIndex = count - 1;

  return (
    <section className="pr-root w-full overflow-x-clip bg-[color:var(--pr-bg)] pt-12 font-['Manrope',sans-serif] text-[color:var(--pr-text)] sm:pt-16 lg:pt-8">
      <style>{`
        /* ---------- Dark mode ---------- */
        .pr-root {
          --pr-bg: #1c1c1c;
          --pr-bg-0: rgba(28, 28, 28, 0);
          --pr-text: #ffffff;
          --pr-text-soft: rgba(255, 255, 255, 0.9);
          --pr-panel: #5c3d5e;
          --pr-track: rgba(255, 255, 255, 0.18);
          transition: background-color .3s ease, color .3s ease;
        }

        /* ---------- Bright mode ---------- */
        html.light .pr-root {
          --pr-bg: #ffffff;
          --pr-bg-0: rgba(255, 255, 255, 0);
          --pr-text: #1c1c1c;
          --pr-text-soft: rgba(28, 28, 28, 0.85);
          --pr-panel: #8b668d;
          --pr-track: rgba(28, 28, 28, 0.15);
        }

        .pr-panel { transition: background-color .3s ease; }

        /* Faint dot grid over the panel */
        .pr-grid {
          background-image: radial-gradient(rgba(255,255,255,.16) 1px, transparent 1px);
          background-size: 22px 22px;
          mask-image: radial-gradient(ellipse 80% 70% at 50% 60%, #000 30%, transparent 80%);
        }

        /* Slow floating colour glows behind the cards */
        @keyframes pr-float {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50%      { transform: translate(40px, -30px) scale(1.12); }
        }
        .pr-blob {
          filter: blur(70px);
          animation: pr-float 14s ease-in-out infinite;
        }
        .pr-blob-2 { animation-duration: 18s; animation-direction: reverse; }

        /* Spinning gradient border on the newest card */
        @property --pr-angle {
          syntax: "<angle>";
          inherits: false;
          initial-value: 0deg;
        }
        @keyframes pr-spin { to { --pr-angle: 360deg; } }

        .pr-frame {
          perspective: 1000px;
          transition: box-shadow .5s ease;
        }
        .pr-frame.is-active {
          background: conic-gradient(from var(--pr-angle), #e8552d, #ffb347, #8b668d, #e8552d);
          animation: pr-spin 4s linear infinite;
          box-shadow: 0 25px 60px -15px rgba(232, 85, 45, .55);
        }

        /* Light that follows the mouse */
        .pr-card {
          background:
            radial-gradient(260px circle at var(--mx, 50%) var(--my, 0%), rgba(232,85,45,.10), transparent 60%),
            #ffffff;
        }

        /* Outlined number that fills with orange when the card is active */
        .pr-number {
          color: transparent;
          -webkit-text-stroke: 1.5px rgba(28, 28, 28, .25);
          transition: color .5s ease, -webkit-text-stroke-color .5s ease;
        }
        .is-active .pr-number,
        .pr-frame:hover .pr-number {
          color: #e8552d;
          -webkit-text-stroke-color: #e8552d;
        }

        .pr-icon { transition: transform .5s cubic-bezier(.22,1,.36,1); }
        .pr-frame:hover .pr-icon { transform: rotate(-8deg) scale(1.1); }

        .pr-arrow { transition: transform .35s ease, background-color .35s ease, color .35s ease; }
        .pr-frame:hover .pr-arrow {
          transform: rotate(45deg);
          background-color: #e8552d;
          color: #fff;
        }

        @media (prefers-reduced-motion: reduce) {
          .pr-root, .pr-panel { transition: none !important; }
          .pr-blob, .pr-frame.is-active { animation: none !important; }
          .pr-frame:hover .pr-icon, .pr-frame:hover .pr-arrow { transform: none !important; }
        }
      `}</style>

      {/* Heading and description */}
      <div
        ref={headingRef}
        className="mx-auto flex w-full max-w-[1300px] flex-col items-center px-5 text-center sm:px-6"
      >
        <motion.div
          key={`label-${animationKey}`}
          variants={headingAnimation}
          initial="hidden"
          animate="visible"
          className="flex items-center gap-2"
        >
          <span className="rw-dot" aria-hidden="true" />
          <span className="rw-eyebrow text-[color:var(--pr-text-soft)]">
            Our Process
          </span>
        </motion.div>

        <motion.h2
          key={`heading-${animationKey}`}
          variants={headingAnimation}
          initial="hidden"
          animate="visible"
          className="rw-heading mt-4"
        >
          The Roadmap Behind Every <br className="hidden sm:block" />
          <span className="text-[#e8552d]">Successful Project</span>
        </motion.h2>

        <motion.p
          key={`description-${animationKey}`}
          variants={descriptionAnimation}
          initial="hidden"
          animate="visible"
          className="rw-lead mt-5 max-w-[900px] text-[color:var(--pr-text-soft)]"
        >
          Every successful project follows a proven path. Our collaborative
          process ensures that every solution is strategically planned,
          expertly executed, and continuously optimized for long-term growth.
        </motion.p>
      </div>

      {/* Scroll track: the panel stays pinned while cards are revealed */}
      <div ref={trackRef} className="relative mt-10 h-[280vh] lg:mt-16 lg:h-[300vh]">
        <div className="sticky top-20 px-5 sm:top-24 sm:px-6">
          <motion.div
            key={`panel-${animationKey}`}
            variants={panelAnimation}
            initial="hidden"
            animate="visible"
            className="pr-panel relative mx-auto flex h-[calc(100svh-6.5rem)] max-h-[760px] min-h-[560px] w-full max-w-[1200px] flex-col overflow-hidden rounded-xl bg-[color:var(--pr-panel)]"
            style={{
              backgroundImage: [
                "linear-gradient(to bottom, var(--pr-bg) 0%, var(--pr-bg-0) 45%)",
                "radial-gradient(ellipse 55% 45% at 0% 100%, var(--pr-bg) 0%, var(--pr-bg-0) 70%)",
                "radial-gradient(ellipse 45% 40% at 100% 0%, var(--pr-bg) 0%, var(--pr-bg-0) 70%)",
              ].join(", "),
            }}
          >
            {/* Decorative background */}
            <div className="pr-grid pointer-events-none absolute inset-0" aria-hidden="true" />
            <div
              className="pr-blob pointer-events-none absolute -left-20 bottom-10 h-72 w-72 rounded-full bg-[#e8552d]/35"
              aria-hidden="true"
            />
            <div
              className="pr-blob pr-blob-2 pointer-events-none absolute right-0 top-1/3 h-80 w-80 rounded-full bg-[#ffb347]/25"
              aria-hidden="true"
            />

            {/* Step progress */}
            <div className="relative z-10 flex items-center justify-between gap-4 px-4 pt-5 sm:px-6 lg:px-8 lg:pt-8">
              <p className="rw-eyebrow whitespace-nowrap text-[color:var(--pr-text-soft)]">
                Step <span className="text-[#e8552d]">0{count}</span> / 04
              </p>

              <div className="flex w-full max-w-[420px] gap-2" aria-hidden="true">
                {steps.map((step, i) => (
                  <div
                    key={step.number}
                    className="h-1.5 flex-1 overflow-hidden rounded-full bg-[color:var(--pr-track)]"
                  >
                    <motion.div
                      className="h-full rounded-full bg-gradient-to-r from-[#e8552d] to-[#ffb347]"
                      initial={false}
                      animate={{ width: i < count ? "100%" : "0%" }}
                      transition={{ duration: still ? 0 : 0.6, ease: EASE }}
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Process cards */}
           <div className="relative z-10 grid flex-1 grid-cols-2 content-end gap-3 p-4 sm:p-6 lg:grid-cols-4 lg:content-center lg:items-stretch lg:gap-5 lg:px-8 lg:py-0 [&>*]:min-h-[480px]">
              {steps.map((step, i) => {
                const isVisible = i < count;
                const isActive = i === activeIndex;
                const Icon = step.icon;

                return (
                  <motion.article
                    key={`${step.number}-${animationKey}`}
                    variants={cardAnimation}
                    initial="hidden"
                    animate={isVisible ? "visible" : "hidden"}
                    whileHover={isVisible && !still ? { y: -8, transition: { duration: 0.3 } } : undefined}
                    className={`pr-frame rounded-2xl p-[2px] ${isActive ? "is-active" : ""}`}
                    style={{ pointerEvents: isVisible ? "auto" : "none" }}
                    aria-hidden={!isVisible}
                  >
                    <div
                      onMouseMove={trackPointer}
                      className="pr-card relative flex h-full flex-col overflow-hidden rounded-[14px] p-4 text-[#1c1c1c] shadow-xl sm:p-5 lg:p-6"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <span className="pr-icon flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#e8552d] to-[#ffb347] text-white shadow-lg shadow-[#e8552d]/30 sm:h-12 sm:w-12">
                          <Icon className="h-5 w-5 sm:h-6 sm:w-6" strokeWidth={2} />
                        </span>

                        <p className="pr-number text-[clamp(2.25rem,4.6vw,4.25rem)] font-extrabold leading-none tracking-tight">
                          {step.number}
                        </p>
                      </div>

                      <h3 className="rw-card-title mt-5 sm:mt-8">{step.title}</h3>

                      <p className="rw-text mt-2 text-gray-500">{step.text}</p>

                      <div className="mt-auto hidden items-center justify-between gap-2 pt-6 sm:flex">
                        <div className="flex flex-wrap gap-1.5">
                          {step.tags.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-full bg-[#e8552d]/10 px-2.5 py-1 text-xs font-semibold text-[#e8552d]"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>

                        <span className="pr-arrow ml-auto flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#1c1c1c]/5 text-[#1c1c1c]">
                          <ArrowUpRight className="h-4 w-4" />
                        </span>
                      </div>

                      {/* Bar that fills when the card appears */}
                      <motion.span
                        className="absolute bottom-0 left-0 h-1 origin-left bg-gradient-to-r from-[#e8552d] to-[#ffb347]"
                        style={{ width: "100%" }}
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: isVisible ? 1 : 0 }}
                        transition={{ duration: still ? 0 : 0.9, delay: still ? 0 : 0.3, ease: EASE }}
                        aria-hidden="true"
                      />
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

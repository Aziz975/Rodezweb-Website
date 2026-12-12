import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

const plans = [
  {
    title: "Freelancer",
    items: [
      { text: "Affordable for small tasks", ok: true },
      { text: "Direct communication", ok: true },
      { text: "Flexible availability", ok: true },
      { text: "Limited resources", ok: false },
      { text: "Single skill specialization", ok: false },
      { text: "Capacity constraints", ok: false },
      { text: "Limited scalability", ok: false },
    ],
    button: "Common Choice",
  },
  {
    title: "Traditional Agency",
    items: [
      { text: "Multiple specialists", ok: true },
      { text: "Established processes", ok: true },
      { text: "Larger team support", ok: true },
      { text: "Broader service offerings", ok: true },
      { text: "Higher costs", ok: false },
      { text: "Longer turnaround times", ok: false },
      { text: "Less personalized attention", ok: false },
    ],
    button: "Agency Model",
  },
  {
    title: "Rodez Web",
    highlight: true,
    items: [
      { text: "Dedicated project team", ok: true },
      { text: "Personalized client experience", ok: true },
      { text: "Design + Development + Marketing", ok: true },
      { text: "Transparent communication", ok: true },
      { text: "Faster turnaround times", ok: true },
      { text: "Scalable solutions", ok: true },
      { text: "Long-term growth partnership", ok: true },
    ],
    button: "Start Your Project",
    href: "/contact",
  },
];

// Display order: Freelancer | Rodez Web (center, highlighted) | Traditional Agency
const displayOrder = [0, 2, 1];

/* ---------- Icons ---------- */

const CheckIcon = ({ highlight }) => (
  <span
    className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
      highlight ? "bg-white text-[#f05a2d]" : "bg-gray-400/70 text-white"
    }`}
    aria-hidden="true"
  >
    <svg
      viewBox="0 0 24 24"
      className="h-3 w-3"
      fill="none"
      stroke="currentColor"
      strokeWidth="3.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </svg>
  </span>
);

const CrossIcon = () => (
  <span
    className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-gray-400/70 text-gray-400"
    aria-hidden="true"
  >
    <svg
      viewBox="0 0 24 24"
      className="h-2.5 w-2.5"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
    >
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  </span>
);

/* ---------- Animation variants ---------- */

const headingVariants = {
  hidden: { opacity: 0, y: 45, filter: "blur(8px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 65, scale: 0.94, filter: "blur(8px)" },
  visible: (index) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    filter: "blur(0px)",
    transition: {
      duration: 0.75,
      delay: index * 0.16,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

export default function WhyChooseSection() {
  const sectionRef = useRef(null);
  const [animationKey, setAnimationKey] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  // Restart the animation whenever the section enters the viewport.
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    let wasVisible = false;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !wasVisible) {
          wasVisible = true;
          setAnimationKey((prev) => prev + 1);
        } else if (!entry.isIntersecting) {
          wasVisible = false;
        }
      },
      { threshold: 0.12 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  const headingMotion = prefersReducedMotion
    ? {}
    : { variants: headingVariants, initial: "hidden", animate: "visible" };

  const cardMotion = prefersReducedMotion
    ? {}
    : { variants: cardVariants, initial: "hidden", animate: "visible" };

  return (
    <section
      ref={sectionRef}
      className="wc-root w-full overflow-x-clip bg-[color:var(--wc-bg)] py-16 font-['Manrope',sans-serif] text-[color:var(--wc-text)] sm:py-20 lg:py-28"
    >
      <style>{`
        /* Dark mode - default */
        .wc-root {
          --wc-bg: #1c1c1c;
          --wc-text: #ffffff;
          --wc-text-soft: rgba(255, 255, 255, 0.9);
          --wc-card: #ffffff;
          --wc-card-text: #1c1c1c;
          --wc-card-border: transparent;
          --wc-muted: #6b7280;
          --wc-shadow: 0 30px 60px -20px rgba(0, 0, 0, 0.6);
          transition: background-color .3s ease, color .3s ease;
        }

        /* Light mode */
        html.light .wc-root {
          --wc-bg: #ffffff;
          --wc-text: #1c1c1c;
          --wc-text-soft: rgba(28, 28, 28, 0.85);
          --wc-card: #ffffff;
          --wc-card-text: #1c1c1c;
          --wc-card-border: rgba(0, 0, 0, 0.1);
          --wc-muted: #6b7280;
          --wc-shadow: 0 30px 60px -20px rgba(240, 90, 45, 0.35);
        }

        @media (prefers-reduced-motion: reduce) {
          .wc-root,
          .wc-root * {
            scroll-behavior: auto !important;
          }
        }
      `}</style>

      <div className="mx-auto w-full max-w-[1100px] px-5 sm:px-6">
        {/* Section heading (centered) */}
        <motion.div
          key={`heading-${animationKey}`}
          {...headingMotion}
          className="flex flex-col items-center text-center"
        >
          <p className="rw-eyebrow inline-flex items-center gap-2 rounded-full bg-[#f05a2d]/15 px-4 py-2 text-[13px] text-[color:var(--wc-text-soft)]">
            <span className="rw-dot" aria-hidden="true" />
            Partner with Rodez Web Technologies.
          </p>

          <h2 className="rw-heading mt-5 max-w-[760px]">
            Why Clients Choose Rodez Web Technologies
          </h2>

          {!prefersReducedMotion && (
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: "90px" }}
              transition={{ duration: 0.7, delay: 0.45, ease: "easeOut" }}
              className="mt-5 h-1 rounded-full bg-[#f05a2d]"
            />
          )}
        </motion.div>

        {/* Overlapping comparison cards */}
        <div
          key={`cards-${animationKey}`}
          className="mt-12 flex flex-col items-stretch gap-4 md:mt-20 md:flex-row md:items-center md:gap-0"
        >
          {displayOrder.map((planIndex, position) => {
            const plan = plans[planIndex];
            const isCenter = !!plan.highlight;

            return (
              <div
                key={plan.title}
                className={
                  isCenter
                    ? "relative z-20 order-first md:order-none md:-mx-10 md:w-[36.5%] md:-translate-y-4"
                    : `relative z-10 md:w-[35.7%] ${
                        position === 0 ? "md:mr-0" : "md:ml-0"
                      }`
                }
              >
                <motion.article
                  custom={position}
                  {...cardMotion}
                  whileHover={
                    prefersReducedMotion
                      ? undefined
                      : { y: -8, transition: { duration: 0.3 } }
                  }
                  style={isCenter ? { boxShadow: "var(--wc-shadow)" } : undefined}
                  className={`group flex h-full flex-col rounded-3xl border p-5 transition-colors duration-300 sm:p-7 ${
                    isCenter
                      ? "border-transparent bg-[#f05a2d] text-white md:py-9"
                      : `border-[color:var(--wc-card-border)] bg-[color:var(--wc-card)] text-[color:var(--wc-card-text)] ${
                          position === 0 ? "md:pr-14" : "md:pl-14"
                        }`
                  }`}
                >
                  <motion.h3
                    initial={
                      prefersReducedMotion ? false : { opacity: 0, y: 15 }
                    }
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.5,
                      delay: prefersReducedMotion ? 0 : position * 0.16 + 0.25,
                    }}
                    className={
                      isCenter
                        ? "text-[24px] font-extrabold tracking-tight sm:text-[26px]"
                        : "text-[20px] font-normal sm:text-[22px]"
                    }
                  >
                    {plan.title}
                  </motion.h3>

                  <ul className="mt-6 flex flex-1 flex-col gap-3.5">
                    {plan.items.map((item, itemIndex) => (
                      <motion.li
                        key={item.text}
                        initial={
                          prefersReducedMotion ? false : { opacity: 0, x: -15 }
                        }
                        animate={{ opacity: 1, x: 0 }}
                        transition={{
                          duration: 0.4,
                          delay: prefersReducedMotion
                            ? 0
                            : position * 0.16 + 0.35 + itemIndex * 0.055,
                          ease: "easeOut",
                        }}
                        className={`flex items-center gap-3 text-[13px] sm:text-[14px] ${
                          isCenter
                            ? "font-semibold text-white"
                            : item.ok
                            ? "text-[#4b4b4b]"
                            : "text-gray-400"
                        }`}
                      >
                        {item.ok ? (
                          <CheckIcon highlight={isCenter} />
                        ) : (
                          <CrossIcon />
                        )}
                        <span>{item.text}</span>
                      </motion.li>
                    ))}
                  </ul>

                  {/* Plan button */}
                  {isCenter ? (
                    <motion.a
                      href={plan.href}
                      initial={
                        prefersReducedMotion ? false : { opacity: 0, y: 15 }
                      }
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.5,
                        delay: prefersReducedMotion
                          ? 0
                          : position * 0.16 + 0.85,
                      }}
                      whileHover={
                        prefersReducedMotion
                          ? undefined
                          : { y: -4, scale: 1.02 }
                      }
                      whileTap={
                        prefersReducedMotion ? undefined : { scale: 0.98 }
                      }
                      className="mt-7 block rounded-full bg-[#1c1c1c] py-3 text-center text-[12px] font-semibold text-white transition hover:brightness-125 sm:text-[13px]"
                    >
                      {plan.button}
                    </motion.a>
                  ) : (
                    <motion.div
                      initial={
                        prefersReducedMotion ? false : { opacity: 0, y: 15 }
                      }
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.5,
                        delay: prefersReducedMotion
                          ? 0
                          : position * 0.16 + 0.85,
                      }}
                      className="mt-7 rounded-full bg-[#f05a2d]/55 py-3 text-center text-[12px] font-semibold text-white sm:text-[13px]"
                    >
                      {plan.button}
                    </motion.div>
                  )}
                </motion.article>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

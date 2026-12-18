
// new

// import React, { useRef } from "react";
// import { motion, useInView, useReducedMotion } from "motion/react";

// const APP_SHOWCASE_IMAGE = "/images/Left-Rodez-Phone.png";

// /* ---------- Shared sizing (same scale as DigitalMarketingCta / Faq / Process / Growth) ---------- */
// const SIDE_SPACE = "px-5 sm:px-8 lg:px-[7.5%]";
// const WRAP = "mx-auto max-w-[1700px]";

// const headingStyle = {
//   fontSize: "clamp(1.9rem, 3.6vw, 4.25rem)",
//   letterSpacing: "-0.03em",
// };

// const subHeadingStyle = {
//   fontSize: "clamp(1.1rem, 1.7vw, 2.1rem)",
//   letterSpacing: "-0.02em",
// };

// const bodyStyle = {
//   fontSize: "clamp(0.9rem, 1.05vw, 1.25rem)",
//   lineHeight: 1.7,
//   letterSpacing: "-0.02em",
// };

// const smallStyle = {
//   fontSize: "clamp(0.85rem, 1vw, 1.2rem)",
//   lineHeight: 1.6,
//   letterSpacing: "-0.02em",
// };

// const ease = [0.22, 1, 0.36, 1];

// /* ---------------- REUSABLE REVEAL ---------------- */

// function Reveal({ children, delay = 0, className = "", y = 35 }) {
//   const ref = useRef(null);
//   const isInView = useInView(ref, { once: false, amount: 0.15 });
//   const shouldReduceMotion = useReducedMotion();

//   return (
//     <motion.div
//       ref={ref}
//       className={className}
//       initial={false}
//       animate={
//         isInView
//           ? { opacity: 1, y: 0 }
//           : { opacity: 0, y: shouldReduceMotion ? 0 : y }
//       }
//       transition={
//         shouldReduceMotion
//           ? { duration: 0 }
//           : { duration: 0.75, delay, ease }
//       }
//     >
//       {children}
//     </motion.div>
//   );
// }

// /* ---------------- LETTER REVEAL ---------------- */

// function LetterReveal({ children, className = "", delay = 0 }) {
//   const ref = useRef(null);
//   const isInView = useInView(ref, { once: false, amount: 0.25 });
//   const shouldReduceMotion = useReducedMotion();

//   const words = children.split(" ");
//   let letterCount = 0; // running index so the delay continues smoothly across words

//   return (
//     <span ref={ref} className={`inline-block ${className}`} aria-label={children}>
//       <span className="sr-only">{children}</span>

//       <span aria-hidden="true" className="inline-flex flex-wrap justify-center">
//         {words.map((word, wordIndex) => (
//           <span
//             key={`${word}-${wordIndex}`}
//             className="mr-[0.25em] inline-flex whitespace-nowrap"
//           >
//             {word.split("").map((letter, letterIndex) => {
//               const order = letterCount++;
//               return (
//                 <motion.span
//                   key={`${letter}-${letterIndex}`}
//                   className="inline-block"
//                   initial={false}
//                   animate={
//                     isInView
//                       ? { opacity: 1, y: 0, rotateX: 0 }
//                       : {
//                           opacity: 0,
//                           y: shouldReduceMotion ? 0 : 22,
//                           rotateX: shouldReduceMotion ? 0 : -45,
//                         }
//                   }
//                   transition={
//                     shouldReduceMotion
//                       ? { duration: 0 }
//                       : {
//                           duration: 0.5,
//                           delay: delay + Math.min(order, 40) * 0.025,
//                           ease,
//                         }
//                   }
//                 >
//                   {letter}
//                 </motion.span>
//               );
//             })}
//           </span>
//         ))}
//       </span>
//     </span>
//   );
// }

// /* ---------------- TOP PART (shown before the phones on the live page) ---------------- */

// export function AppCustomersSection() {
//   return (
//     <section className="relative w-full overflow-hidden bg-[#1c1c1c] font-['Plus_Jakarta_Sans',system-ui,sans-serif] text-[#fdfaf9] transition-colors duration-300 light:bg-[#fafafa] light:text-[#1c1c1c]">
//       <div className={`${SIDE_SPACE} pt-16 sm:pt-20 lg:pt-28`}>
//         <div className={`${WRAP} text-center`}>
//           <h2 className="rw-heading" style={headingStyle}>
//             <LetterReveal>Your Customers Are Already There</LetterReveal>
//           </h2>

//           <Reveal delay={0.2}>
//             <h3
//               className="rw-card-title mt-3 text-[#fdfaf9] light:text-[#1c1c1c]"
//               style={subHeadingStyle}
//             >
//               Is Your Business Too?
//             </h3>
//           </Reveal>

//           <div
//             className="mx-auto mt-6 max-w-[1200px] space-y-2 text-[#fdfaf9] light:text-[#555555]"
//             style={bodyStyle}
//           >
//             <Reveal delay={0.3}>
//               <p>Today&apos;s customers expect convenience, speed, and accessibility.</p>
//             </Reveal>

//             <Reveal delay={0.4}>
//               <p>
//                 Whether they&apos;re booking services, placing orders, tracking progress, or
//                 interacting with your brand, mobile experiences have become the standard—not the
//                 advantage.
//                 <br className="hidden lg:block" />
//                 Businesses that meet customers where they are create stronger relationships,
//                 better experiences, and more opportunities to grow.
//               </p>
//             </Reveal>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }

// /* ---------------- MAIN COMPONENT ---------------- */

// export default function AppGrowthSection() {
//   const shouldReduceMotion = useReducedMotion();

//   const benefits = [
//     "Increase revenue",
//     "Improve customer retention",
//     "Reduce manual work",
//     "Automate operations",
//     "Create better customer experiences",
//   ];

//   return (
//     <section className="relative w-full overflow-hidden bg-[#1c1c1c] font-['Plus_Jakarta_Sans',system-ui,sans-serif] text-[#fdfaf9] transition-colors duration-300 light:bg-[#fafafa] light:text-[#1c1c1c]">
//       {/* ================= TOP CONTENT ================= */}


//       {/* ================= BOTTOM CONTENT ================= */}
//       <div className={`${SIDE_SPACE} pb-16 sm:pb-20 lg:pb-28`}>
//         <div className={`${WRAP} text-center`}>
//           <h2
//             className="rw-heading mx-auto max-w-[1400px]"
//             style={headingStyle}
//           >
//             <LetterReveal>
//               We Don’t Just Build Apps. We Build Growth Engines.
//             </LetterReveal>
//           </h2>

//           <div
//             className="mx-auto mt-6 max-w-[1000px] text-[#fdfaf9] light:text-[#555555]"
//             style={bodyStyle}
//           >
//             <Reveal delay={0.2}>
//               <p>An application shouldn&apos;t be another business expense.</p>
//             </Reveal>
//             <Reveal delay={0.3}>
//               <p className="mt-1 font-semibold light:text-[#1c1c1c]">It should:</p>
//             </Reveal>
//           </div>

//           {/* ================= BENEFITS ================= */}
//           <div className="mx-auto mt-6 flex max-w-[1400px] flex-wrap items-center justify-center gap-x-6 gap-y-3 lg:gap-x-9">
//             {benefits.map((benefit, i) => (
//               <Reveal key={benefit} delay={0.35 + i * 0.1} y={25}>
//                 <motion.div
//                   whileHover={shouldReduceMotion ? {} : { y: -4, scale: 1.04 }}
//                   transition={{ duration: 0.3, ease }}
//                   className="flex items-center gap-2 font-semibold text-[#fdfaf9] light:text-[#1c1c1c]"
//                   style={smallStyle}
//                 >
//                   <span className="text-[#F45132]">✓</span>
//                   <span>{benefit}</span>
//                 </motion.div>
//               </Reveal>
//             ))}
//           </div>

//           {/* ================= FINAL TEXT ================= */}
//           <Reveal delay={0.4}>
//             <p
//               className="mx-auto mt-8 max-w-[1100px] text-gray-300 light:text-[#666666]"
//               style={smallStyle}
//             >
//               At Rodez Web Technologies, every application is designed around business
//               outcomes—not just features.
//             </p>
//           </Reveal>
//         </div>
//       </div>
//     </section>
//   );
// }

// new


import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { FiArrowRight, FiCheck } from "react-icons/fi";
import { FaAws } from "react-icons/fa";
import { SiDocker, SiExpress, SiFirebase, SiFlutter, SiMysql, SiNodedotjs, SiReact } from "react-icons/si";

const O = "text-[#ff6b3d]";

const Eyebrow = ({ children, center }) => (
  <p className={`mb-3 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[color:var(--ap-soft)] ${center ? "justify-center" : ""}`}>
    <i className="h-1.5 w-1.5 rounded-full bg-[#ff6b3d]" />{children}
  </p>
);

const steps = [
  ["01", "Discover", "We learn your goals, users and competitors."],
  ["02", "Design", "Wireframes and UI that match your brand."],
  ["03", "Develop", "Clean, scalable code in React Native and Node.js."],
  ["04", "Test", "Cross-device, speed and security checks."],
  ["05", "Launch", "Publish on the stores, monitor and keep improving."],
];

const checks = ["Smooth on Android and iOS", "Fast, offline-friendly and lightweight", "Secure login and data protection", "Push notifications and analytics ready"];

const STEP_DELAY = 1100; // ms between each roadmap step

/* ---------- ROADMAP WITH SCROLL ANIMATION ---------- */
function Roadmap() {
  const sectionRef = useRef(null);
  const timerRef = useRef(null);
  const phaseRef = useRef("idle"); // idle | running | done
  const [active, setActive] = useState(-1);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const stop = () => {
      clearInterval(timerRef.current);
      timerRef.current = null;
    };

    const start = () => {
      if (phaseRef.current !== "idle") return;
      phaseRef.current = "running";
      let i = 0;
      setActive(0);
      timerRef.current = setInterval(() => {
        i += 1;
        setActive(i);
        if (i >= steps.length - 1) {
          stop();
          phaseRef.current = "done";
        }
      }, STEP_DELAY);
    };

    const reset = () => {
      stop();
      phaseRef.current = "idle";
      setActive(-1);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio >= 0.3) start();
        else if (entry.intersectionRatio === 0) reset();
      },
      { threshold: [0, 0.3] }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      stop();
    };
  }, []);

  const progress = (Math.max(active, 0) / (steps.length - 1)) * 80;

  return (
    <section ref={sectionRef} className="bg-[color:var(--ap-bg2)] px-6 py-24 text-center">
      <Eyebrow center>Our process</Eyebrow>
      <h2 className="text-3xl font-extrabold md:text-5xl">The Roadmap Behind <span className={O}>Every App</span></h2>

      <div className="relative mx-auto mt-16 grid max-w-5xl gap-10 md:grid-cols-5">
        <div className="absolute left-[10%] right-[10%] top-6 hidden border-t border-dashed border-[#ff6b3d]/30 md:block" />
        <div
          className="absolute left-[10%] top-[23px] hidden h-0.5 bg-[#ff6b3d] transition-all duration-1000 ease-in-out md:block"
          style={{ width: `${progress}%` }}
        />

        {steps.map(([n, t, d], i) => {
          const isActive = i === active;
          const isDone = i < active;
          return (
            <div key={n} className="relative">
              <span
                className={`relative z-10 mx-auto flex h-12 w-12 items-center justify-center rounded-full border-2 border-[#ff6b3d] text-sm font-bold transition-all duration-500 ease-out ${
                  isActive
                    ? "scale-110 bg-[#ff6b3d] text-white shadow-[0_0_28px_rgba(255,107,61,0.65)]"
                    : isDone
                    ? "bg-[#ffd9cc] text-[#ff6b3d] dark-done"
                    : "bg-[color:var(--ap-bg2)] text-[#ff6b3d]"
                }`}
              >
                {n}
              </span>
              <h3 className={`mt-4 font-bold transition-colors duration-500 ${isActive ? "text-[#ff6b3d]" : "text-[color:var(--ap-text)]"}`}>{t}</h3>
              <p className={`mt-1 text-xs transition-colors duration-500 ${isActive ? "text-[color:var(--ap-text)]" : "text-[color:var(--ap-mute)]"}`}>{d}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}

/* ---------- TECH STACK (same styling as the Web Development page) ---------- */
const techStack = [
  { name: "React Native", icon: SiReact, color: "#61dafb" },
  { name: "Node.js", icon: SiNodedotjs, color: "#7ec96f" },
  { name: "Express", icon: SiExpress, color: "#ffffff" },
  { name: "MySQL", icon: SiMysql, color: "#5fb3e8" },
  { name: "Flutter", icon: SiFlutter, color: "#54c5f8" },
  { name: "Firebase", icon: SiFirebase, color: "#ffca28" },
  { name: "AWS", icon: FaAws, color: "#ff9900" },
  { name: "Docker", icon: SiDocker, color: "#38a3f5" },
];

const TECH_EASE = [0.22, 1, 0.36, 1];

function TechStack() {
  const reduce = useReducedMotion();

  return (
    <section className="ap-techwrap py-20 font-['Manrope',sans-serif] sm:py-24 lg:py-28">
      <style>{`
        .ap-tech {
          transition: box-shadow .35s ease, border-color .35s ease, background-color .3s ease;
        }
        .ap-tech:hover {
          box-shadow: 0 18px 40px rgba(0,0,0,.18);
        }
        .ap-tech-icon {
          transition: transform .45s cubic-bezier(.34,1.56,.64,1), background-color .3s ease, box-shadow .35s ease;
        }
        .ap-tech-icon svg {
          transition: transform .45s cubic-bezier(.34,1.56,.64,1);
        }
        .ap-tech-icon::after {
          content: "";
          position: absolute;
          inset: 0;
          border-radius: inherit;
          border: 2px solid var(--tech);
          opacity: 0;
          pointer-events: none;
        }
        @media (hover: hover) {
          .ap-tech:hover {
            border-color: color-mix(in srgb, var(--tech) 55%, transparent);
          }
          .ap-tech:hover .ap-tech-icon {
            transform: scale(1.14) rotate(-6deg);
            background-color: #141414;
            box-shadow:
              inset 0 0 0 1px color-mix(in srgb, var(--tech) 60%, transparent),
              0 10px 28px -4px color-mix(in srgb, var(--tech) 55%, transparent);
          }
          .ap-tech:hover .ap-tech-icon svg {
            transform: scale(1.12) rotate(6deg);
          }
          .ap-tech:hover .ap-tech-icon::after {
            animation: apTechRing .8s ease-out;
          }
        }
        @keyframes apTechRing {
          from { opacity: .8; transform: scale(1); }
          to { opacity: 0; transform: scale(1.7); }
        }
        .ap-tech-btn {
          transition: transform .25s ease, box-shadow .25s ease;
        }
        .ap-tech-btn:hover {
          transform: translateY(-3px);
        }
        .ap-tech-btn:focus-visible {
          outline: 2px solid #f05a2d;
          outline-offset: 3px;
        }
        @media (prefers-reduced-motion: reduce) {
          .ap-tech, .ap-tech-btn { transition: none !important; }
          .ap-tech-btn:hover,
          .ap-tech:hover .ap-tech-icon,
          .ap-tech:hover .ap-tech-icon svg { transform: none !important; }
          .ap-tech:hover .ap-tech-icon::after { animation: none !important; }
        }
      `}</style>

      <div className="mx-auto grid w-full max-w-[1240px] items-center gap-14 px-5 sm:px-6 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
        <div>
          <div className="flex items-center gap-2.5 text-[12px] font-semibold uppercase tracking-[0.14em] text-[color:var(--ap-soft)]">
            <span className="h-2 w-2 rounded-full bg-[#f05a2d]" aria-hidden="true" />
            Technology
          </div>
          <h2 className="mt-4 text-[32px] font-extrabold leading-[1.12] tracking-tight sm:text-[40px] lg:text-[46px]">
            Modern Stack, <span className="text-[#f05a2d]">Reliable Results</span>
          </h2>

          <ul className="mt-8 grid gap-4">
            {checks.map((c, i) => (
              <motion.li
                key={c}
                initial={{ opacity: 0, y: reduce ? 0 : 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: reduce ? 0 : 0.7, delay: reduce ? 0 : i * 0.08, ease: TECH_EASE }}
                className="flex items-center gap-3.5 text-base text-[color:var(--ap-soft)]"
              >
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#f05a2d]/20 text-[#f05a2d]">
                  <FiCheck className="h-3.5 w-3.5" />
                </span>
                {c}
              </motion.li>
            ))}
          </ul>

          <Link
            to="/contact"
            className="ap-tech-btn mt-9 inline-flex items-center gap-2.5 rounded-full bg-gradient-to-br from-[#ff7a4d] to-[#f05a2d] px-7 py-3.5 text-[15px] font-bold text-white shadow-[0_10px_30px_rgba(240,90,45,.35)]"
          >
            Get a Free Consultation <FiArrowRight />
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {techStack.map((t, i) => {
            const Icon = t.icon;
            return (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, scale: reduce ? 1 : 0.85 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: reduce ? 0 : 0.5, delay: reduce ? 0 : i * 0.06, ease: TECH_EASE }}
                whileHover={reduce ? undefined : { y: -6 }}
                style={{ "--tech": t.color }}
                className="ap-tech rounded-[18px] border border-[color:var(--ap-line)] bg-[color:var(--ap-card)] px-3 py-6 text-center text-sm font-semibold"
              >
                <span className="ap-tech-icon relative mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-[14px] bg-black/30">
                  <Icon className="h-6 w-6" style={{ color: t.color }} />
                </span>
                {t.name}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default function AppGrowthSection() {
  return (
    <>
      <Roadmap />
      <TechStack />
    </>
  );
}











// import React from "react";

// const APP_SHOWCASE_IMAGE = "/images/Left-Rodez-Phone.png";

// /* ---------- Shared sizing (same scale as DigitalMarketingCta / Faq / Process / Growth) ---------- */
// const SIDE_SPACE = "px-5 sm:px-8 lg:px-[7.5%]";
// const WRAP = "mx-auto max-w-[1700px]";

// const headingStyle = {
//   fontSize: "clamp(1.9rem, 3.6vw, 4.25rem)",
//   letterSpacing: "-0.03em",
// };

// const subHeadingStyle = {
//   fontSize: "clamp(1.1rem, 1.7vw, 2.1rem)",
//   letterSpacing: "-0.02em",
// };

// const bodyStyle = {
//   fontSize: "clamp(0.9rem, 1.05vw, 1.25rem)",
//   lineHeight: 1.7,
//   letterSpacing: "-0.02em",
// };

// const smallStyle = {
//   fontSize: "clamp(0.85rem, 1vw, 1.2rem)",
//   lineHeight: 1.6,
//   letterSpacing: "-0.02em",
// };

// export default function AppGrowthSection() {
//   const benefits = [
//     "Increase revenue",
//     "Improve customer retention",
//     "Reduce manual work",
//     "Automate operations",
//     "Create better customer experiences",
//   ];

//   return (
//     <section className="relative w-full overflow-hidden bg-[#1c1c1c] font-['Plus_Jakarta_Sans',system-ui,sans-serif] text-[#fdfaf9] transition-colors duration-300 light:bg-[#fafafa] light:text-[#1c1c1c]">
//       {/* ================= TOP CONTENT ================= */}
//       <div className={`${SIDE_SPACE} pt-16 sm:pt-20 lg:pt-28`}>
//         <div className={`${WRAP} text-center`}>
//           <h2 className="font-bold leading-[1.1]" style={headingStyle}>
//             Your Customers Are Already There
//           </h2>

//           <h3 className="mt-3 font-semibold text-[#fdfaf9] light:text-[#1c1c1c]" style={subHeadingStyle}>
//             Is Your Business Too?
//           </h3>

//           <div className="mx-auto mt-6 max-w-[1200px] space-y-2 text-[#fdfaf9] light:text-[#555555]" style={bodyStyle}>
//             <p>Today&apos;s customers expect convenience, speed, and accessibility.</p>

//             <p>
//               Whether they&apos;re booking services, placing orders, tracking progress, or
//               interacting with your brand, mobile experiences have become the standard—not the
//               advantage.
//               <br className="hidden lg:block" />
//               Businesses that meet customers where they are create stronger relationships, better
//               experiences, and more opportunities to grow.
//             </p>
//           </div>
//         </div>
//       </div>

//       {/* ================= BOTTOM CONTENT ================= */}
      
//     </section>
//   );
// }


      {/* ================= BOTTOM CONTENT ================= */}


// <div className={`${SIDE_SPACE} pb-16 sm:pb-20 lg:pb-28`}>
//         <div className={`${WRAP} text-center`}>
//           <h2 className="mx-auto max-w-[1400px] font-bold leading-[1.1]" style={headingStyle}>
//             We Don’t Just Build Apps. We Build Growth Engines.
//           </h2>

//           <div className="mx-auto mt-6 max-w-[1000px] text-[#fdfaf9] light:text-[#555555]" style={bodyStyle}>
//             <p>An application shouldn&apos;t be another business expense.</p>
//             <p className="mt-1 font-semibold light:text-[#1c1c1c]">It should:</p>
//           </div>

//           {/* ================= BENEFITS ================= */}
//           <div className="mx-auto mt-6 flex max-w-[1400px] flex-wrap items-center justify-center gap-x-6 gap-y-3 lg:gap-x-9">
//             {benefits.map((benefit) => (
//               <div
//                 key={benefit}
//                 className="flex items-center gap-2 font-semibold text-[#fdfaf9] light:text-[#1c1c1c]"
//                 style={smallStyle}
//               >
//                 <span className="text-[#F45132]">✓</span>
//                 <span>{benefit}</span>
//               </div>
//             ))}
//           </div>

//           {/* ================= FINAL TEXT ================= */}
//           <p className="mx-auto mt-8 max-w-[1100px] text-gray-300 light:text-[#666666]" style={smallStyle}>
//             At Rodex Web Technologies, every application is designed around business outcomes—not
//             just features.
//           </p>
//         </div>
//       </div>

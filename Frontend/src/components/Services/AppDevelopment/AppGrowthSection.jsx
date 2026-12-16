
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

const O = "text-[#ff6b3d]";
const grad = "bg-gradient-to-r from-[#ff6b3d] to-[#f15a38]";

const Eyebrow = ({ children, center }) => (
  <p className={`mb-3 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-white/70 ${center ? "justify-center" : ""}`}>
    <i className="h-1.5 w-1.5 rounded-full bg-[#ff6b3d]" />{children}
  </p>
);

const Title = ({ a, b, c }) => (
  <h2 className="text-3xl font-extrabold leading-tight md:text-5xl">{a} <span className={O}>{b}</span> {c}</h2>
);

const Btn = ({ children, href = "/contact" }) => (
  <a href={href} className={`inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition hover:-translate-y-0.5 hover:brightness-110 hover:shadow-lg hover:shadow-[#ff6b3d]/40 ${grad}`}>{children}</a>
);

const steps = [
  ["01", "Discover", "We learn your goals, users and competitors."],
  ["02", "Design", "Wireframes and UI that match your brand."],
  ["03", "Develop", "Clean, scalable code in React Native and Node.js."],
  ["04", "Test", "Cross-device, speed and security checks."],
  ["05", "Launch", "Publish on the stores, monitor and keep improving."],
];

const stack = [["Re", "React Native", "text-sky-400"], ["No", "Node.js", "text-green-400"], ["Ex", "Express", "text-zinc-300"], ["My", "MySQL", "text-blue-400"], ["Fl", "Flutter", "text-cyan-400"], ["Fb", "Firebase", "text-yellow-400"], ["Aw", "AWS", "text-orange-400"], ["Do", "Docker", "text-blue-400"]];
const checks = ["Smooth on Android and iOS", "Fast, offline-friendly and lightweight", "Secure login and data protection", "Push notifications and analytics ready"];

const STEP_DELAY = 1100; // ms between each roadmap step

/* ---------- REUSABLE SCROLL HOOK ----------
   inView becomes true when the section is visible and false again
   once it is fully out of view, so the animation replays every time. */
function useInView(threshold = 0.25) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio >= threshold) setInView(true);
        else if (entry.intersectionRatio === 0) setInView(false);
      },
      { threshold: [0, threshold] }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return [ref, inView];
}

/* Wraps any element with a reveal animation.
   from = where it comes from: "up" | "left" | "scale" */
function Reveal({ show, delay = 0, from = "up", className = "", children }) {
  const hidden = {
    up: "opacity-0 translate-y-8",
    left: "opacity-0 -translate-x-10",
    scale: "opacity-0 scale-75 translate-y-6",
  }[from];

  return (
    <div
      className={`transition-all duration-700 ease-out ${show ? "translate-x-0 translate-y-0 scale-100 opacity-100" : hidden} ${className}`}
      style={{ transitionDelay: show ? `${delay}ms` : "0ms" }}
    >
      {children}
    </div>
  );
}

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
    <section ref={sectionRef} className="bg-[#222] px-6 py-24 text-center">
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
                    ? "bg-[#3a241c] text-[#ff6b3d]"
                    : "bg-[#222] text-[#ff6b3d]"
                }`}
              >
                {n}
              </span>
              <h3 className={`mt-4 font-bold transition-colors duration-500 ${isActive ? "text-[#ff6b3d]" : "text-white"}`}>{t}</h3>
              <p className={`mt-1 text-xs transition-colors duration-500 ${isActive ? "text-white/80" : "text-white/50"}`}>{d}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}

/* ---------- TECH STACK WITH SCROLL ANIMATION ---------- */
function TechStack() {
  const [ref, show] = useInView(0.25);

  return (
    <section ref={ref} className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-24 lg:grid-cols-2">
      {/* LEFT: text slides in one by one */}
      <div>
        <Reveal show={show} from="left">
          <Eyebrow>Technology</Eyebrow>
          <Title a="Modern Stack," b="Reliable" c="Results" />
        </Reveal>

        <ul className="mt-8 space-y-3">
          {checks.map((c, i) => (
            <li key={c}>
              <Reveal show={show} from="left" delay={250 + i * 140}>
                <div className="flex items-center gap-3 text-sm text-white/80">
                  <span
                    className={`flex h-5 w-5 items-center justify-center rounded-full text-[10px] transition-all duration-500 ${
                      show ? "bg-[#ff6b3d] text-white" : "bg-white/10 text-[#ff6b3d]"
                    }`}
                    style={{ transitionDelay: show ? `${700 + i * 140}ms` : "0ms" }}
                  >
                    ✓
                  </span>
                  {c}
                </div>
              </Reveal>
            </li>
          ))}
        </ul>

        <Reveal show={show} from="up" delay={950} className="mt-8">
          <Btn>Get a Free Consultation →</Btn>
        </Reveal>
      </div>

      {/* RIGHT: tiles pop in one after another */}
      <div className="grid grid-cols-4 gap-3">
        {stack.map(([a, n, c], i) => (
          <Reveal key={n} show={show} from="scale" delay={200 + i * 100}>
            <div className="group flex aspect-[4/3] cursor-pointer flex-col items-center justify-center rounded-xl border border-white/10 bg-[#242424] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#ff6b3d] hover:shadow-[0_15px_30px_-12px_rgba(255,107,61,0.45)]">
              <span className={`mb-2 flex h-8 w-8 items-center justify-center rounded-lg bg-white/5 text-xs font-bold transition-transform duration-300 group-hover:scale-110 ${c}`}>{a}</span>
              <span className="text-[11px] text-white/80">{n}</span>
            </div>
          </Reveal>
        ))}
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

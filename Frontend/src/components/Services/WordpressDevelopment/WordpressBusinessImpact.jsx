// import { useState, useRef } from "react";
// import {
//     motion,
//     AnimatePresence,
//     useInView,
//     useReducedMotion,
//     useScroll,
//     useSpring,
//     useTransform,
// } from "motion/react";
// import { FaCheck, FaArrowRight } from "react-icons/fa";

// const checklist = [
//     "Generate more leads",
//     "Improve customer trust",
//     "Increase online visibility",
//     "Support marketing efforts",
//     "Create long-term growth opportunities",
// ];

// const services = [
//     {
//         title: "Business Website Development",
//         desc: "Professional websites designed to establish credibility and generate leads.",
//         img: "/images/wp-business-website.png",
//     },
//     {
//         title: "eCommerce Development",
//         desc: "WooCommerce-powered online stores built for seamless shopping experiences.",
//         img: "/images/ecommerce-image.png",
//     },
//     {
//         title: "Landing Page Development",
//         desc: "High-converting pages designed for campaigns and lead generation.",
//         img: "/images/landing-image.png",
//     },
//     {
//         title: "Website Redesign",
//         desc: "Transform outdated websites into modern, conversion-focused platforms.",
//         img: "/images/wp-redesign.png",
//     },
//     {
//         title: "Custom WordPress Development",
//         desc: "Advanced functionality tailored to your specific requirements.",
//         img: "/images/wp-custom.png",
//     },
//     {
//         title: "Maintenance & Support",
//         desc: "Keeping your website secure, updated, and performing at its best.",
//         img: "/images/wp-maintenance.png",
//     },
// ];

// const ease = [0.22, 1, 0.36, 1];

// function Reveal({
//     children,
//     delay = 0,
//     className = "",
//     y = 35,
// }) {
//     const ref = useRef(null);
//     const isInView = useInView(ref, {
//         once: false,
//         amount: 0.15,
//     });
//     const shouldReduceMotion = useReducedMotion();

//     return (
//         <motion.div
//             ref={ref}
//             className={className}
//             initial={false}
//             animate={
//                 isInView
//                     ? { opacity: 1, y: 0 }
//                     : {
//                           opacity: 0,
//                           y: shouldReduceMotion ? 0 : y,
//                       }
//             }
//             transition={
//                 shouldReduceMotion
//                     ? { duration: 0 }
//                     : {
//                           duration: 0.75,
//                           delay,
//                           ease,
//                       }
//             }
//         >
//             {children}
//         </motion.div>
//     );
// }

// function LetterReveal({
//     children,
//     className = "",
//     delay = 0,
// }) {
//     const ref = useRef(null);
//     const isInView = useInView(ref, {
//         once: false,
//         amount: 0.25,
//     });
//     const shouldReduceMotion = useReducedMotion();

//     const words = children.split(" ");

//     return (
//         <span
//             ref={ref}
//             className={`inline-block ${className}`}
//             aria-label={children}
//         >
//             <span className="sr-only">{children}</span>

//             <span
//                 aria-hidden="true"
//                 className="inline-flex flex-wrap"
//             >
//                 {words.map((word, wordIndex) => (
//                     <span
//                         key={`${word}-${wordIndex}`}
//                         className="inline-flex whitespace-nowrap mr-[0.25em]"
//                     >
//                         {word.split("").map((letter, letterIndex) => (
//                             <motion.span
//                                 key={`${letter}-${letterIndex}`}
//                                 className="inline-block"
//                                 initial={false}
//                                 animate={
//                                     isInView
//                                         ? {
//                                               opacity: 1,
//                                               y: 0,
//                                               rotateX: 0,
//                                           }
//                                         : {
//                                               opacity: 0,
//                                               y: shouldReduceMotion ? 0 : 22,
//                                               rotateX: shouldReduceMotion ? 0 : -45,
//                                           }
//                                 }
//                                 transition={
//                                     shouldReduceMotion
//                                         ? { duration: 0 }
//                                         : {
//                                               duration: 0.5,
//                                               delay:
//                                                   delay +
//                                                   (wordIndex * 5 + letterIndex) *
//                                                       0.025,
//                                               ease,
//                                           }
//                                 }
//                             >
//                                 {letter}
//                             </motion.span>
//                         ))}
//                     </span>
//                 ))}
//             </span>
//         </span>
//     );
// }

// /* ---------------- SPACE SCENE (UFO + astronaut) ----------------
//    - Stars twinkle in the background, a shooting star crosses now and then.
//    - Scroll: the UFO flies in from the left and drifts towards the moon,
//      tilting as it travels; its light beam switches on as it gets close.
//    - Always: UFO hovers (bob + rock), astronaut floats and sways on the moon.
//    Star positions are calculated (not random) so every render is the same.
// */
// const STARS = Array.from({ length: 46 }, (_, i) => ({
//     left: (i * 37.7 + 11) % 100,
//     top: (i * 53.3 + 7) % 100,
//     size: 1 + ((i * 7) % 3),
//     delay: (i * 0.37) % 4,
//     duration: 2.4 + ((i * 13) % 20) / 10,
// }));

// const SPACE_CSS = `
//     @keyframes ws-twinkle { 0%, 100% { opacity: .15; transform: scale(.7); } 50% { opacity: 1; transform: scale(1); } }
//     @keyframes ws-hover   { 0%, 100% { transform: translateY(0) rotate(-2deg); } 50% { transform: translateY(-14px) rotate(2deg); } }
//     @keyframes ws-float   { 0%, 100% { transform: translateY(0) rotate(-4deg); } 50% { transform: translateY(-18px) rotate(5deg); } }
//     @keyframes ws-beam    { 0%, 100% { opacity: .55; transform: scaleX(.92); } 50% { opacity: 1; transform: scaleX(1.05); } }
//     @keyframes ws-glow    { 0%, 100% { opacity: .45; transform: scale(.95); } 50% { opacity: .8; transform: scale(1.08); } }
//     @keyframes ws-shoot {
//         0%   { transform: translate(0, 0) rotate(-18deg); opacity: 0; }
//         4%   { opacity: 1; }
//         14%  { transform: translate(-520px, 170px) rotate(-18deg); opacity: 0; }
//         100% { transform: translate(-520px, 170px) rotate(-18deg); opacity: 0; }
//     }
//     .ws-star   { animation: ws-twinkle var(--d) ease-in-out var(--delay) infinite; }
//     .ws-hover  { animation: ws-hover 5s ease-in-out infinite; }
//     .ws-float  { animation: ws-float 6s ease-in-out infinite; }
//     .ws-beam   { animation: ws-beam 1.8s ease-in-out infinite; transform-origin: top center; }
//     .ws-glow   { animation: ws-glow 4s ease-in-out infinite; }
//     .ws-shoot  { animation: ws-shoot 7s linear 1.5s infinite; }
//     @media (prefers-reduced-motion: reduce) {
//         .ws-star, .ws-hover, .ws-float, .ws-beam, .ws-glow, .ws-shoot { animation: none; }
//         .ws-shoot { display: none; }
//     }
// `;

// function SpaceScene() {
//     const ref = useRef(null);
//     const reduce = useReducedMotion();
//     const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
//     const p = useSpring(scrollYProgress, { stiffness: 90, damping: 22, mass: 0.5 });

//     // UFO: flies in from the left, ends up closer to the moon
//     const ufoX = useTransform(p, [0, 0.35, 0.75], ["-70%", "0%", "22%"]);
//     const ufoY = useTransform(p, [0, 0.35, 0.75], [60, 0, -20]);
//     const ufoRotate = useTransform(p, [0, 0.35, 0.75], [-14, 0, 6]);
//     // Beam switches on as the UFO approaches the moon
//     const beamOpacity = useTransform(p, [0.4, 0.6], [0, 1]);
//     // Astronaut drifts up slightly, as if pulled by the beam
//     const astroY = useTransform(p, [0.3, 0.8], [30, -25]);
//     const astroScale = useTransform(p, [0, 0.4], [0.7, 1]);

//     return (
//         <div ref={ref} className="relative mt-16 overflow-hidden rounded-[32px] py-10">
//             <style>{SPACE_CSS}</style>

//             {/* Stars */}
//             <div aria-hidden="true" className="pointer-events-none absolute inset-0">
//                 {STARS.map((s, i) => (
//                     <span
//                         key={i}
//                         className="ws-star absolute rounded-full bg-white light:bg-[#f05a2d]/50"
//                         style={{
//                             left: `${s.left}%`,
//                             top: `${s.top}%`,
//                             width: s.size,
//                             height: s.size,
//                             "--d": `${s.duration}s`,
//                             "--delay": `${s.delay}s`,
//                         }}
//                     />
//                 ))}
//                 {/* Shooting star */}
//                 <span className="ws-shoot absolute right-[8%] top-[6%] h-[2px] w-[120px] rounded-full bg-gradient-to-l from-white to-transparent light:from-[#f05a2d]" />
//             </div>

//             <div className="relative flex items-center justify-around gap-6">
//                 {/* UFO */}
//                 <motion.div
//                     style={reduce ? undefined : { x: ufoX, y: ufoY, rotate: ufoRotate }}
//                     className="relative w-1/2 max-w-[560px] will-change-transform"
//                 >
//                     <div className="ws-hover relative">
//                         {/* Glow under the hull */}
//                         <span
//                             aria-hidden="true"
//                             className="ws-glow pointer-events-none absolute left-1/2 top-[55%] h-[45%] w-[70%] -translate-x-1/2 rounded-full blur-3xl"
//                             style={{ background: "radial-gradient(closest-side, rgba(255,190,110,0.45), transparent)" }}
//                         />
//                         {/* Light beam */}
//                         <motion.span
//                             aria-hidden="true"
//                             style={{ opacity: reduce ? 0.6 : beamOpacity }}
//                             className="pointer-events-none absolute left-[22%] top-[78%] h-[120%] w-[56%]"
//                         >
//                             <span
//                                 className="ws-beam block h-full w-full"
//                                 style={{
//                                     clipPath: "polygon(38% 0, 62% 0, 100% 100%, 0 100%)",
//                                     background: "linear-gradient(to bottom, rgba(255,214,140,0.75), rgba(255,214,140,0.18) 55%, transparent)",
//                                 }}
//                             />
//                         </motion.span>
//                         <img
//                             src="/images/spaceship.png"
//                             alt="Spaceship with WordPress logo"
//                             loading="lazy"
//                             className="relative w-full drop-shadow-[0_25px_35px_rgba(0,0,0,0.35)]"
//                         />
//                     </div>
//                 </motion.div>

//                 {/* Astronaut on the moon */}
//                 <motion.div
//                     style={reduce ? undefined : { y: astroY, scale: astroScale }}
//                     className="relative w-1/5 max-w-[150px] will-change-transform"
//                 >
//                     <span
//                         aria-hidden="true"
//                         className="ws-glow pointer-events-none absolute inset-[-35%] rounded-full blur-2xl"
//                         style={{ background: "radial-gradient(closest-side, rgba(255,236,200,0.5), transparent)" }}
//                     />
//                     <img
//                         src="/images/astronaut.png"
//                         alt="Astronaut on the moon"
//                         loading="lazy"
//                         className="ws-float relative w-full"
//                     />
//                 </motion.div>
//             </div>
//         </div>
//     );
// }

// /* ---------------- GROWING SECTION ---------------- */

// function GrowingSection() {

//     return (
//         <section className="bg-[#1c1c1c] text-white light:bg-[#fafafa] light:text-[#1c1c1c] transition-colors duration-300">
//             <div className="max-w-6xl mx-auto px-6 py-24 text-center">
//                 <h2 className="rw-heading text-white light:text-[#1c1c1c]">
//                     <LetterReveal>
//                         Your Website Should Be Growing Your Business—Not Holding It Back
//                     </LetterReveal>
//                 </h2>

//                 <div className="text-white light:text-[#555555] mt-8 space-y-1">
//                     <Reveal delay={0.2}>
//                         <p>
//                             Many businesses struggle with websites that are slow, difficult to manage, outdated, or simply ineffective at generating results.
//                         </p>
//                     </Reveal>

//                     <Reveal delay={0.3}>
//                         <p>
//                             A modern WordPress website gives you the flexibility, performance, and control needed to compete in today’s digital landscape.
//                         </p>
//                     </Reveal>

//                     <Reveal delay={0.4}>
//                         <p>
//                             Whether you’re launching a new business or upgrading an existing website, the right foundation can make all the difference.
//                         </p>
//                     </Reveal>
//                 </div>

//                 <SpaceScene />

//             </div>
//         </section>
//     );
// }

// /* ---------------- DIGITAL ASSETS SECTION ---------------- */

// function DigitalAssets() {
//     const shouldReduceMotion = useReducedMotion();

//     return (
//         <section className="bg-[#1c1c1c] text-white light:bg-[#fafafa] light:text-[#1c1c1c] transition-colors duration-300">
//             <div className="max-w-6xl mx-auto px-6 pb-20 text-center">
//                 <h2 className="rw-heading text-white light:text-[#1c1c1c]">
//                     <LetterReveal>
//                         We Don’t Just Build WordPress Websites. We Build Digital Assets That Deliver Results.
//                     </LetterReveal>
//                 </h2>

//                 <Reveal delay={0.2}>
//                     <p className="rw-lead text-white light:text-[#555555] mt-8">
//                         Your website is often your most valuable digital asset.
//                     </p>
//                 </Reveal>

//                 <Reveal delay={0.3}>
//                     <p className="text-white light:text-[#555555]">
//                         That’s why every WordPress project we build is designed to:
//                     </p>
//                 </Reveal>

//                 <ul className="mt-6 flex flex-wrap justify-center gap-x-6 gap-y-2 text-white light:text-[#555555]">
//                     {checklist.map((c, i) => (
//                         <motion.li
//                             key={c}
//                             initial={false}
//                             whileHover={
//                                 shouldReduceMotion
//                                     ? {}
//                                     : { y: -3, scale: 1.03 }
//                             }
//                             transition={{ duration: 0.25 }}
//                             className="flex items-center gap-2"
//                         >
//                             <Reveal delay={0.15 + i * 0.1}>
//                                 <span className="flex items-center gap-2">
//                                     <FaCheck className="text-[#f0603a] shrink-0" />
//                                     {c}
//                                 </span>
//                             </Reveal>
//                         </motion.li>
//                     ))}
//                 </ul>

//                 <Reveal delay={0.3}>
//                     <p className="text-white light:text-[#555555] mt-8">
//                         At Rodez Web Technologies, we focus on building websites that contribute to business growth—not just online presence.
//                     </p>
//                 </Reveal>
//             </div>
//         </section>
//     );
// }

// /* ---------------- SERVICES SECTION ---------------- */

// function Services() {
//     const [open, setOpen] = useState(0);
//     const shouldReduceMotion = useReducedMotion();

//     return (
//         <section className="bg-[#1c1c1c] text-white light:bg-[#fafafa] light:text-[#1c1c1c] transition-colors duration-300">
//             <div className="max-w-6xl mx-auto px-6 pb-20 text-center">
//                 <h2 className="rw-heading text-white light:text-[#1c1c1c]">
//                     <LetterReveal>
//                         Our WordPress Services
//                     </LetterReveal>
//                 </h2>

//                 <div className="mt-14 space-y-4 text-left">
//                     {services.map((s, i) => (
//                         <Reveal key={s.title} delay={i * 0.08}>
//                             <motion.div
//                                 whileHover={
//                                     shouldReduceMotion
//                                         ? {}
//                                         : { y: -3 }
//                                 }
//                                 transition={{ duration: 0.3, ease }}
//                                 className="bg-[#262626] light:bg-white border border-transparent light:border-[#e5e5e5] rounded-lg px-6 py-6 transition-colors duration-300"
//                             >
//                                 <button
//                                     onClick={() =>
//                                         setOpen(open === i ? -1 : i)
//                                     }
//                                     aria-expanded={open === i}
//                                     className="w-full grid grid-cols-[1fr_auto] md:grid-cols-[320px_1fr_auto] items-center gap-4 text-left"
//                                 >
//                                     <span className="flex items-center gap-4">
//                                         <span className="text-white light:text-[#888888] font-bold">
//                                             0{i + 1}
//                                         </span>

//                                         <span className="text-white light:text-[#1c1c1c] font-bold text-xl md:text-3xl">
//                                             {s.title}
//                                         </span>
//                                     </span>

//                                     <span className="text-neutral-400 light:text-[#666666] hidden md:block">
//                                         {s.desc}
//                                     </span>

//                                     <motion.span
//                                         animate={{
//                                             rotate: open === i ? 0 : -45,
//                                         }}
//                                         transition={{
//                                             duration: 0.35,
//                                             ease,
//                                         }}
//                                     >
//                                         <FaArrowRight className="text-[#f0603a] text-3xl" />
//                                     </motion.span>
//                                 </button>

//                                 <AnimatePresence initial={false}>
//                                     {open === i && (
//                                         <motion.div
//                                             key="service-image"
//                                             initial={
//                                                 shouldReduceMotion
//                                                     ? { opacity: 1 }
//                                                     : {
//                                                           height: 0,
//                                                           opacity: 0,
//                                                           y: 15,
//                                                       }
//                                             }
//                                             animate={{
//                                                 height: "auto",
//                                                 opacity: 1,
//                                                 y: 0,
//                                             }}
//                                             exit={
//                                                 shouldReduceMotion
//                                                     ? { opacity: 0 }
//                                                     : {
//                                                           height: 0,
//                                                           opacity: 0,
//                                                           y: 10,
//                                                       }
//                                             }
//                                             transition={{
//                                                 duration: shouldReduceMotion
//                                                     ? 0
//                                                     : 0.45,
//                                                 ease,
//                                             }}
//                                             className="overflow-hidden"
//                                         >
//                                             <motion.img
//                                                 src={s.img}
//                                                 alt={s.title}
//                                                 loading="lazy"
//                                                 initial={false}
//                                                 whileHover={
//                                                     shouldReduceMotion
//                                                         ? {}
//                                                         : { scale: 1.025 }
//                                                 }
//                                                 transition={{
//                                                     duration: 0.5,
//                                                     ease,
//                                                 }}
//                                                 className="mt-6 w-full max-h-[450px] object-cover rounded-md"
//                                             />
//                                         </motion.div>
//                                     )}
//                                 </AnimatePresence>
//                             </motion.div>
//                         </Reveal>
//                     ))}
//                 </div>
//             </div>
//         </section>
//     );
// }

// /* ---------------- MAIN COMPONENT ---------------- */

// export default function WordpressBusinessImpact() {
//     return (
//         <>
//             <GrowingSection />
//             <DigitalAssets />
//             <Services />
//         </>
//     );
// }




import { useEffect, useRef, useState } from "react";

const O = "text-[#ff6b3d]";
const grad = "bg-gradient-to-r from-[#ff6b3d] to-[#f15a38]";

const Eyebrow = ({ children, center }) => (
  <p className={`mb-3 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[color:var(--wp-mute)] ${center ? "justify-center" : ""}`}>
    <i className="h-1.5 w-1.5 rounded-full bg-[#ff6b3d]" />{children}
  </p>
);

function useInView(threshold = 0.3) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.intersectionRatio >= threshold) setInView(true);
        else if (e.intersectionRatio === 0) setInView(false);
      },
      { threshold: [0, threshold] }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return [ref, inView];
}

function Counter({ to, run, suffix = "", duration = 1800 }) {
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!run) { setV(0); return; }
    let raf;
    const t0 = performance.now();
    const tick = (t) => {
      const k = Math.min(1, (t - t0) / duration);
      setV(to * (1 - Math.pow(1 - k, 3)));
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [run, to, duration]);
  return <>{Math.round(v)}{suffix}</>;
}

/* ---------- icons ---------- */
const I = ({ children }) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">{children}</svg>
);
const icons = {
  theme: <I><rect x="3" y="3" width="18" height="18" rx="2" /><path d="M3 9h18" /><path d="M9 21V9" /></I>,
  builder: <I><path d="m12 2 10 5-10 5L2 7z" /><path d="m2 17 10 5 10-5" /><path d="m2 12 10 5 10-5" /></I>,
  woo: <I><circle cx="8" cy="21" r="1" /><circle cx="19" cy="21" r="1" /><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" /></I>,
  plugin: <I><path d="m16 18 6-6-6-6" /><path d="m8 6-6 6 6 6" /></I>,
  speed: <I><path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z" /></I>,
  care: <I><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" /><path d="m9 12 2 2 4-4" /></I>,
};

/* full class names so Tailwind can see them */
const tone = {
  orange: { ic: "from-orange-500 to-red-500", act: "border-orange-500/70 shadow-[0_0_0_1px_rgba(249,115,22,0.35)]", text: "text-orange-400", dot: "bg-orange-500" },
  pink: { ic: "from-pink-500 to-fuchsia-600", act: "border-pink-500/70 shadow-[0_0_0_1px_rgba(236,72,153,0.35)]", text: "text-pink-400", dot: "bg-pink-500" },
  violet: { ic: "from-violet-500 to-purple-600", act: "border-violet-500/70 shadow-[0_0_0_1px_rgba(139,92,246,0.35)]", text: "text-violet-400", dot: "bg-violet-500" },
  sky: { ic: "from-sky-500 to-blue-600", act: "border-sky-500/70 shadow-[0_0_0_1px_rgba(14,165,233,0.35)]", text: "text-sky-400", dot: "bg-sky-500" },
  green: { ic: "from-green-500 to-emerald-600", act: "border-green-500/70 shadow-[0_0_0_1px_rgba(34,197,94,0.35)]", text: "text-green-400", dot: "bg-green-500" },
  amber: { ic: "from-amber-400 to-orange-500", act: "border-amber-500/70 shadow-[0_0_0_1px_rgba(245,158,11,0.35)]", text: "text-amber-400", dot: "bg-amber-500" },
};

const services = [
  { id: "theme", t: "Custom Theme Design", short: "Built from scratch, not a template", d: "A unique design made for your brand and coded into a lightweight WordPress theme. No bloated templates, no unused code.", feats: ["Custom design, pixel-perfect", "Mobile-first & responsive", "Clean, lightweight code", "Easy for you to edit"], tags: ["Figma", "PHP", "Gutenberg"], tone: "orange" },
  { id: "builder", t: "Elementor & Page Builders", short: "Drag, drop and edit anything", d: "Flexible pages built with Elementor so your team can update content and launch new pages without calling a developer.", feats: ["Reusable page sections", "Edit text & images yourself", "Landing pages in minutes", "Consistent brand styling"], tags: ["Elementor", "Divi", "Gutenberg"], tone: "pink" },
  { id: "woo", t: "WooCommerce Stores", short: "Sell online with confidence", d: "Complete online stores with secure checkout, payment gateways, inventory and order management, ready to take orders.", feats: ["Secure payment gateways", "Products, variants & stock", "Coupons & shipping rules", "Order emails & invoices"], tags: ["WooCommerce", "Razorpay", "Stripe"], tone: "violet" },
  { id: "plugin", t: "Plugin Development", short: "Custom features, made for you", d: "When a ready-made plugin isn't enough, we build custom plugins and integrations that do exactly what your business needs.", feats: ["Custom post types & fields", "API & CRM integrations", "Booking & membership tools", "Clean, secure code"], tags: ["PHP", "REST API", "ACF"], tone: "sky" },
  { id: "speed", t: "Speed & SEO Optimisation", short: "Faster sites rank and convert", d: "We tune performance and on-page SEO so your site loads in about a second, passes Core Web Vitals and ranks higher on Google.", feats: ["Core Web Vitals passing", "Image & cache optimisation", "SEO-friendly structure", "Schema & sitemaps"], tags: ["WP Rocket", "Yoast", "CDN"], tone: "green" },
  { id: "care", t: "Security & Maintenance", short: "Your site, safe and up to date", d: "Regular updates, backups and security monitoring keep your website safe, fast and online, so you can focus on your business.", feats: ["Daily backups", "Malware scans & firewall", "Core & plugin updates", "Uptime monitoring"], tags: ["Backups", "Firewall", "Updates"], tone: "amber" },
];

function Preview({ id }) {
  const box = "rounded-md bg-[color:var(--wp-chip)]";
  if (id === "theme")
    return (
      <div className="space-y-2">
        <div className={`h-3 w-full ${box}`} />
        <div className={`h-14 rounded-lg ${grad} opacity-90`} />
        <div className="grid grid-cols-3 gap-2"><i className={`h-10 ${box}`} /><i className={`h-10 ${box}`} /><i className={`h-10 ${box}`} /></div>
      </div>
    );
  if (id === "builder")
    return (
      <div className="grid grid-cols-[70px_1fr] gap-3">
        <div className="space-y-1.5">{["Heading", "Image", "Button"].map((w) => <div key={w} className="rounded-md bg-[color:var(--wp-chip)] px-2 py-1.5 text-[9px] text-[color:var(--wp-mute)]">⠿ {w}</div>)}</div>
        <div className="rounded-lg border border-dashed border-pink-400/60 p-2"><div className={`h-6 rounded ${box}`} /><div className="mt-2 flex h-10 items-center justify-center rounded bg-pink-500/20 text-[10px] text-pink-300">Drop widget here</div></div>
      </div>
    );
  if (id === "woo")
    return (
      <div className="grid grid-cols-3 gap-2">
        {["₹1,499", "₹2,299", "₹999"].map((p, i) => (
          <div key={p} className="rounded-lg bg-[color:var(--wp-chip)] p-2"><div className={`h-10 rounded ${["bg-violet-500/60", "bg-fuchsia-500/60", "bg-indigo-500/60"][i]}`} /><p className="mt-1.5 text-[10px] font-bold text-[color:var(--wp-text)]">{p}</p><div className="mt-1 rounded bg-violet-500 py-0.5 text-center text-[8px] font-bold text-white">Add to cart</div></div>
        ))}
      </div>
    );
  if (id === "plugin")
    return (
      <pre className="overflow-hidden font-mono text-[10.5px] leading-5 text-[color:var(--wp-soft)]">
        <span className="text-sky-400">add_action</span>(<span className="text-green-400">'init'</span>, <span className="text-amber-300">'register_cpt'</span>);{"\n"}
        <span className="text-pink-400">function</span> <span className="text-sky-300">register_cpt</span>() {"{"}{"\n"}
        {"  "}<span className="text-sky-400">register_post_type</span>(<span className="text-green-400">'portfolio'</span>);{"\n"}
        {"}"}
      </pre>
    );
  if (id === "speed")
    return (
      <div className="space-y-2.5">
        {[["LCP", "1.1s", 22], ["CLS", "0.02", 8], ["TBT", "40ms", 14]].map(([l, v, w]) => (
          <div key={l} className="flex items-center gap-3 text-[10px]"><span className="w-7 text-[color:var(--wp-mute)]">{l}</span><div className="h-2 flex-1 overflow-hidden rounded-full bg-[color:var(--wp-chip)]"><i className="block h-full rounded-full bg-green-500" style={{ width: `${w + 40}%` }} /></div><span className="w-10 text-right font-bold text-green-400">{v}</span></div>
        ))}
      </div>
    );
  return (
    <ul className="space-y-2 text-[11px]">
      {["Daily backup completed", "Malware scan: clean", "12 plugins updated", "Uptime 99.9%"].map((x) => <li key={x} className="flex items-center gap-2 text-[color:var(--wp-soft)]"><span className="flex h-4 w-4 items-center justify-center rounded-full bg-green-500/20 text-[9px] text-green-400">✓</span>{x}</li>)}
    </ul>
  );
}

const band = [[100, "+", "Websites Delivered"], [8, "+", "Years of Experience"], [60, "+", "Happy Clients"], [24, "/7", "Support & Maintenance"]];

export default function WordpressBusinessImpact() {
  const [active, setActive] = useState(0);
  const [ref, show] = useInView(0.3);
  const s = services[active];
  const t = tone[s.tone];

  return (
    <>
      <section className="mx-auto max-w-7xl px-6 py-24 text-[color:var(--wp-text)]">
        <style>{`@keyframes wpSwap{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:translateY(0)}} .wp-swap{animation:wpSwap .45s ease-out both}`}</style>

        <div className="mx-auto mb-14 max-w-3xl text-center">
          <Eyebrow center>What we build</Eyebrow>
          <h2 className="text-3xl font-extrabold leading-tight text-[color:var(--wp-text)] md:text-5xl">
            Every Kind Of <span className={O}>WordPress Website</span>
          </h2>
          <p className="mt-4 text-[color:var(--wp-soft)]">From a simple business site to a full online store, pick what you need. We handle design, development and everything after launch.</p>
        </div>

        <div className="grid gap-6 lg:grid-cols-[0.9fr_1.3fr]">
          {/* service list */}
          <div className="space-y-3">
            {services.map((x, i) => {
              const on = i === active;
              const tt = tone[x.tone];
              return (
                <button
                  key={x.id}
                  onClick={() => setActive(i)}
                  onMouseEnter={() => setActive(i)}
                  className={`flex w-full items-center gap-4 rounded-2xl border p-4 text-left transition-all duration-300 ${on ? `${tt.act} bg-[color:var(--wp-card)]` : "border-[color:var(--wp-line)] bg-[color:var(--wp-card)] hover:border-[color:var(--wp-text)]/25"}`}
                >
                  <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br text-white shadow-lg transition-transform duration-300 ${tt.ic} ${on ? "scale-110" : ""}`}>{icons[x.id]}</span>
                  <span className="flex-1">
                    <span className={`block font-bold transition-colors duration-300 ${on ? tt.text : "text-[color:var(--wp-text)]"}`}>{x.t}</span>
                    <span className="mt-0.5 block text-xs text-[color:var(--wp-mute)]">{x.short}</span>
                  </span>
                  <span className={`text-lg transition-all duration-300 ${on ? `${tt.text} translate-x-0 opacity-100` : "-translate-x-2 opacity-0"}`}>→</span>
                </button>
              );
            })}
          </div>

          {/* detail panel */}
          <div key={s.id} className={`wp-swap relative overflow-hidden rounded-3xl border bg-gradient-to-br from-[color:var(--wp-card)] to-[color:var(--wp-bg2)] p-8 text-[color:var(--wp-text)] ${t.act}`}>
            <span className="pointer-events-none absolute -right-2 -top-6 select-none text-[9rem] font-extrabold leading-none text-white/[0.04]">0{active + 1}</span>
            <div className="relative">
              <div className="flex items-center gap-4">
                <span className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br text-white shadow-lg ${t.ic}`}>{icons[s.id]}</span>
                <h3 className="text-2xl font-extrabold text-[color:var(--wp-text)]">{s.t}</h3>
              </div>
              <p className="mt-5 max-w-xl text-[color:var(--wp-soft)]">{s.d}</p>

              <div className="mt-6 grid gap-6 md:grid-cols-2">
                <ul className="space-y-3">
                  {s.feats.map((f) => (
                    <li key={f} className="flex items-center gap-3 text-sm text-[color:var(--wp-soft)]">
                      <span className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[10px] text-white ${t.dot}`}>✓</span>{f}
                    </li>
                  ))}
                </ul>
                <div className="rounded-2xl border border-[color:var(--wp-line)] bg-[color:var(--wp-bg)] p-4"><Preview id={s.id} /></div>
              </div>

              <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap gap-2">
                  {s.tags.map((g) => <span key={g} className="rounded-full bg-[color:var(--wp-chip)] px-3 py-1 text-[11px] text-[color:var(--wp-mute)]">{g}</span>)}
                </div>
                <a href="/contact" className={`inline-flex rounded-full px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-[#ff6b3d]/40 ${grad}`}>Get a Quote →</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STATS BAND */}
      <section ref={ref} className="bg-gradient-to-r from-[#ff7a45] to-[#f15a38] px-6 py-14 text-white">
        <div className="mx-auto grid max-w-5xl grid-cols-2 gap-8 md:grid-cols-4 md:divide-x md:divide-white/30">
          {band.map(([n, suf, l]) => (
            <div key={l} className="text-center">
              <p className="text-4xl font-extrabold md:text-5xl"><Counter to={n} run={show} suffix={suf} /></p>
              <p className="mt-1 text-xs text-white/90">{l}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
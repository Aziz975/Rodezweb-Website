// import { useState, useEffect, useRef } from "react";
// import {
//     motion,
//     AnimatePresence,
//     useInView,
//     useReducedMotion,
// } from "motion/react";
// import {
//     FaChevronLeft,
//     FaChevronRight,
//     FaPlus,
//     FaMinus,
// } from "react-icons/fa";

// const ACCENT = "bg-[#f0603a]";

// const steps = [
//     {
//         title: "Discover",
//         desc: "Understanding your business, audience, and goals.",
//     },
//     {
//         title: "Plan",
//         desc: "Creating the structure, content, and growth strategy.",
//     },
//     {
//         title: "Design & Develop",
//         desc: "Building a professional and user-friendly website.",
//     },
//     {
//         title: "Launch & Optimize",
//         desc: "Continuous improvements to support long-term success.",
//     },
// ];

// const tags = [
//     "Growth-Focused Approach",
//     "Custom Design & Development",
//     "SEO-Ready Foundation",
//     "Conversion-Focused Design",
//     "Ongoing Support",
// ];

// const faqs = [
//     {
//         q: "Q. Why should I choose WordPress for my website?",
//         a: "WordPress is flexible, SEO-friendly, easy to manage, and suitable for almost every type of website.",
//     },
//     {
//         q: "Q. Can I update the website myself after launch?",
//         a: "Yes. We build user-friendly websites that allow you to easily manage content, images, and pages.",
//     },
//     {
//         q: "Q. Do you create custom WordPress websites?",
//         a: "Absolutely. Every website is tailored to your brand and business requirements.",
//     },
//     {
//         q: "Q. Will my WordPress website be mobile-friendly?",
//         a: "Yes. Every website we develop is fully responsive across all devices.",
//     },
//     {
//         q: "Q. Do you provide maintenance and support?",
//         a: "Yes. We offer ongoing support, updates, backups, and security monitoring.",
//     },
// ];

// const ease = [0.22, 1, 0.36, 1];

// /* ---------------- REUSABLE REVEAL ---------------- */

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

// /* ---------------- LETTER REVEAL ---------------- */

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

// /* ---------------- PROCESS ---------------- */

// function Process() {
//     const [idx, setIdx] = useState(0);
//     const [maxIdx, setMaxIdx] = useState(Math.max(0, steps.length - 3));

//     const viewportRef = useRef(null);
//     const trackRef = useRef(null);
//     const touchX = useRef(null);

//     const shouldReduceMotion = useReducedMotion();

//     // Calculate slider movement based on screen width
//     useEffect(() => {
//         const measure = () => {
//             const vp = viewportRef.current;
//             const tr = trackRef.current;
//             const first = tr && tr.querySelector("[data-step]");

//             if (!vp || !first) return;

//             const card = first.offsetWidth;
//             const gap = parseFloat(getComputedStyle(tr).columnGap) || 0;
//             const total =
//                 steps.length * card + (steps.length - 1) * gap;

//             const max = Math.max(
//                 0,
//                 Math.ceil(
//                     (total - vp.clientWidth) / (card + gap)
//                 )
//             );

//             setMaxIdx(max);
//             setIdx((i) => Math.min(i, max));
//         };

//         measure();

//         window.addEventListener("resize", measure);

//         return () => window.removeEventListener("resize", measure);
//     }, []);

//     const prev = () => setIdx((i) => Math.max(0, i - 1));

//     const next = () => setIdx((i) => Math.min(maxIdx, i + 1));

//     // Swipe support on touch devices
//     const onTouchStart = (e) => {
//         touchX.current = e.touches[0].clientX;
//     };

//     const onTouchEnd = (e) => {
//         if (touchX.current === null) return;

//         const dx = e.changedTouches[0].clientX - touchX.current;
//         touchX.current = null;

//         if (Math.abs(dx) > 40) {
//             (dx < 0 ? next : prev)();
//         }
//     };

//     return (
//         <section
//             className="bg-cover bg-center"
//             style={{
//                 backgroundImage:
//                     "linear-gradient(rgba(28,28,28,.6),rgba(28,28,28,.6)), url('/images/wordpress-process-bg.jpg')",
//             }}
//         >
//             <div className="grid gap-12 py-16 lg:min-h-[660px] lg:grid-cols-[382px_minmax(0,1fr)] lg:items-center lg:gap-0 lg:py-[90px]">

//                 {/* Process introduction card */}
//                 <Reveal y={40}>
//                     <motion.div
//                         whileHover={
//                             shouldReduceMotion ? {} : { y: -5 }
//                         }
//                         transition={{ duration: 0.4, ease }}
//                         className="bg-[#262626] px-6 py-12 sm:px-9 sm:py-14"
//                     >
//                         <h2 className="rw-heading text-center text-white">
//                             <LetterReveal>
//                                 From Strategy To Launch
//                             </LetterReveal>
//                         </h2>

//                         <Reveal delay={0.3}>
//                             <p className="rw-lead mt-8 text-white">
//                                 Whether you’re launching a new business or upgrading an existing presence, we create wordpress websites that align with your objectives and deliver measurable results.
//                             </p>
//                         </Reveal>
//                     </motion.div>
//                 </Reveal>

//                 {/* Process carousel */}
//                 <div className="relative h-[370px] min-w-0">
//                     <motion.button
//                         aria-label="Previous"
//                         onClick={prev}
//                         disabled={idx === 0}
//                         whileHover={
//                             shouldReduceMotion ? {} : { scale: 1.12, x: -3 }
//                         }
//                         whileTap={
//                             shouldReduceMotion ? {} : { scale: 0.9 }
//                         }
//                         className="absolute left-1 top-[165px] z-20 flex h-[46px] w-[46px] -translate-y-1/2 items-center justify-center rounded-full bg-white text-neutral-900 shadow-md disabled:cursor-not-allowed disabled:opacity-40 lg:left-[13px] lg:h-[50px] lg:w-[50px]"
//                     >
//                         <FaChevronLeft />
//                     </motion.button>

//                     <div
//                         ref={viewportRef}
//                         onTouchStart={onTouchStart}
//                         onTouchEnd={onTouchEnd}
//                         className="relative mx-14 h-full overflow-hidden [--cw:240px] [--gap:32px] sm:[--cw:280px] sm:[--gap:40px] lg:ml-[63px] lg:mr-[39px] lg:[--cw:325px] lg:[--gap:50px]"
//                     >
//                         <motion.div
//                             ref={trackRef}
//                             className="relative flex h-full w-max gap-[var(--gap)]"
//                             animate={{
//                                 x: `calc(-1 * ${idx} * (var(--cw) + var(--gap)))`,
//                             }}
//                             transition={
//                                 shouldReduceMotion
//                                     ? { duration: 0 }
//                                     : {
//                                           duration: 0.5,
//                                           ease,
//                                       }
//                             }
//                         >
//                             {/* Horizontal line behind markers */}
//                             <div
//                                 aria-hidden="true"
//                                 className="absolute left-0 right-0 top-[163px] z-0 h-1 bg-[#d5d9e6]"
//                             />

//                             {steps.map((s, i) => {
//                                 const top = i % 2 === 0;

//                                 const marker = (
//                                     <motion.span
//                                         initial={false}
//                                         whileHover={
//                                             shouldReduceMotion
//                                                 ? {}
//                                                 : {
//                                                       scale: 1.15,
//                                                       rotate: 8,
//                                                   }
//                                         }
//                                         transition={{ duration: 0.3 }}
//                                         className={`mx-auto flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-[3px] border-white text-lg font-semibold text-white ${ACCENT}`}
//                                     >
//                                         {i + 1}
//                                     </motion.span>
//                                 );

//                                 const card = (
//                                     <motion.div
//                                         initial={false}
//                                         whileHover={
//                                             shouldReduceMotion
//                                                 ? {}
//                                                 : { y: -6, scale: 1.02 }
//                                         }
//                                         transition={{ duration: 0.3, ease }}
//                                         className="relative z-10 rounded-md bg-white px-6 py-6 text-center shadow-lg"
//                                     >
//                                         <h3 className="rw-card-title text-neutral-900">
//                                             {s.title}
//                                         </h3>

//                                         <p className="rw-text mt-3 text-slate-500">
//                                             {s.desc}
//                                         </p>
//                                     </motion.div>
//                                 );

//                                 return (
//                                     <div
//                                         key={s.title}
//                                         data-step
//                                         className={`flex h-[370px] w-[var(--cw)] shrink-0 flex-col ${top ? "pt-[55px]" : "pt-[27px]"}`}
//                                     >
//                                         {top ? (
//                                             <>
//                                                 <Reveal delay={i * 0.12}>
//                                                     {card}
//                                                 </Reveal>

//                                                 <div className="mt-6">
//                                                     <Reveal delay={i * 0.12 + 0.15}>
//                                                         {marker}
//                                                     </Reveal>
//                                                 </div>
//                                             </>
//                                         ) : (
//                                             <>
//                                                 <div className="mb-[22px]">
//                                                     <Reveal delay={i * 0.12}>
//                                                         {marker}
//                                                     </Reveal>
//                                                 </div>

//                                                 <Reveal delay={i * 0.12 + 0.15}>
//                                                     {card}
//                                                 </Reveal>
//                                             </>
//                                         )}
//                                     </div>
//                                 );
//                             })}
//                         </motion.div>
//                     </div>

//                     <motion.button
//                         aria-label="Next"
//                         onClick={next}
//                         disabled={idx >= maxIdx}
//                         whileHover={
//                             shouldReduceMotion ? {} : { scale: 1.12, x: 3 }
//                         }
//                         whileTap={
//                             shouldReduceMotion ? {} : { scale: 0.9 }
//                         }
//                         className="absolute right-1 top-[165px] z-20 flex h-[46px] w-[46px] -translate-y-1/2 items-center justify-center rounded-full bg-white text-neutral-900 shadow-md disabled:cursor-not-allowed disabled:opacity-40 lg:right-[15px] lg:h-[50px] lg:w-[50px]"
//                     >
//                         <FaChevronRight />
//                     </motion.button>
//                 </div>
//             </div>
//         </section>
//     );
// }

// /* ---------------- WHY RODEZ ---------------- */

// function WhyRodez() {
//     const shouldReduceMotion = useReducedMotion();

//     return (
//         <section className="bg-[#1c1c1c] text-white light:bg-[#fafafa] light:text-[#1c1c1c] transition-colors duration-300">
//             <div className="max-w-7xl mx-auto px-6 py-20 grid lg:grid-cols-[1.2fr_1fr] gap-10 items-start">

//                 <div>
//                     <Reveal>
//                         <p className="text-white light:text-[#555555] uppercase">
//                             Why Rodez
//                         </p>
//                     </Reveal>

//                     <h2 className="rw-heading text-white light:text-[#1c1c1c] mt-4">
//                         <LetterReveal>
//                             Why Businesses Choose Rodez For WordPress Development
//                         </LetterReveal>
//                     </h2>

//                     <div className="text-white light:text-[#555555] mt-8 leading-8">
//                         <Reveal delay={0.2}>
//                             <p>
//                                 Many businesses rely on developers for every small update.
//                             </p>
//                         </Reveal>

//                         <Reveal delay={0.3}>
//                             <p className="rw-lead text-justify">
//                                 With WordPress, you get the flexibility to manage your content while still having a professional, high-performing website.
//                             </p>
//                         </Reveal>
//                     </div>
//                 </div>

//                 <div>
//                     <Reveal delay={0.2}>
//                         <p className="text-white light:text-[#555555]">
//                             WordPress Experts Who Think Like Business Owners.
//                         </p>
//                     </Reveal>

//                     <div className="mt-6 flex flex-wrap gap-4">
//                         {tags.map((t, i) => (
//                             <Reveal
//                                 key={t}
//                                 delay={i * 0.1}
//                             >
//                                 <motion.span
//                                     whileHover={
//                                         shouldReduceMotion
//                                             ? {}
//                                             : {
//                                                   y: -5,
//                                                   scale: 1.04,
//                                               }
//                                     }
//                                     whileTap={
//                                         shouldReduceMotion
//                                             ? {}
//                                             : { scale: 0.96 }
//                                     }
//                                     transition={{ duration: 0.3, ease }}
//                                     className="inline-block bg-neutral-800 text-white light:bg-[#eeeeee] light:text-[#1c1c1c] text-xs tracking-widest uppercase rounded-full px-5 py-4"
//                                 >
//                                     {t}
//                                 </motion.span>
//                             </Reveal>
//                         ))}
//                     </div>
//                 </div>
//             </div>
//         </section>
//     );
// }

// /* ---------------- FAQS ---------------- */

// function Faqs() {
//     const [open, setOpen] = useState(0);
//     const shouldReduceMotion = useReducedMotion();

//     return (
//         <section className="bg-[#1c1c1c] text-white light:bg-[#fafafa] light:text-[#1c1c1c] transition-colors duration-300">
//             <div className="max-w-7xl mx-auto px-6 pb-20 grid lg:grid-cols-2 gap-10">

//                 <div>
//                     <Reveal>
//                         <p className="text-white light:text-[#555555]">
//                             FAQS
//                         </p>
//                     </Reveal>

//                     <h2 className="rw-heading text-white light:text-[#1c1c1c] mt-4">
//                         <LetterReveal>
//                             Frequently Asked Questions!
//                         </LetterReveal>
//                     </h2>

//                     <Reveal delay={0.25}>
//                         <p className="rw-lead text-white light:text-[#555555] mt-8 max-w-md">
//                             Find answers to common questions about our services, process, timelines, and how we help businesses achieve their digital goals.
//                         </p>
//                     </Reveal>
//                 </div>

//                 <div className="space-y-4">
//                     {faqs.map((f, i) => (
//                         <Reveal
//                             key={f.q}
//                             delay={i * 0.08}
//                         >
//                             <motion.div
//                                 whileHover={
//                                     shouldReduceMotion
//                                         ? {}
//                                         : { y: -3 }
//                                 }
//                                 transition={{ duration: 0.25 }}
//                             >
//                                 <button
//                                     onClick={() =>
//                                         setOpen(open === i ? -1 : i)
//                                     }
//                                     aria-expanded={open === i}
//                                     className="w-full bg-white rounded-md px-5 py-5 flex items-center gap-4 text-left font-semibold text-neutral-900 hover:bg-[#f5f5f5] transition-colors duration-300"
//                                 >
//                                     <motion.span
//                                         key={open === i ? "minus" : "plus"}
//                                         initial={
//                                             shouldReduceMotion
//                                                 ? false
//                                                 : {
//                                                       rotate: -90,
//                                                       opacity: 0,
//                                                   }
//                                         }
//                                         animate={{
//                                             rotate: 0,
//                                             opacity: 1,
//                                         }}
//                                         transition={{ duration: 0.25 }}
//                                     >
//                                         {open === i ? (
//                                             <FaMinus />
//                                         ) : (
//                                             <FaPlus />
//                                         )}
//                                     </motion.span>

//                                     {f.q}
//                                 </button>

//                                 <AnimatePresence initial={false}>
//                                     {open === i && (
//                                         <motion.div
//                                             key="faq-answer"
//                                             initial={
//                                                 shouldReduceMotion
//                                                     ? { opacity: 0 }
//                                                     : {
//                                                           height: 0,
//                                                           opacity: 0,
//                                                           y: -8,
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
//                                                           y: -8,
//                                                       }
//                                             }
//                                             transition={{
//                                                 duration: shouldReduceMotion
//                                                     ? 0
//                                                     : 0.35,
//                                                 ease,
//                                             }}
//                                             className="overflow-hidden"
//                                         >
//                                             <div className="bg-white rounded-md border-t-2 border-[#f0603a] mt-1 px-6 py-6 text-neutral-800 leading-7">
//                                                 {f.a}
//                                             </div>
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

// export default function WordpressProcessFaqSection() {
//     return (
//         <>
//             <Process />
//             <WhyRodez />
//             <Faqs />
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

const steps = [
  ["01", "Plan", "We learn your business, pages and goals, then map out the site structure."],
  ["02", "Design", "A custom design mockup, shared and approved by you before any code is written."],
  ["03", "Develop", "A clean, fast WordPress build with a custom theme and only the plugins you need."],
  ["04", "Test", "Speed, security, mobile and browser checks before anything goes live."],
  ["05", "Launch", "We go live, train you to edit your site, and keep it updated and backed up."],
];

const faqs = [
  ["How long does a WordPress website take to build?", "A typical business website takes 2 to 4 weeks. Larger sites and WooCommerce stores usually take 4 to 8 weeks, depending on pages and features."],
  ["Can I edit the website myself after launch?", "Yes. We build the site so you can update text, images, blogs and products on your own, and we train you on how to do it."],
  ["Will my website be fast and SEO friendly?", "Yes. We optimise speed, mobile layout and on-page SEO from the start, so your site is ready to rank and loads quickly."],
  ["Do you build online stores with WooCommerce?", "Yes. We set up complete stores with products, secure payments, shipping, coupons and order emails."],
  ["Do you provide support after the website goes live?", "Yes. We offer maintenance plans with updates, backups, security monitoring and quick support when you need changes."],
];

const perks = ["Free consultation & quote", "Custom design mockup", "Mobile & SEO ready", "Training & support after launch"];

const gridStyle = {
  backgroundImage:
    "linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)",
  backgroundSize: "60px 60px",
  WebkitMaskImage: "radial-gradient(ellipse 90% 90% at 50% 50%, #000 20%, transparent 100%)",
  maskImage: "radial-gradient(ellipse 90% 90% at 50% 50%, #000 20%, transparent 100%)",
};

export default function WordpressProcessFaqSection() {
  const ref = useRef(null);
  const [p, setP] = useState(0);
  const [open, setOpen] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const prog = (vh * 0.7 - r.top) / (r.height + vh * 0.1);
      setP(Math.min(1, Math.max(0, prog)));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <>
      {/* PROCESS */}
      <section className="bg-[color:var(--wp-bg2)] px-6 py-24 text-[color:var(--wp-text)]">
        <div className="mx-auto max-w-7xl">
          <div data-reveal className="mx-auto mb-14 max-w-3xl text-center">
            <Eyebrow center>How we work</Eyebrow>
            <h2 className="text-3xl font-extrabold leading-tight text-[color:var(--wp-text)] md:text-5xl">
              From Idea To <span className={O}>Live Website</span> In 5 Steps
            </h2>
            <p className="mt-4 text-[color:var(--wp-soft)]">A simple, transparent process, so you always know what's happening and what comes next.</p>
          </div>

          <div ref={ref}>
            {/* progress bar */}
            <div className="mb-8 h-1.5 overflow-hidden rounded-full bg-[color:var(--wp-chip)]">
              <div className={`h-full rounded-full ${grad} shadow-[0_0_14px_rgba(255,107,61,0.7)] transition-[width] duration-300`} style={{ width: `${p * 100}%` }} />
            </div>

            <div className="grid gap-4 md:grid-cols-5">
              {steps.map(([n, t, d], i) => {
                const on = p >= (i + 0.5) / steps.length;
                return (
                  <div
                    key={n}
                    data-reveal
                    style={{ "--reveal-delay": `${0 + i * 0.1}s` }}
                    className={`fx-spot relative rounded-2xl border p-6 transition-all duration-500 hover:border-[#ff6b3d] ${on ? "-translate-y-1.5 border-[#ff6b3d]/60 bg-[color:var(--wp-card)] shadow-[0_20px_40px_-20px_rgba(255,107,61,0.45)]" : "border-[color:var(--wp-line)] bg-[color:var(--wp-card)] opacity-60"}`}
                  >
                    <span className={`flex h-11 w-11 items-center justify-center rounded-full text-sm font-bold transition-all duration-500 ${on ? "bg-[#ff6b3d] text-white shadow-[0_0_22px_rgba(255,107,61,0.6)]" : "bg-[color:var(--wp-chip)] text-[color:var(--wp-mute)]"}`}>{n}</span>
                    <h3 className="mt-5 text-lg font-bold text-[color:var(--wp-text)]">{t}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-[color:var(--wp-soft)]">{d}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-4xl px-6 py-24">
        <div data-reveal className="mb-12 text-center">
          <Eyebrow center>FAQs</Eyebrow>
          <h2 className="text-3xl font-extrabold leading-tight text-[color:var(--wp-text)] md:text-5xl">Questions About <span className={O}>WordPress?</span></h2>
          <p className="mt-4 text-[color:var(--wp-soft)]">Quick answers to what clients ask us most.</p>
        </div>

        <div className="space-y-3">
          {faqs.map(([q, a], i) => {
            const isOpen = open === i;
            return (
              <div key={q} data-reveal style={{ "--reveal-delay": `${0 + i * 0.08}s` }} className={`overflow-hidden rounded-2xl border transition-all duration-300 hover:-translate-y-0.5 ${isOpen ? "border-[#ff6b3d]/60 bg-[color:var(--wp-card)]" : "border-[color:var(--wp-line)] bg-[color:var(--wp-card)] hover:border-[color:var(--wp-text)]/25"}`}>
                <button onClick={() => setOpen(isOpen ? -1 : i)} className="flex w-full items-center gap-4 p-5 text-left">
                  <span className="flex-1 font-semibold text-[color:var(--wp-text)]">{q}</span>
                  <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-lg leading-none transition-all duration-300 ${isOpen ? `${grad} rotate-45 text-white` : "bg-[color:var(--wp-chip)] text-[#ff6b3d]"}`}>+</span>
                </button>
                <div className={`grid transition-all duration-300 ease-out ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                  <div className="overflow-hidden"><p className="px-5 pb-5 text-sm leading-relaxed text-[color:var(--wp-soft)]">{a}</p></div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-6 pb-24">
        <div data-reveal="zoom" className="relative overflow-hidden rounded-[2rem] border border-[#ff6b3d]/30 bg-gradient-to-br from-[color:var(--wp-card)] via-[color:var(--wp-bg2)] to-[color:var(--wp-bg)] p-10 text-[color:var(--wp-text)] md:p-16">
          <div className="pointer-events-none absolute inset-0" style={gridStyle} />
          <div className="fx-drift pointer-events-none absolute -right-20 -top-20 h-80 w-80 rounded-full bg-[#ff6b3d]/30 blur-[100px]" />

          <div className="relative grid items-center gap-10 lg:grid-cols-[1.4fr_1fr]">
            <div>
              <Eyebrow>Let's build it</Eyebrow>
              <h2 className="text-4xl font-extrabold leading-[1.05] text-[color:var(--wp-text)] md:text-6xl">
                Ready For A WordPress Website <span className={O}>That Works?</span>
              </h2>
              <p className="mt-5 max-w-xl text-[color:var(--wp-soft)]">Tell us about your project and get a free consultation and quote within 24 hours.</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="/contact" className="group relative inline-flex items-center overflow-hidden rounded-full border border-transparent bg-gradient-to-r from-[#ff6b3d] to-[#f15a38] px-7 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:border-[color:var(--wp-text)]">
                  <span className="absolute inset-0 translate-y-full bg-black transition-transform duration-300 ease-out group-hover:translate-y-0" />
                  <span className="relative z-10 flex items-center gap-2 transition-colors duration-300">Get Free Quote →</span>
                </a>
                <a href="#wordpress-work" className="group relative inline-flex items-center overflow-hidden rounded-full border border-[color:var(--wp-line)] bg-[color:var(--wp-chip)] px-7 py-3.5 text-sm font-semibold text-[color:var(--wp-text)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#ff6b3d] hover:text-white">
                  <span className="absolute inset-0 translate-y-full bg-gradient-to-r from-[#ff6b3d] to-[#f15a38] transition-transform duration-300 ease-out group-hover:translate-y-0" />
                  <span className="relative z-10 flex items-center gap-2 transition-colors duration-300">▶ View Our Work</span>
                </a>
              </div>
            </div>

            <div className="fx-lift rounded-3xl border border-[color:var(--wp-line)] bg-[color:var(--wp-chip)] p-6 backdrop-blur">
              <p className="mb-4 text-xs font-bold uppercase tracking-widest text-[color:var(--wp-mute)]">What you get</p>
              <ul className="space-y-3">
                {perks.map((x, i) => (
                  <li key={x} data-reveal="right" style={{ "--reveal-delay": `${0.3 + i * 0.1}s` }} className="flex items-center gap-3 text-sm transition-transform duration-300 hover:translate-x-1.5">
                    <span className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white ${grad}`}>✓</span>{x}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
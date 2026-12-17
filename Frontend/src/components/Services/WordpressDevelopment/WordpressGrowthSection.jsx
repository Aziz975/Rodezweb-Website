// // // import { useRef } from "react";
// // // import {
// // //     motion,
// // //     useInView,
// // //     useReducedMotion,
// // // } from "motion/react";
// // // import {
// // //     FaMoneyBillAlt,
// // //     FaRegUser,
// // //     FaUserAstronaut,
// // //     FaCube,
// // // } from "react-icons/fa";

// // // const stats = [
// // //     ["+78%", "Websites powered by WordPress."],
// // //     ["+160", "Businesses Empowered"],
// // //     ["99%", "Client Satisfaction Rate"],
// // // ];

// // // const benefits = [
// // //     {
// // //         title: "Generate More Leads",
// // //         desc: "Turn website visitors into inquiries and customers.",
// // //         tint: "bg-indigo-900/60 text-indigo-400",
// // //         Icon: FaMoneyBillAlt,
// // //     },
// // //     {
// // //         title: "Build Credibility",
// // //         desc: "Create a professional online presence that inspires confidence.",
// // //         tint: "bg-red-900/50 text-red-400",
// // //         Icon: FaRegUser,
// // //     },
// // //     {
// // //         title: "Improve User Experience",
// // //         desc: "Deliver seamless experiences across all devices.",
// // //         tint: "bg-teal-900/60 text-teal-300",
// // //         Icon: FaUserAstronaut,
// // //     },
// // //     {
// // //         title: "Support Long-Term Growth",
// // //         desc: "Scale your website as your business evolves.",
// // //         tint: "bg-pink-900/50 text-pink-400",
// // //         Icon: FaCube,
// // //     },
// // // ];

// // // const performance = [
// // //     {
// // //         n: "01",
// // //         title: "Fast Loading Speeds",
// // //         desc: "Optimized for performance and user experience.",
// // //         bg: "bg-neutral-500",
// // //         pos: "lg:mt-8",
// // //     },
// // //     {
// // //         n: "02",
// // //         title: "Mobile Responsive",
// // //         desc: "Looks and performs beautifully across all devices.",
// // //         bg: "bg-neutral-400",
// // //         pos: "lg:mt-4",
// // //     },
// // //     {
// // //         n: "03",
// // //         title: "Secure Foundation",
// // //         desc: "Built using industry best practices and trusted technologies.",
// // //         bg: "bg-neutral-300",
// // //         pos: "lg:mt-0",
// // //     },
// // //     {
// // //         n: "04",
// // //         title: "Conversion Focused",
// // //         desc: "Designed to encourage inquiries, sales, and engagement.",
// // //         bg: "bg-slate-300",
// // //         pos: "lg:mt-6",
// // //     },
// // // ];

// // // const ease = [0.22, 1, 0.36, 1];

// // // /* ---------------- REUSABLE REVEAL ---------------- */

// // // function Reveal({
// // //     children,
// // //     delay = 0,
// // //     className = "",
// // //     y = 35,
// // // }) {
// // //     const ref = useRef(null);
// // //     const isInView = useInView(ref, {
// // //         once: false,
// // //         amount: 0.15,
// // //     });
// // //     const shouldReduceMotion = useReducedMotion();

// // //     return (
// // //         <motion.div
// // //             ref={ref}
// // //             className={className}
// // //             initial={false}
// // //             animate={
// // //                 isInView
// // //                     ? { opacity: 1, y: 0 }
// // //                     : {
// // //                         opacity: 0,
// // //                         y: shouldReduceMotion ? 0 : y,
// // //                     }
// // //             }
// // //             transition={
// // //                 shouldReduceMotion
// // //                     ? { duration: 0 }
// // //                     : {
// // //                         duration: 0.75,
// // //                         delay,
// // //                         ease,
// // //                     }
// // //             }
// // //         >
// // //             {children}
// // //         </motion.div>
// // //     );
// // // }

// // // /* ---------------- LETTER REVEAL ---------------- */

// // // function LetterReveal({
// // //     children,
// // //     className = "",
// // //     delay = 0,
// // // }) {
// // //     const ref = useRef(null);
// // //     const isInView = useInView(ref, {
// // //         once: false,
// // //         amount: 0.25,
// // //     });
// // //     const shouldReduceMotion = useReducedMotion();

// // //     const words = children.split(" ");

// // //     return (
// // //         <span
// // //             ref={ref}
// // //             className={`inline-block ${className}`}
// // //             aria-label={children}
// // //         >
// // //             <span className="sr-only">{children}</span>

// // //             <span
// // //                 aria-hidden="true"
// // //                 className="inline-flex flex-wrap"
// // //             >
// // //                 {words.map((word, wordIndex) => (
// // //                     <span
// // //                         key={`${word}-${wordIndex}`}
// // //                         className="inline-flex whitespace-nowrap mr-[0.25em]"
// // //                     >
// // //                         {word.split("").map((letter, letterIndex) => (
// // //                             <motion.span
// // //                                 key={`${letter}-${letterIndex}`}
// // //                                 className="inline-block"
// // //                                 initial={false}
// // //                                 animate={
// // //                                     isInView
// // //                                         ? {
// // //                                             opacity: 1,
// // //                                             y: 0,
// // //                                             rotateX: 0,
// // //                                         }
// // //                                         : {
// // //                                             opacity: 0,
// // //                                             y: shouldReduceMotion ? 0 : 22,
// // //                                             rotateX: shouldReduceMotion ? 0 : -45,
// // //                                         }
// // //                                 }
// // //                                 transition={
// // //                                     shouldReduceMotion
// // //                                         ? { duration: 0 }
// // //                                         : {
// // //                                             duration: 0.5,
// // //                                             delay:
// // //                                                 delay +
// // //                                                 (wordIndex * 5 + letterIndex) *
// // //                                                 0.025,
// // //                                             ease,
// // //                                         }
// // //                                 }
// // //                             >
// // //                                 {letter}
// // //                             </motion.span>
// // //                         ))}
// // //                     </span>
// // //                 ))}
// // //             </span>
// // //         </span>
// // //     );
// // // }

// // // /* ---------------- STATS ---------------- */

// // // function Stats() {
// // //     const shouldReduceMotion = useReducedMotion();

// // //     return (
// // //         <section className="bg-[#1c1c1c] light:bg-[#fafafa] transition-colors duration-300">
// // //             <div className="max-w-6xl mx-auto px-6 pb-24">
// // //                 <motion.div
// // //                     initial={false}
// // //                     whileHover={
// // //                         shouldReduceMotion
// // //                             ? {}
// // //                             : { y: -4 }
// // //                     }
// // //                     transition={{ duration: 0.4, ease }}
// // //                     className="rounded-3xl bg-gradient-to-r from-blue-900 via-red-900/80 to-blue-900 px-6 py-10 grid grid-cols-2 md:grid-cols-4 gap-8 items-center text-white"
// // //                 >
// // //                     {stats.map(([n, l], i) => (
// // //                         <Reveal
// // //                             key={l}
// // //                             delay={i * 0.15}
// // //                         >
// // //                             <motion.div
// // //                                 whileHover={
// // //                                     shouldReduceMotion
// // //                                         ? {}
// // //                                         : { scale: 1.05, y: -4 }
// // //                                 }
// // //                                 transition={{ duration: 0.3 }}
// // //                             >
// // //                                 <div className="text-5xl md:text-7xl font-semibold">
// // //                                     {n}
// // //                                 </div>

// // //                                 <div className="text-sm mt-1">
// // //                                     {l}
// // //                                 </div>
// // //                             </motion.div>
// // //                         </Reveal>
// // //                     ))}

// // //                     <Reveal delay={0.45}>
// // //                         <div className="col-span-2 md:col-span-1 text-xl font-bold text-left">
// // //                             Why Businesses Choose WordPress
// // //                         </div>
// // //                     </Reveal>
// // //                 </motion.div>
// // //             </div>
// // //         </section>
// // //     );
// // // }

// // // /* ---------------- BENEFITS ---------------- */

// // // function Benefits() {
// // //     const shouldReduceMotion = useReducedMotion();

// // //     return (
// // //         <section className="bg-[#1c1c1c] text-white light:bg-[#fafafa] light:text-[#1c1c1c] transition-colors duration-300">
// // //             <div className="max-w-6xl mx-auto px-6 pb-20 text-center">
// // //                 <h2 className="rw-heading text-white light:text-[#1c1c1c]">
// // //                     <LetterReveal>
// // //                         What A Professional WordPress Website Can Do For Your Business
// // //                     </LetterReveal>
// // //                 </h2>

// // //                 <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
// // //                     {benefits.map((b, i) => (
// // //                         <Reveal
// // //                             key={b.title}
// // //                             delay={i * 0.12}
// // //                         >
// // //                             <motion.div
// // //                                 whileHover={
// // //                                     shouldReduceMotion
// // //                                         ? {}
// // //                                         : { y: -10 }
// // //                                 }
// // //                                 transition={{ duration: 0.35, ease }}
// // //                                 className="flex flex-col items-center h-full"
// // //                             >
// // //                                 <motion.span
// // //                                     whileHover={
// // //                                         shouldReduceMotion
// // //                                             ? {}
// // //                                             : {
// // //                                                 scale: 1.15,
// // //                                                 rotate: 8,
// // //                                             }
// // //                                     }
// // //                                     whileTap={
// // //                                         shouldReduceMotion
// // //                                             ? {}
// // //                                             : { scale: 0.95 }
// // //                                     }
// // //                                     transition={{
// // //                                         duration: 0.35,
// // //                                         ease,
// // //                                     }}
// // //                                     className={`w-16 h-16 rounded-full flex items-center justify-center ${b.tint}`}
// // //                                 >
// // //                                     <b.Icon className="text-2xl" />
// // //                                 </motion.span>

// // //                                 <h3 className="rw-subheading text-white light:text-[#1c1c1c] mt-6">
// // //                                     {b.title}
// // //                                 </h3>

// // //                                 <p className="rw-text text-neutral-300 light:text-[#666666] mt-3 max-w-xs">
// // //                                     {b.desc}
// // //                                 </p>
// // //                             </motion.div>
// // //                         </Reveal>
// // //                     ))}
// // //                 </div>
// // //             </div>
// // //         </section>
// // //     );
// // // }

// // // /* ---------------- PERFORMANCE ---------------- */

// // // function Performance() {
// // //     const shouldReduceMotion = useReducedMotion();

// // //     return (
// // //         <section className="bg-[#1c1c1c] text-white light:bg-[#fafafa] light:text-[#1c1c1c] transition-colors duration-300">
// // //             <div className="max-w-7xl mx-auto px-6 pb-24 text-center">
// // //                 <h2 className="rw-heading text-white light:text-[#1c1c1c]">
// // //                     <LetterReveal>
// // //                         Built For Performance, Security &amp; Growth
// // //                     </LetterReveal>
// // //                 </h2>

// // //                 <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-6 text-left items-start">
// // //                     {performance.map((p, i) => (
// // //                         <Reveal
// // //                             key={p.n}
// // //                             delay={i * 0.12}
// // //                             y={45}
// // //                         >
// // //                             <motion.div
// // //                                 whileHover={
// // //                                     shouldReduceMotion
// // //                                         ? {}
// // //                                         : {
// // //                                             y: -10,
// // //                                             scale: 1.02,
// // //                                         }
// // //                                 }
// // //                                 transition={{
// // //                                     duration: 0.35,
// // //                                     ease,
// // //                                 }}
// // //                                 className={`${p.bg} ${p.pos} rounded-2xl p-8 min-h-[420px] text-neutral-900`}
// // //                             >
// // //                                 <motion.div
// // //                                     initial={false}
// // //                                     whileHover={
// // //                                         shouldReduceMotion
// // //                                             ? {}
// // //                                             : { x: 8 }
// // //                                     }
// // //                                     className="text-7xl font-light"
// // //                                 >
// // //                                     {p.n}
// // //                                 </motion.div>

// // //                                 <h3 className="rw-card-title mt-6">
// // //                                     {p.title}
// // //                                 </h3>

// // //                                 <p className="rw-text mt-4 text-neutral-700">
// // //                                     {p.desc}
// // //                                 </p>
// // //                             </motion.div>
// // //                         </Reveal>
// // //                     ))}
// // //                 </div>
// // //             </div>
// // //         </section>
// // //     );
// // // }

// // // /* ---------------- MAIN COMPONENT ---------------- */

// // // export default function WordpressGrowthSection() {
// // //     return (
// // //         <>
// // //             <Stats />
// // //             <Benefits />
// // //             <Performance />
// // //         </>
// // //     );
// // // }










// // import { Fragment, useRef, useState } from "react";
// // import {
// //     motion,
// //     useInView,
// //     useReducedMotion,
// // } from "motion/react";
// // import {
// //     FaMoneyBillAlt,
// //     FaRegUser,
// //     FaUserAstronaut,
// //     FaCube,
// // } from "react-icons/fa";

// // const stats = [
// //     ["+78%", "Websites powered by WordPress."],
// //     ["+160", "Businesses Empowered"],
// //     ["99%", "Client Satisfaction Rate"],
// // ];

// // const benefits = [
// //     {
// //         title: "Generate More Leads",
// //         desc: "Turn website visitors into inquiries and customers.",
// //         tint: "bg-indigo-900/60 text-indigo-400",
// //         Icon: FaMoneyBillAlt,
// //     },
// //     {
// //         title: "Build Credibility",
// //         desc: "Create a professional online presence that inspires confidence.",
// //         tint: "bg-red-900/50 text-red-400",
// //         Icon: FaRegUser,
// //     },
// //     {
// //         title: "Improve User Experience",
// //         desc: "Deliver seamless experiences across all devices.",
// //         tint: "bg-teal-900/60 text-teal-300",
// //         Icon: FaUserAstronaut,
// //     },
// //     {
// //         title: "Support Long-Term Growth",
// //         desc: "Scale your website as your business evolves.",
// //         tint: "bg-pink-900/50 text-pink-400",
// //         Icon: FaCube,
// //     },
// // ];

// // const performance = [
// //     {
// //         n: "01",
// //         title: "Fast Loading Speeds",
// //         desc: "Optimized for performance and user experience.",
// //     },
// //     {
// //         n: "02",
// //         title: "Mobile Responsive",
// //         desc: "Looks and performs beautifully across all devices.",
// //     },
// //     {
// //         n: "03",
// //         title: "Secure Foundation",
// //         desc: "Built using industry best practices and trusted technologies.",
// //     },
// //     {
// //         n: "04",
// //         title: "Conversion Focused",
// //         desc: "Designed to encourage inquiries, sales, and engagement.",
// //     },
// // ];

// // const ease = [0.22, 1, 0.36, 1];

// // /* ---------------- REUSABLE REVEAL ---------------- */

// // function Reveal({
// //     children,
// //     delay = 0,
// //     className = "",
// //     y = 35,
// // }) {
// //     const ref = useRef(null);
// //     const isInView = useInView(ref, {
// //         once: false,
// //         amount: 0.15,
// //     });
// //     const shouldReduceMotion = useReducedMotion();

// //     return (
// //         <motion.div
// //             ref={ref}
// //             className={className}
// //             initial={false}
// //             animate={
// //                 isInView
// //                     ? { opacity: 1, y: 0 }
// //                     : {
// //                         opacity: 0,
// //                         y: shouldReduceMotion ? 0 : y,
// //                     }
// //             }
// //             transition={
// //                 shouldReduceMotion
// //                     ? { duration: 0 }
// //                     : {
// //                         duration: 0.75,
// //                         delay,
// //                         ease,
// //                     }
// //             }
// //         >
// //             {children}
// //         </motion.div>
// //     );
// // }

// // /* ---------------- LETTER REVEAL ---------------- */

// // function LetterReveal({
// //     children,
// //     className = "",
// //     delay = 0,
// // }) {
// //     const ref = useRef(null);
// //     const isInView = useInView(ref, {
// //         once: false,
// //         amount: 0.25,
// //     });
// //     const shouldReduceMotion = useReducedMotion();

// //     const words = children.split(" ");

// //     return (
// //         <span
// //             ref={ref}
// //             className={`inline-block ${className}`}
// //             aria-label={children}
// //         >
// //             <span className="sr-only">{children}</span>

// //             <span
// //                 aria-hidden="true"
// //                 className="inline-flex flex-wrap"
// //             >
// //                 {words.map((word, wordIndex) => (
// //                     <span
// //                         key={`${word}-${wordIndex}`}
// //                         className="inline-flex whitespace-nowrap mr-[0.25em]"
// //                     >
// //                         {word.split("").map((letter, letterIndex) => (
// //                             <motion.span
// //                                 key={`${letter}-${letterIndex}`}
// //                                 className="inline-block"
// //                                 initial={false}
// //                                 animate={
// //                                     isInView
// //                                         ? {
// //                                             opacity: 1,
// //                                             y: 0,
// //                                             rotateX: 0,
// //                                         }
// //                                         : {
// //                                             opacity: 0,
// //                                             y: shouldReduceMotion ? 0 : 22,
// //                                             rotateX: shouldReduceMotion ? 0 : -45,
// //                                         }
// //                                 }
// //                                 transition={
// //                                     shouldReduceMotion
// //                                         ? { duration: 0 }
// //                                         : {
// //                                             duration: 0.5,
// //                                             delay:
// //                                                 delay +
// //                                                 (wordIndex * 5 + letterIndex) *
// //                                                 0.025,
// //                                             ease,
// //                                         }
// //                                 }
// //                             >
// //                                 {letter}
// //                             </motion.span>
// //                         ))}
// //                     </span>
// //                 ))}
// //             </span>
// //         </span>
// //     );
// // }

// // /* ---------------- CONNECTOR (bridge between timeline cards) ---------------- */

// // function Connector({ leftActive, rightActive, reducedMotion }) {
// //     const lit = leftActive || rightActive;

// //     return (
// //         <div
// //             aria-hidden="true"
// //             className="relative hidden w-6 shrink-0 self-stretch lg:block"
// //         >
// //             <svg
// //                 viewBox="0 0 24 44"
// //                 preserveAspectRatio="none"
// //                 className={`absolute left-0 top-[68px] h-[44px] w-full ${
// //                     reducedMotion ? "" : "transition-colors duration-700"
// //                 } ${lit ? "fill-white/90" : "fill-white/55"}`}
// //             >
// //                 <path d="M0 0 C0 8 6 12 12 12 C18 12 24 8 24 0 V44 C24 36 18 32 12 32 C6 32 0 36 0 44 Z" />
// //             </svg>
// //         </div>
// //     );
// // }

// // /* ---------------- STATS ---------------- */

// // function Stats() {
// //     const shouldReduceMotion = useReducedMotion();

// //     return (
// //         <section className="bg-[#1c1c1c] light:bg-[#fafafa] transition-colors duration-300">
// //             <div className="max-w-6xl mx-auto px-6 pb-24">
// //                 <motion.div
// //                     initial={false}
// //                     whileHover={
// //                         shouldReduceMotion
// //                             ? {}
// //                             : { y: -4 }
// //                     }
// //                     transition={{ duration: 0.4, ease }}
// //                     className="rounded-3xl bg-gradient-to-r from-blue-900 via-red-900/80 to-blue-900 px-6 py-10 grid grid-cols-2 md:grid-cols-4 gap-8 items-center text-white"
// //                 >
// //                     {stats.map(([n, l], i) => (
// //                         <Reveal
// //                             key={l}
// //                             delay={i * 0.15}
// //                         >
// //                             <motion.div
// //                                 whileHover={
// //                                     shouldReduceMotion
// //                                         ? {}
// //                                         : { scale: 1.05, y: -4 }
// //                                 }
// //                                 transition={{ duration: 0.3 }}
// //                             >
// //                                 <div className="text-5xl md:text-7xl font-semibold">
// //                                     {n}
// //                                 </div>

// //                                 <div className="text-sm mt-1">
// //                                     {l}
// //                                 </div>
// //                             </motion.div>
// //                         </Reveal>
// //                     ))}

// //                     <Reveal delay={0.45}>
// //                         <div className="col-span-2 md:col-span-1 text-xl font-bold text-left">
// //                             Why Businesses Choose WordPress
// //                         </div>
// //                     </Reveal>
// //                 </motion.div>
// //             </div>
// //         </section>
// //     );
// // }

// // /* ---------------- BENEFITS ---------------- */

// // function Benefits() {
// //     const shouldReduceMotion = useReducedMotion();

// //     return (
// //         <section className="bg-[#1c1c1c] text-white light:bg-[#fafafa] light:text-[#1c1c1c] transition-colors duration-300">
// //             <div className="max-w-6xl mx-auto px-6 pb-20 text-center">
// //                 <h2 className="rw-heading text-white light:text-[#1c1c1c]">
// //                     <LetterReveal>
// //                         What A Professional WordPress Website Can Do For Your Business
// //                     </LetterReveal>
// //                 </h2>

// //                 <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
// //                     {benefits.map((b, i) => (
// //                         <Reveal
// //                             key={b.title}
// //                             delay={i * 0.12}
// //                         >
// //                             <motion.div
// //                                 whileHover={
// //                                     shouldReduceMotion
// //                                         ? {}
// //                                         : { y: -10 }
// //                                 }
// //                                 transition={{ duration: 0.35, ease }}
// //                                 className="flex flex-col items-center h-full"
// //                             >
// //                                 <motion.span
// //                                     whileHover={
// //                                         shouldReduceMotion
// //                                             ? {}
// //                                             : {
// //                                                 scale: 1.15,
// //                                                 rotate: 8,
// //                                             }
// //                                     }
// //                                     whileTap={
// //                                         shouldReduceMotion
// //                                             ? {}
// //                                             : { scale: 0.95 }
// //                                     }
// //                                     transition={{
// //                                         duration: 0.35,
// //                                         ease,
// //                                     }}
// //                                     className={`w-16 h-16 rounded-full flex items-center justify-center ${b.tint}`}
// //                                 >
// //                                     <b.Icon className="text-2xl" />
// //                                 </motion.span>

// //                                 <h3 className="rw-subheading text-white light:text-[#1c1c1c] mt-6">
// //                                     {b.title}
// //                                 </h3>

// //                                 <p className="rw-text text-neutral-300 light:text-[#666666] mt-3 max-w-xs">
// //                                     {b.desc}
// //                                 </p>
// //                             </motion.div>
// //                         </Reveal>
// //                     ))}
// //                 </div>
// //             </div>
// //         </section>
// //     );
// // }

// // /* ---------------- PERFORMANCE (timeline style) ---------------- */

// // function Performance() {
// //     const shouldReduceMotion = useReducedMotion();
// //     const [active, setActive] = useState(0);
// //     const transition = { duration: 0.75, ease };

// //     return (
// //         <section className="au-section bg-[#1c1c1c] light:bg-[#fafafa] px-6 pb-24 pt-10 transition-colors duration-300 lg:px-[7%]">
// //             <div className="mx-auto max-w-[1620px] border-t border-[#4a4a4a] pt-6 light:border-[#dedede]">
// //                 <h2 className="mt-8 lg:mt-10 rw-heading text-white text-center light:text-[#1c1c1c]">
// //                     <LetterReveal delay={0.1}>
// //                         Built For Performance, Security &amp; Growth
// //                     </LetterReveal>
// //                 </h2>
// //             </div>

// //             <div className="au-timeline-wrap relative mx-auto mt-10 max-w-[1620px] overflow-hidden bg-[radial-gradient(ellipse_at_75%_45%,rgba(130,85,40,0.55),transparent_62%)] py-16 lg:px-[4%] lg:py-24">
// //                 <div className="au-timeline-gap relative z-10 flex flex-col gap-4 lg:h-[480px] lg:flex-row lg:gap-0">
// //                     {performance.map((p, i) => {
// //                         const isActive = active === i;

// //                         return (
// //                             <Fragment key={p.n}>
// //                                 <motion.article
// //                                     tabIndex={0}
// //                                     data-active={isActive}
// //                                     onMouseEnter={() => setActive(i)}
// //                                     onFocus={() => setActive(i)}
// //                                     onClick={() => setActive(i)}
// //                                     initial={{
// //                                         opacity: 0,
// //                                         y: shouldReduceMotion ? 0 : 60,
// //                                     }}
// //                                     whileInView={{ opacity: 1, y: 0 }}
// //                                     viewport={{ once: true, amount: 0.2 }}
// //                                     transition={{
// //                                         ...transition,
// //                                         delay: shouldReduceMotion ? 0 : i * 0.12,
// //                                     }}
// //                                     className={`au-step relative cursor-pointer overflow-hidden rounded-[28px] p-8 text-[#151515] shadow-lg shadow-black/10 backdrop-blur-sm outline-none transition-[flex-grow,background-color] duration-700 ease-out focus-visible:ring-2 focus-visible:ring-[#ef5d39] motion-reduce:transition-none lg:min-w-0 lg:basis-0 lg:p-8 xl:p-10 ${
// //                                         isActive
// //                                             ? "bg-white/90 lg:grow-[2.2] xl:grow-[3.4]"
// //                                             : "bg-white/55 hover:bg-white/65 lg:grow-[1]"
// //                                     }`}
// //                                 >
// //                                     {/* Number is a label, the title is the heading */}
// //                                     <p className="au-step-year relative mb-5 text-[2.6rem] font-bold leading-none">
// //                                         {p.n}
// //                                     </p>

// //                                     <h3 className="au-step-title rw-card-title relative mb-4 break-words">
// //                                         {p.title}
// //                                     </h3>

// //                                     {/* Desktop: only the active card shows text. Mobile: all open */}
// //                                     <p
// //                                         className={`rw-text au-step-text relative text-[#4a4a4a] transition-opacity duration-500 lg:min-w-[300px] ${
// //                                             isActive
// //                                                 ? "lg:opacity-100 lg:delay-300"
// //                                                 : "lg:pointer-events-none lg:opacity-0"
// //                                         }`}
// //                                     >
// //                                         {p.desc}
// //                                     </p>
// //                                 </motion.article>

// //                                 {i < performance.length - 1 && (
// //                                     <Connector
// //                                         leftActive={isActive}
// //                                         rightActive={active === i + 1}
// //                                         reducedMotion={shouldReduceMotion}
// //                                     />
// //                                 )}
// //                             </Fragment>
// //                         );
// //                     })}
// //                 </div>
// //             </div>
// //         </section>
// //     );
// // }

// // /* ---------------- MAIN COMPONENT ---------------- */

// // export default function WordpressGrowthSection() {
// //     return (
// //         <>
// //             <Stats />
// //             <Benefits />
// //             <Performance />
// //         </>
// //     );
// // }



// import { Fragment, useRef, useState } from "react";
// import {
//     motion,
//     useInView,
//     useReducedMotion,
// } from "motion/react";
// import {
//     FaMoneyBillAlt,
//     FaRegUser,
//     FaUserAstronaut,
//     FaCube,
// } from "react-icons/fa";

// const stats = [
//     ["+78%", "Websites powered by WordPress."],
//     ["+160", "Businesses Empowered"],
//     ["99%", "Client Satisfaction Rate"],
// ];

// const benefits = [
//     {
//         title: "Generate More Leads",
//         desc: "Turn website visitors into inquiries and customers.",
//         tint: "bg-indigo-900/60 text-indigo-400",
//         Icon: FaMoneyBillAlt,
//     },
//     {
//         title: "Build Credibility",
//         desc: "Create a professional online presence that inspires confidence.",
//         tint: "bg-red-900/50 text-red-400",
//         Icon: FaRegUser,
//     },
//     {
//         title: "Improve User Experience",
//         desc: "Deliver seamless experiences across all devices.",
//         tint: "bg-teal-900/60 text-teal-300",
//         Icon: FaUserAstronaut,
//     },
//     {
//         title: "Support Long-Term Growth",
//         desc: "Scale your website as your business evolves.",
//         tint: "bg-pink-900/50 text-pink-400",
//         Icon: FaCube,
//     },
// ];

// const performance = [
//     {
//         n: "01",
//         title: "Fast Loading Speeds",
//         desc: "Optimized for performance and user experience.",
//     },
//     {
//         n: "02",
//         title: "Mobile Responsive",
//         desc: "Looks and performs beautifully across all devices.",
//     },
//     {
//         n: "03",
//         title: "Secure Foundation",
//         desc: "Built using industry best practices and trusted technologies.",
//     },
//     {
//         n: "04",
//         title: "Conversion Focused",
//         desc: "Designed to encourage inquiries, sales, and engagement.",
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
//                         opacity: 0,
//                         y: shouldReduceMotion ? 0 : y,
//                     }
//             }
//             transition={
//                 shouldReduceMotion
//                     ? { duration: 0 }
//                     : {
//                         duration: 0.75,
//                         delay,
//                         ease,
//                     }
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
//                                             opacity: 1,
//                                             y: 0,
//                                             rotateX: 0,
//                                         }
//                                         : {
//                                             opacity: 0,
//                                             y: shouldReduceMotion ? 0 : 22,
//                                             rotateX: shouldReduceMotion ? 0 : -45,
//                                         }
//                                 }
//                                 transition={
//                                     shouldReduceMotion
//                                         ? { duration: 0 }
//                                         : {
//                                             duration: 0.5,
//                                             delay:
//                                                 delay +
//                                                 (wordIndex * 5 + letterIndex) *
//                                                 0.025,
//                                             ease,
//                                         }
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

// /* ---------------- CONNECTOR (bridge between timeline cards) ---------------- */

// function Connector({ leftActive, rightActive, reducedMotion }) {
//     const lit = leftActive || rightActive;

//     return (
//         <div
//             aria-hidden="true"
//             className="relative hidden w-6 shrink-0 self-stretch lg:block"
//         >
//             <svg
//                 viewBox="0 0 24 44"
//                 preserveAspectRatio="none"
//                 className={`absolute left-0 top-[68px] h-[44px] w-full ${
//                     reducedMotion ? "" : "transition-colors duration-700"
//                 } ${lit ? "fill-white/90" : "fill-white/55"}`}
//             >
//                 <path d="M0 0 C0 8 6 12 12 12 C18 12 24 8 24 0 V44 C24 36 18 32 12 32 C6 32 0 36 0 44 Z" />
//             </svg>
//         </div>
//     );
// }

// /* ---------------- STATS ---------------- */

// function Stats() {
//     const shouldReduceMotion = useReducedMotion();

//     return (
//         <section className="bg-[#1c1c1c] light:bg-[#fafafa] transition-colors duration-300">
//             <div className="max-w-6xl mx-auto px-6 pb-24">
//                 <motion.div
//                     initial={false}
//                     whileHover={
//                         shouldReduceMotion
//                             ? {}
//                             : { y: -4 }
//                     }
//                     transition={{ duration: 0.4, ease }}
//                     className="grid grid-cols-1 items-center gap-y-8 rounded-2xl bg-gradient-to-r from-blue-900 via-red-900/80 to-blue-900 px-4 py-8 text-center text-white sm:gap-y-10 sm:rounded-3xl sm:px-6 sm:py-10 md:grid-cols-4 md:gap-8 md:text-left"
//                 >
//                     {/* Heading: first on mobile, last column on desktop */}
//                     <Reveal delay={0.45} className="order-first md:order-last">
//                         <div className="text-lg font-bold sm:text-xl">
//                             Why Businesses Choose WordPress
//                         </div>
//                     </Reveal>

//                     {stats.map(([n, l], i) => (
//                         <Reveal
//                             key={l}
//                             delay={i * 0.15}
//                         >
//                             <motion.div
//                                 whileHover={
//                                     shouldReduceMotion
//                                         ? {}
//                                         : { scale: 1.05, y: -4 }
//                                 }
//                                 transition={{ duration: 0.3 }}
//                             >
//                                 <div className="text-5xl font-semibold sm:text-6xl md:text-5xl lg:text-7xl">
//                                     {n}
//                                 </div>

//                                 <div className="mt-1 text-sm sm:text-base md:text-sm">
//                                     {l}
//                                 </div>
//                             </motion.div>
//                         </Reveal>
//                     ))}
//                 </motion.div>
//             </div>
//         </section>
//     );
// }

// /* ---------------- BENEFITS ---------------- */

// function Benefits() {
//     const shouldReduceMotion = useReducedMotion();

//     return (
//         <section className="bg-[#1c1c1c] text-white light:bg-[#fafafa] light:text-[#1c1c1c] transition-colors duration-300">
//             <div className="max-w-6xl mx-auto px-6 pb-20 text-center">
//                 <h2 className="rw-heading text-white light:text-[#1c1c1c]">
//                     <LetterReveal>
//                         What A Professional WordPress Website Can Do For Your Business
//                     </LetterReveal>
//                 </h2>

//                 <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
//                     {benefits.map((b, i) => (
//                         <Reveal
//                             key={b.title}
//                             delay={i * 0.12}
//                         >
//                             <motion.div
//                                 whileHover={
//                                     shouldReduceMotion
//                                         ? {}
//                                         : { y: -10 }
//                                 }
//                                 transition={{ duration: 0.35, ease }}
//                                 className="flex flex-col items-center h-full"
//                             >
//                                 <motion.span
//                                     whileHover={
//                                         shouldReduceMotion
//                                             ? {}
//                                             : {
//                                                 scale: 1.15,
//                                                 rotate: 8,
//                                             }
//                                     }
//                                     whileTap={
//                                         shouldReduceMotion
//                                             ? {}
//                                             : { scale: 0.95 }
//                                     }
//                                     transition={{
//                                         duration: 0.35,
//                                         ease,
//                                     }}
//                                     className={`w-16 h-16 rounded-full flex items-center justify-center ${b.tint}`}
//                                 >
//                                     <b.Icon className="text-2xl" />
//                                 </motion.span>

//                                 <h3 className="rw-subheading text-white light:text-[#1c1c1c] mt-6">
//                                     {b.title}
//                                 </h3>

//                                 <p className="rw-text text-neutral-300 light:text-[#666666] mt-3 max-w-xs">
//                                     {b.desc}
//                                 </p>
//                             </motion.div>
//                         </Reveal>
//                     ))}
//                 </div>
//             </div>
//         </section>
//     );
// }

// /* ---------------- PERFORMANCE (timeline style) ---------------- */

// function Performance() {
//     const shouldReduceMotion = useReducedMotion();
//     const [active, setActive] = useState(0);
//     const transition = { duration: 0.75, ease };

//     return (
//         <section className="au-section bg-[#1c1c1c] light:bg-[#fafafa] px-6 pb-24 pt-10 transition-colors duration-300 lg:px-[7%]">
//             <div className="mx-auto max-w-[1620px] border-t border-[#4a4a4a] pt-6 light:border-[#dedede]">
//                 <h2 className="mt-8 lg:mt-10 rw-heading text-white text-center light:text-[#1c1c1c]">
//                     <LetterReveal delay={0.1}>
//                         Built For Performance, Security &amp; Growth
//                     </LetterReveal>
//                 </h2>
//             </div>

//             <div className="au-timeline-wrap relative mx-auto mt-10 max-w-[1620px] overflow-hidden bg-[radial-gradient(ellipse_at_75%_45%,rgba(130,85,40,0.55),transparent_62%)] py-16 lg:px-[4%] lg:py-24">
//                 <div className="au-timeline-gap relative z-10 flex flex-col gap-4 lg:h-[480px] lg:flex-row lg:gap-0">
//                     {performance.map((p, i) => {
//                         const isActive = active === i;

//                         return (
//                             <Fragment key={p.n}>
//                                 <motion.article
//                                     tabIndex={0}
//                                     data-active={isActive}
//                                     onMouseEnter={() => setActive(i)}
//                                     onFocus={() => setActive(i)}
//                                     onClick={() => setActive(i)}
//                                     initial={{
//                                         opacity: 0,
//                                         y: shouldReduceMotion ? 0 : 60,
//                                     }}
//                                     whileInView={{ opacity: 1, y: 0 }}
//                                     viewport={{ once: true, amount: 0.2 }}
//                                     transition={{
//                                         ...transition,
//                                         delay: shouldReduceMotion ? 0 : i * 0.12,
//                                     }}
//                                     className={`au-step relative cursor-pointer overflow-hidden rounded-[28px] p-8 text-[#151515] shadow-lg shadow-black/10 backdrop-blur-sm outline-none transition-[flex-grow,background-color] duration-700 ease-out focus-visible:ring-2 focus-visible:ring-[#ef5d39] motion-reduce:transition-none lg:min-w-0 lg:basis-0 lg:p-8 xl:p-10 ${
//                                         isActive
//                                             ? "bg-white/90 lg:grow-[2.2] xl:grow-[3.4]"
//                                             : "bg-white/55 hover:bg-white/65 lg:grow-[1]"
//                                     }`}
//                                 >
//                                     {/* Number is a label, the title is the heading */}
//                                     <p className="au-step-year relative mb-5 text-[2.6rem] font-bold leading-none">
//                                         {p.n}
//                                     </p>

//                                     <h3 className="au-step-title rw-card-title relative mb-4 break-words">
//                                         {p.title}
//                                     </h3>

//                                     {/* Desktop: only the active card shows text. Mobile: all open */}
//                                     <p
//                                         className={`rw-text au-step-text relative text-[#4a4a4a] transition-opacity duration-500 lg:min-w-[300px] ${
//                                             isActive
//                                                 ? "lg:opacity-100 lg:delay-300"
//                                                 : "lg:pointer-events-none lg:opacity-0"
//                                         }`}
//                                     >
//                                         {p.desc}
//                                     </p>
//                                 </motion.article>

//                                 {i < performance.length - 1 && (
//                                     <Connector
//                                         leftActive={isActive}
//                                         rightActive={active === i + 1}
//                                         reducedMotion={shouldReduceMotion}
//                                     />
//                                 )}
//                             </Fragment>
//                         );
//                     })}
//                 </div>
//             </div>
//         </section>
//     );
// }

// /* ---------------- MAIN COMPONENT ---------------- */

// export default function WordpressGrowthSection() {
//     return (
//         <>
//             <Stats />
//             <Benefits />
//             <Performance />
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

function useInView(threshold = 0.25) {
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

function Counter({ to, run, duration = 1600 }) {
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
  return <>{Math.round(v)}</>;
}

function Gauge({ value, label, run, delay = 0 }) {
  const r = 34;
  const c = 2 * Math.PI * r;
  return (
    <div className="text-center">
      <div className="relative mx-auto h-24 w-24">
        <svg viewBox="0 0 84 84" className="-rotate-90">
          <circle cx="42" cy="42" r={r} fill="none" stroke="rgba(34,197,94,.15)" strokeWidth="7" />
          <circle
            cx="42" cy="42" r={r} fill="none" stroke="#22c55e" strokeWidth="7" strokeLinecap="round"
            strokeDasharray={c} strokeDashoffset={run ? c * (1 - value / 100) : c}
            style={{ transition: `stroke-dashoffset 1.6s ease-out ${delay}ms` }}
          />
        </svg>
        <span className="absolute inset-0 flex items-center justify-center text-2xl font-extrabold text-green-400"><Counter to={value} run={run} /></span>
      </div>
      <p className="mt-3 text-xs text-[color:var(--wp-mute)]">{label}</p>
    </div>
  );
}

const checks = [
  ["Loads in about 1 second", "Optimised images, caching and clean code keep every page fast."],
  ["Built to rank on Google", "SEO-friendly structure, schema and Core Web Vitals done right."],
  ["Secure from day one", "Hardened setup, firewall and regular updates protect your site."],
  ["Easy for you to manage", "Update text, images and products yourself, no developer needed."],
];

const tools = [
  ["E", "Elementor", "from-pink-500 to-fuchsia-600"],
  ["Wc", "WooCommerce", "from-violet-500 to-purple-600"],
  ["Y", "Yoast SEO", "from-green-500 to-emerald-600"],
  ["Ac", "ACF Pro", "from-sky-500 to-blue-600"],
  ["Wp", "WPML", "from-amber-400 to-orange-500"],
  ["⚡", "WP Rocket", "from-orange-500 to-red-500"],
];

export default function WordpressGrowthSection() {
  const [ref, show] = useInView(0.25);
  const [ref2, show2] = useInView(0.3);

  return (
    <>
      <section ref={ref} className="bg-[color:var(--wp-bg2)] px-6 py-24 text-[color:var(--wp-text)]">
        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">
          {/* LEFT */}
          <div>
            <Eyebrow>Why it matters</Eyebrow>
            <h2 className="text-3xl font-extrabold leading-tight text-[color:var(--wp-text)] md:text-5xl">
              Fast. Secure. <span className={O}>Built To Rank.</span>
            </h2>
            <p className="mt-5 max-w-lg text-[color:var(--wp-soft)]">
              A beautiful website only works if it's fast, safe and easy to find. That's why every WordPress site we build is tested against the same performance standards Google uses.
            </p>
            <div className="mt-8 space-y-4">
              {checks.map(([t, d], i) => (
                <div
                  key={t}
                  className={`flex gap-4 transition-all duration-700 ${show ? "translate-x-0 opacity-100" : "-translate-x-8 opacity-0"}`}
                  style={{ transitionDelay: show ? `${200 + i * 130}ms` : "0ms" }}
                >
                  <span className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white ${grad}`}>✓</span>
                  <div>
                    <p className="font-bold text-[color:var(--wp-text)]">{t}</p>
                    <p className="text-sm text-[color:var(--wp-soft)]">{d}</p>
                  </div>
                </div>
              ))}
            </div>
            <a href="/contact" className={`mt-9 inline-flex rounded-full px-7 py-3.5 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-[#ff6b3d]/40 ${grad}`}>
              Get a Free Speed Audit →
            </a>
          </div>

          {/* RIGHT: performance report */}
          <div className="rounded-3xl border border-[color:var(--wp-line)] bg-gradient-to-br from-[color:var(--wp-card)] to-[color:var(--wp-bg2)] p-7 text-[color:var(--wp-text)] shadow-[0_30px_70px_-30px_rgba(0,0,0,.8)]">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <p className="text-xs text-[color:var(--wp-mute)]">Site performance report</p>
                  <p className="font-bold text-[color:var(--wp-text)]">yourbrand.com</p>
              </div>
              <span className="rounded-full bg-green-500/15 px-3 py-1 text-[11px] font-semibold text-green-400">● Excellent</span>
            </div>

            <div className="grid grid-cols-2 gap-6 sm:grid-cols-4">
              <Gauge value={98} label="Performance" run={show} delay={0} />
              <Gauge value={95} label="Accessibility" run={show} delay={150} />
              <Gauge value={100} label="Best Practices" run={show} delay={300} />
              <Gauge value={100} label="SEO" run={show} delay={450} />
            </div>

            <div className="mt-8 space-y-4 rounded-2xl bg-[color:var(--wp-bg)] p-5">
              <p className="text-xs font-semibold uppercase tracking-widest text-[color:var(--wp-mute)]">Page load time</p>
              <div>
                <div className="mb-1.5 flex justify-between text-xs"><span className="text-[color:var(--wp-mute)]">Typical slow site</span><span className="font-bold text-red-400">6.4 s</span></div>
                <div className="h-2.5 overflow-hidden rounded-full bg-[color:var(--wp-chip)]"><div className="h-full rounded-full bg-red-400 transition-all duration-[1500ms] ease-out" style={{ width: show ? "92%" : "0%", transitionDelay: "500ms" }} /></div>
              </div>
              <div>
                <div className="mb-1.5 flex justify-between text-xs"><span className="text-[color:var(--wp-mute)]">Built by Rodez</span><span className="font-bold text-green-400">1.2 s</span></div>
                <div className="h-2.5 overflow-hidden rounded-full bg-[color:var(--wp-chip)]"><div className="h-full rounded-full bg-green-500 transition-all duration-[1500ms] ease-out" style={{ width: show ? "18%" : "0%", transitionDelay: "700ms" }} /></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TOOLS */}
      <section ref={ref2} className="mx-auto max-w-7xl px-6 py-20">
        <div className="mb-10 text-center">
          <Eyebrow center>Tools we use</Eyebrow>
          <h2 className="text-2xl font-extrabold md:text-4xl">The Best Of The <span className={O}>WordPress Ecosystem</span></h2>
        </div>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {tools.map(([a, n, g], i) => (
            <div
              key={n}
              className={`group flex flex-col items-center rounded-2xl border border-[color:var(--wp-line)] bg-[color:var(--wp-card)] p-6 text-[color:var(--wp-text)] transition-all duration-500 hover:-translate-y-1.5 hover:border-[#ff6b3d] hover:shadow-[0_15px_30px_-12px_rgba(255,107,61,0.45)] ${show2 ? "translate-y-0 scale-100 opacity-100" : "translate-y-6 scale-90 opacity-0"}`}
              style={{ transitionDelay: show2 ? `${i * 90}ms` : "0ms" }}
            >
              <span className={`mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br text-sm font-extrabold text-white shadow-lg transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6 ${g}`}>{a}</span>
              <span className="text-sm font-semibold text-[color:var(--wp-text)]">{n}</span>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
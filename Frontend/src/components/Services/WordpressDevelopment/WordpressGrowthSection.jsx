// // import { useRef } from "react";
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
// //         bg: "bg-neutral-500",
// //         pos: "lg:mt-8",
// //     },
// //     {
// //         n: "02",
// //         title: "Mobile Responsive",
// //         desc: "Looks and performs beautifully across all devices.",
// //         bg: "bg-neutral-400",
// //         pos: "lg:mt-4",
// //     },
// //     {
// //         n: "03",
// //         title: "Secure Foundation",
// //         desc: "Built using industry best practices and trusted technologies.",
// //         bg: "bg-neutral-300",
// //         pos: "lg:mt-0",
// //     },
// //     {
// //         n: "04",
// //         title: "Conversion Focused",
// //         desc: "Designed to encourage inquiries, sales, and engagement.",
// //         bg: "bg-slate-300",
// //         pos: "lg:mt-6",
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

// // /* ---------------- PERFORMANCE ---------------- */

// // function Performance() {
// //     const shouldReduceMotion = useReducedMotion();

// //     return (
// //         <section className="bg-[#1c1c1c] text-white light:bg-[#fafafa] light:text-[#1c1c1c] transition-colors duration-300">
// //             <div className="max-w-7xl mx-auto px-6 pb-24 text-center">
// //                 <h2 className="rw-heading text-white light:text-[#1c1c1c]">
// //                     <LetterReveal>
// //                         Built For Performance, Security &amp; Growth
// //                     </LetterReveal>
// //                 </h2>

// //                 <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-6 text-left items-start">
// //                     {performance.map((p, i) => (
// //                         <Reveal
// //                             key={p.n}
// //                             delay={i * 0.12}
// //                             y={45}
// //                         >
// //                             <motion.div
// //                                 whileHover={
// //                                     shouldReduceMotion
// //                                         ? {}
// //                                         : {
// //                                             y: -10,
// //                                             scale: 1.02,
// //                                         }
// //                                 }
// //                                 transition={{
// //                                     duration: 0.35,
// //                                     ease,
// //                                 }}
// //                                 className={`${p.bg} ${p.pos} rounded-2xl p-8 min-h-[420px] text-neutral-900`}
// //                             >
// //                                 <motion.div
// //                                     initial={false}
// //                                     whileHover={
// //                                         shouldReduceMotion
// //                                             ? {}
// //                                             : { x: 8 }
// //                                     }
// //                                     className="text-7xl font-light"
// //                                 >
// //                                     {p.n}
// //                                 </motion.div>

// //                                 <h3 className="rw-card-title mt-6">
// //                                     {p.title}
// //                                 </h3>

// //                                 <p className="rw-text mt-4 text-neutral-700">
// //                                     {p.desc}
// //                                 </p>
// //                             </motion.div>
// //                         </Reveal>
// //                     ))}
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
//                     className="rounded-3xl bg-gradient-to-r from-blue-900 via-red-900/80 to-blue-900 px-6 py-10 grid grid-cols-2 md:grid-cols-4 gap-8 items-center text-white"
//                 >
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
//                                 <div className="text-5xl md:text-7xl font-semibold">
//                                     {n}
//                                 </div>

//                                 <div className="text-sm mt-1">
//                                     {l}
//                                 </div>
//                             </motion.div>
//                         </Reveal>
//                     ))}

//                     <Reveal delay={0.45}>
//                         <div className="col-span-2 md:col-span-1 text-xl font-bold text-left">
//                             Why Businesses Choose WordPress
//                         </div>
//                     </Reveal>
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



import { Fragment, useRef, useState } from "react";
import {
    motion,
    useInView,
    useReducedMotion,
} from "motion/react";
import {
    FaMoneyBillAlt,
    FaRegUser,
    FaUserAstronaut,
    FaCube,
} from "react-icons/fa";

const stats = [
    ["+78%", "Websites powered by WordPress."],
    ["+160", "Businesses Empowered"],
    ["99%", "Client Satisfaction Rate"],
];

const benefits = [
    {
        title: "Generate More Leads",
        desc: "Turn website visitors into inquiries and customers.",
        tint: "bg-indigo-900/60 text-indigo-400",
        Icon: FaMoneyBillAlt,
    },
    {
        title: "Build Credibility",
        desc: "Create a professional online presence that inspires confidence.",
        tint: "bg-red-900/50 text-red-400",
        Icon: FaRegUser,
    },
    {
        title: "Improve User Experience",
        desc: "Deliver seamless experiences across all devices.",
        tint: "bg-teal-900/60 text-teal-300",
        Icon: FaUserAstronaut,
    },
    {
        title: "Support Long-Term Growth",
        desc: "Scale your website as your business evolves.",
        tint: "bg-pink-900/50 text-pink-400",
        Icon: FaCube,
    },
];

const performance = [
    {
        n: "01",
        title: "Fast Loading Speeds",
        desc: "Optimized for performance and user experience.",
    },
    {
        n: "02",
        title: "Mobile Responsive",
        desc: "Looks and performs beautifully across all devices.",
    },
    {
        n: "03",
        title: "Secure Foundation",
        desc: "Built using industry best practices and trusted technologies.",
    },
    {
        n: "04",
        title: "Conversion Focused",
        desc: "Designed to encourage inquiries, sales, and engagement.",
    },
];

const ease = [0.22, 1, 0.36, 1];

/* ---------------- REUSABLE REVEAL ---------------- */

function Reveal({
    children,
    delay = 0,
    className = "",
    y = 35,
}) {
    const ref = useRef(null);
    const isInView = useInView(ref, {
        once: false,
        amount: 0.15,
    });
    const shouldReduceMotion = useReducedMotion();

    return (
        <motion.div
            ref={ref}
            className={className}
            initial={false}
            animate={
                isInView
                    ? { opacity: 1, y: 0 }
                    : {
                        opacity: 0,
                        y: shouldReduceMotion ? 0 : y,
                    }
            }
            transition={
                shouldReduceMotion
                    ? { duration: 0 }
                    : {
                        duration: 0.75,
                        delay,
                        ease,
                    }
            }
        >
            {children}
        </motion.div>
    );
}

/* ---------------- LETTER REVEAL ---------------- */

function LetterReveal({
    children,
    className = "",
    delay = 0,
}) {
    const ref = useRef(null);
    const isInView = useInView(ref, {
        once: false,
        amount: 0.25,
    });
    const shouldReduceMotion = useReducedMotion();

    const words = children.split(" ");

    return (
        <span
            ref={ref}
            className={`inline-block ${className}`}
            aria-label={children}
        >
            <span className="sr-only">{children}</span>

            <span
                aria-hidden="true"
                className="inline-flex flex-wrap"
            >
                {words.map((word, wordIndex) => (
                    <span
                        key={`${word}-${wordIndex}`}
                        className="inline-flex whitespace-nowrap mr-[0.25em]"
                    >
                        {word.split("").map((letter, letterIndex) => (
                            <motion.span
                                key={`${letter}-${letterIndex}`}
                                className="inline-block"
                                initial={false}
                                animate={
                                    isInView
                                        ? {
                                            opacity: 1,
                                            y: 0,
                                            rotateX: 0,
                                        }
                                        : {
                                            opacity: 0,
                                            y: shouldReduceMotion ? 0 : 22,
                                            rotateX: shouldReduceMotion ? 0 : -45,
                                        }
                                }
                                transition={
                                    shouldReduceMotion
                                        ? { duration: 0 }
                                        : {
                                            duration: 0.5,
                                            delay:
                                                delay +
                                                (wordIndex * 5 + letterIndex) *
                                                0.025,
                                            ease,
                                        }
                                }
                            >
                                {letter}
                            </motion.span>
                        ))}
                    </span>
                ))}
            </span>
        </span>
    );
}

/* ---------------- CONNECTOR (bridge between timeline cards) ---------------- */

function Connector({ leftActive, rightActive, reducedMotion }) {
    const lit = leftActive || rightActive;

    return (
        <div
            aria-hidden="true"
            className="relative hidden w-6 shrink-0 self-stretch lg:block"
        >
            <svg
                viewBox="0 0 24 44"
                preserveAspectRatio="none"
                className={`absolute left-0 top-[68px] h-[44px] w-full ${
                    reducedMotion ? "" : "transition-colors duration-700"
                } ${lit ? "fill-white/90" : "fill-white/55"}`}
            >
                <path d="M0 0 C0 8 6 12 12 12 C18 12 24 8 24 0 V44 C24 36 18 32 12 32 C6 32 0 36 0 44 Z" />
            </svg>
        </div>
    );
}

/* ---------------- STATS ---------------- */

function Stats() {
    const shouldReduceMotion = useReducedMotion();

    return (
        <section className="bg-[#1c1c1c] light:bg-[#fafafa] transition-colors duration-300">
            <div className="max-w-6xl mx-auto px-6 pb-24">
                <motion.div
                    initial={false}
                    whileHover={
                        shouldReduceMotion
                            ? {}
                            : { y: -4 }
                    }
                    transition={{ duration: 0.4, ease }}
                    className="grid grid-cols-1 items-center gap-y-8 rounded-2xl bg-gradient-to-r from-blue-900 via-red-900/80 to-blue-900 px-4 py-8 text-center text-white sm:gap-y-10 sm:rounded-3xl sm:px-6 sm:py-10 md:grid-cols-4 md:gap-8 md:text-left"
                >
                    {/* Heading: first on mobile, last column on desktop */}
                    <Reveal delay={0.45} className="order-first md:order-last">
                        <div className="text-lg font-bold sm:text-xl">
                            Why Businesses Choose WordPress
                        </div>
                    </Reveal>

                    {stats.map(([n, l], i) => (
                        <Reveal
                            key={l}
                            delay={i * 0.15}
                        >
                            <motion.div
                                whileHover={
                                    shouldReduceMotion
                                        ? {}
                                        : { scale: 1.05, y: -4 }
                                }
                                transition={{ duration: 0.3 }}
                            >
                                <div className="text-5xl font-semibold sm:text-6xl md:text-5xl lg:text-7xl">
                                    {n}
                                </div>

                                <div className="mt-1 text-sm sm:text-base md:text-sm">
                                    {l}
                                </div>
                            </motion.div>
                        </Reveal>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}

/* ---------------- BENEFITS ---------------- */

function Benefits() {
    const shouldReduceMotion = useReducedMotion();

    return (
        <section className="bg-[#1c1c1c] text-white light:bg-[#fafafa] light:text-[#1c1c1c] transition-colors duration-300">
            <div className="max-w-6xl mx-auto px-6 pb-20 text-center">
                <h2 className="rw-heading text-white light:text-[#1c1c1c]">
                    <LetterReveal>
                        What A Professional WordPress Website Can Do For Your Business
                    </LetterReveal>
                </h2>

                <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
                    {benefits.map((b, i) => (
                        <Reveal
                            key={b.title}
                            delay={i * 0.12}
                        >
                            <motion.div
                                whileHover={
                                    shouldReduceMotion
                                        ? {}
                                        : { y: -10 }
                                }
                                transition={{ duration: 0.35, ease }}
                                className="flex flex-col items-center h-full"
                            >
                                <motion.span
                                    whileHover={
                                        shouldReduceMotion
                                            ? {}
                                            : {
                                                scale: 1.15,
                                                rotate: 8,
                                            }
                                    }
                                    whileTap={
                                        shouldReduceMotion
                                            ? {}
                                            : { scale: 0.95 }
                                    }
                                    transition={{
                                        duration: 0.35,
                                        ease,
                                    }}
                                    className={`w-16 h-16 rounded-full flex items-center justify-center ${b.tint}`}
                                >
                                    <b.Icon className="text-2xl" />
                                </motion.span>

                                <h3 className="rw-subheading text-white light:text-[#1c1c1c] mt-6">
                                    {b.title}
                                </h3>

                                <p className="rw-text text-neutral-300 light:text-[#666666] mt-3 max-w-xs">
                                    {b.desc}
                                </p>
                            </motion.div>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    );
}

/* ---------------- PERFORMANCE (timeline style) ---------------- */

function Performance() {
    const shouldReduceMotion = useReducedMotion();
    const [active, setActive] = useState(0);
    const transition = { duration: 0.75, ease };

    return (
        <section className="au-section bg-[#1c1c1c] light:bg-[#fafafa] px-6 pb-24 pt-10 transition-colors duration-300 lg:px-[7%]">
            <div className="mx-auto max-w-[1620px] border-t border-[#4a4a4a] pt-6 light:border-[#dedede]">
                <h2 className="mt-8 lg:mt-10 rw-heading text-white text-center light:text-[#1c1c1c]">
                    <LetterReveal delay={0.1}>
                        Built For Performance, Security &amp; Growth
                    </LetterReveal>
                </h2>
            </div>

            <div className="au-timeline-wrap relative mx-auto mt-10 max-w-[1620px] overflow-hidden bg-[radial-gradient(ellipse_at_75%_45%,rgba(130,85,40,0.55),transparent_62%)] py-16 lg:px-[4%] lg:py-24">
                <div className="au-timeline-gap relative z-10 flex flex-col gap-4 lg:h-[480px] lg:flex-row lg:gap-0">
                    {performance.map((p, i) => {
                        const isActive = active === i;

                        return (
                            <Fragment key={p.n}>
                                <motion.article
                                    tabIndex={0}
                                    data-active={isActive}
                                    onMouseEnter={() => setActive(i)}
                                    onFocus={() => setActive(i)}
                                    onClick={() => setActive(i)}
                                    initial={{
                                        opacity: 0,
                                        y: shouldReduceMotion ? 0 : 60,
                                    }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true, amount: 0.2 }}
                                    transition={{
                                        ...transition,
                                        delay: shouldReduceMotion ? 0 : i * 0.12,
                                    }}
                                    className={`au-step relative cursor-pointer overflow-hidden rounded-[28px] p-8 text-[#151515] shadow-lg shadow-black/10 backdrop-blur-sm outline-none transition-[flex-grow,background-color] duration-700 ease-out focus-visible:ring-2 focus-visible:ring-[#ef5d39] motion-reduce:transition-none lg:min-w-0 lg:basis-0 lg:p-8 xl:p-10 ${
                                        isActive
                                            ? "bg-white/90 lg:grow-[2.2] xl:grow-[3.4]"
                                            : "bg-white/55 hover:bg-white/65 lg:grow-[1]"
                                    }`}
                                >
                                    {/* Number is a label, the title is the heading */}
                                    <p className="au-step-year relative mb-5 text-[2.6rem] font-bold leading-none">
                                        {p.n}
                                    </p>

                                    <h3 className="au-step-title rw-card-title relative mb-4 break-words">
                                        {p.title}
                                    </h3>

                                    {/* Desktop: only the active card shows text. Mobile: all open */}
                                    <p
                                        className={`rw-text au-step-text relative text-[#4a4a4a] transition-opacity duration-500 lg:min-w-[300px] ${
                                            isActive
                                                ? "lg:opacity-100 lg:delay-300"
                                                : "lg:pointer-events-none lg:opacity-0"
                                        }`}
                                    >
                                        {p.desc}
                                    </p>
                                </motion.article>

                                {i < performance.length - 1 && (
                                    <Connector
                                        leftActive={isActive}
                                        rightActive={active === i + 1}
                                        reducedMotion={shouldReduceMotion}
                                    />
                                )}
                            </Fragment>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}

/* ---------------- MAIN COMPONENT ---------------- */

export default function WordpressGrowthSection() {
    return (
        <>
            <Stats />
            <Benefits />
            <Performance />
        </>
    );
}
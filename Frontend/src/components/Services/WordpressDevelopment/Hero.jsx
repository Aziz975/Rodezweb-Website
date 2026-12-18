// // import React, { useRef } from "react";
// // import { Link } from "react-router-dom";
// // import { FaWordpress, FaShopify, FaFigma } from "react-icons/fa";
// // import { ArrowUpRight } from "lucide-react";
// // import {
// //   motion,
// //   useInView,
// //   useReducedMotion,
// // } from "motion/react";

// // /* ---------- Reusable Scroll Reveal ---------- */
// // const Reveal = ({
// //   children,
// //   className = "",
// //   delay = 0,
// //   y = 35,
// // }) => {
// //   const ref = useRef(null);
// //   const isInView = useInView(ref, {
// //     once: false,
// //     amount: 0.15,
// //   });
// //   const shouldReduceMotion = useReducedMotion();

// //   return (
// //     <motion.div
// //       ref={ref}
// //       className={className}
// //       initial="hidden"
// //       animate={isInView ? "visible" : "hidden"}
// //       variants={{
// //         hidden: {
// //           opacity: shouldReduceMotion ? 1 : 0,
// //           y: shouldReduceMotion ? 0 : y,
// //         },
// //         visible: {
// //           opacity: 1,
// //           y: 0,
// //           transition: shouldReduceMotion
// //             ? { duration: 0 }
// //             : {
// //               duration: 0.7,
// //               delay,
// //               ease: [0.22, 1, 0.36, 1],
// //             },
// //         },
// //       }}
// //     >
// //       {children}
// //     </motion.div>
// //   );
// // };

// // /* ---------- Letter Reveal Heading ---------- */
// // const LetterReveal = ({
// //   children,
// //   className = "",
// //   style = {},
// //   align = "center",
// // }) => {
// //   const ref = useRef(null);
// //   const isInView = useInView(ref, {
// //     once: false,
// //     amount: 0.3,
// //   });
// //   const shouldReduceMotion = useReducedMotion();

// //   const words = children.split(" ");

// //   return (
// //     <h2
// //       ref={ref}
// //       className={className}
// //       style={style}
// //       aria-label={children}
// //     >
// //       <span className="sr-only">{children}</span>

// //       <span
// //         aria-hidden="true"
// //         className={`inline-flex flex-wrap ${align === "left" ? "justify-start" : "justify-center"
// //           }`}
// //       >
// //         {words.map((word, wordIndex) => (
// //           <span
// //             key={`${word}-${wordIndex}`}
// //             className="mr-[0.25em] inline-flex whitespace-nowrap"
// //           >
// //             {word.split("").map((letter, letterIndex) => (
// //               <motion.span
// //                 key={`${letter}-${letterIndex}`}
// //                 initial={{
// //                   opacity: shouldReduceMotion ? 1 : 0,
// //                   y: shouldReduceMotion ? 0 : 22,
// //                   rotateX: shouldReduceMotion ? 0 : -60,
// //                 }}
// //                 animate={
// //                   isInView
// //                     ? {
// //                       opacity: 1,
// //                       y: 0,
// //                       rotateX: 0,
// //                     }
// //                     : {
// //                       opacity: shouldReduceMotion ? 1 : 0,
// //                       y: shouldReduceMotion ? 0 : 22,
// //                       rotateX: shouldReduceMotion ? 0 : -60,
// //                     }
// //                 }
// //                 transition={
// //                   shouldReduceMotion
// //                     ? { duration: 0 }
// //                     : {
// //                       duration: 0.45,
// //                       delay:
// //                         wordIndex * 0.12 +
// //                         letterIndex * 0.035,
// //                       ease: [0.22, 1, 0.36, 1],
// //                     }
// //                 }
// //                 className="inline-block"
// //               >
// //                 {letter}
// //               </motion.span>
// //             ))}
// //           </span>
// //         ))}
// //       </span>
// //     </h2>
// //   );
// // };

// // /* ---------- Hero Component ---------- */
// // export default function Hero() {
// //   const shouldReduceMotion = useReducedMotion();

// //   return (
// //     <>
// //       {/* ---------- Banner ---------- */}
// //       <section data-nav-hero className="relative flex h-40 items-center justify-center overflow-hidden sm:h-52 md:h-[340px]">
// //         {/* Background image */}
// //         <motion.img
// //           src="/images/space-man.png"
// //           alt="WordPress Development Banner"
// //           className="absolute inset-0 h-full w-full object-cover"
// //           initial={{
// //             scale: shouldReduceMotion ? 1 : 1.12,
// //             opacity: shouldReduceMotion ? 1 : 0,
// //           }}
// //           animate={{
// //             scale: 1,
// //             opacity: 1,
// //           }}
// //           transition={{
// //             duration: shouldReduceMotion ? 0 : 1.3,
// //             ease: [0.22, 1, 0.36, 1],
// //           }}
// //         />

// //       {/* Fade into page background */}
// // <div className="absolute inset-0 bg-gradient-to-b from-transparent from-60% to-[#1c1c1c] light:to-[#fafafa]" />

// // {/* Hero heading */}
// // <motion.h1
// //   className="rw-display relative z-10 mx-auto w-full max-w-[95vw] px-4 text-center text-white sm:px-6"
// //   initial={{
// //     opacity: shouldReduceMotion ? 1 : 0,
// //     y: shouldReduceMotion ? 0 : 35,
// //   }}
// //   animate={{
// //     opacity: 1,
// //     y: 0,
// //   }}
// //   transition={{
// //     duration: shouldReduceMotion ? 0 : 0.9,
// //     delay: shouldReduceMotion ? 0 : 0.2,
// //     ease: [0.22, 1, 0.36, 1],
// //   }}
// // >
// //   <span className="sr-only">WordPress Development</span>

// //   <span
// //     aria-hidden="true"
// //     className="flex flex-wrap items-center justify-center gap-x-[0.25em]"
// //   >
// //     {(() => {
// //       let letterIndex = 0;

// //       return "WordPress Development".split(" ").map((word, wordIndex) => (
// //         <span
// //           key={`${word}-${wordIndex}`}
// //           className="inline-flex whitespace-nowrap"
// //         >
// //           {word.split("").map((letter) => {
// //             const i = letterIndex++;

// //             return (
// //               <motion.span
// //                 key={`${letter}-${i}`}
// //                 className="inline-block"
// //                 initial={{
// //                   opacity: shouldReduceMotion ? 1 : 0,
// //                   y: shouldReduceMotion ? 0 : 25,
// //                   rotateX: shouldReduceMotion ? 0 : -60,
// //                 }}
// //                 animate={{
// //                   opacity: 1,
// //                   y: 0,
// //                   rotateX: 0,
// //                 }}
// //                 transition={{
// //                   duration: shouldReduceMotion ? 0 : 0.45,
// //                   delay: shouldReduceMotion ? 0 : 0.35 + i * 0.035,
// //                   ease: [0.22, 1, 0.36, 1],
// //                 }}
// //               >
// //                 {letter}
// //               </motion.span>
// //             );
// //           })}
// //         </span>
// //       ));
// //     })()}
// //   </span>
// // </motion.h1>
// // </section>

// //       {/* ---------- Intro Section ---------- */}
// //       <section className="bg-[#1c1c1c] text-white light:bg-[#fafafa] light:text-[#1c1c1c]">
// //         <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 py-16 md:py-24 lg:grid-cols-[1.4fr_1fr]">
// //           {/* Intro heading */}
// //           <Reveal>
// //             <LetterReveal
// //               align="left"
// //               className="rw-heading text-white light:text-[#1c1c1c]"
// //             >
// //               Powerful WordPress Websites Built For Business Growth
// //             </LetterReveal>
// //           </Reveal>

// //           {/* Intro content */}
// //           <div>
// //             <Reveal delay={0.15}>
// //               <p className="rw-lead text-justify text-white light:text-[#555555]">
// //                 From business websites to high-converting eCommerce stores,
// //                 we build WordPress solutions that help brands attract
// //                 customers, generate leads, and scale with confidence.
// //               </p>
// //             </Reveal>

// //             <div className="mt-8 flex flex-wrap items-center gap-3">
// //               {/* CTA button */}
// //               <Reveal delay={0.25}>
// //                 <motion.div
// //                   whileHover={
// //                     shouldReduceMotion ? {} : { scale: 1.05, y: -3 }
// //                   }
// //                   whileTap={
// //                     shouldReduceMotion ? {} : { scale: 0.96 }
// //                   }
// //                   transition={{ duration: 0.3 }}
// //                 >
// //                   <Link
// //   to="/contact"
// //   className="inline-flex items-center justify-center gap-2 rounded-full bg-[#f15a3a] px-5 py-3 text-sm font-medium text-white transition-all duration-300 hover:bg-[#ff704d] hover:shadow-[0_0_25px_rgba(241,90,58,0.2)] sm:px-6 sm:text-base"
// // >
// //   Book A Discovery Call
// //   <ArrowUpRight size={18} />
// // </Link>
// //                 </motion.div>
// //               </Reveal>

// //               <span className="flex-1" />

// //               {/* Technology icons */}
// //               {[FaWordpress, FaShopify, FaFigma].map((Icon, i) => (
// //                 <Reveal key={i} delay={0.3 + i * 0.1}>
// //                   <motion.span
// //                     className="flex h-12 w-12 cursor-pointer items-center justify-center rounded-full bg-neutral-800 text-white transition-colors duration-300 hover:bg-[#f15a3a] hover:text-white light:bg-[#eeeeee] light:text-[#1c1c1c]"
// //                     whileHover={
// //                       shouldReduceMotion
// //                         ? {}
// //                         : {
// //                           scale: 1.15,
// //                           rotate: 8,
// //                           y: -5,
// //                         }
// //                     }
// //                     whileTap={
// //                       shouldReduceMotion ? {} : { scale: 0.9 }
// //                     }
// //                     transition={{ duration: 0.3 }}
// //                   >
// //                     <Icon size={21} />
// //                   </motion.span>
// //                 </Reveal>
// //               ))}
// //             </div>
// //           </div>
// //         </div>
// //       </section>

// //       {/* ---------- Full-width WordPress Logo Strip ---------- */}
// //       <Reveal y={45}>
// //         <motion.div
// //           className="w-full overflow-hidden"
// //           whileHover={
// //             shouldReduceMotion ? {} : { scale: 1.01 }
// //           }
// //           transition={{ duration: 0.5 }}
// //         >
// //           <motion.img
// //             src="/images/wordpress-strip.png"
// //             alt="WordPress"
// //             loading="lazy"
// //             className="max-h-[710px] w-full object-cover"
// //             initial={{
// //               scale: shouldReduceMotion ? 1 : 1.06,
// //             }}
// //             whileInView={{
// //               scale: 1,
// //             }}
// //             viewport={{ once: false }}
// //             transition={{
// //               duration: shouldReduceMotion ? 0 : 1,
// //               ease: [0.22, 1, 0.36, 1],
// //             }}
// //           />
// //         </motion.div>
// //       </Reveal>
// //     </>
// //   );
// // }









// import React, { useRef } from "react";
// import { Link } from "react-router-dom";
// import { FaWordpress, FaShopify, FaFigma } from "react-icons/fa";
// import { ArrowUpRight } from "lucide-react";
// import {
//   motion,
//   useInView,
//   useReducedMotion,
// } from "motion/react";

// /* ---------- Reusable Scroll Reveal ---------- */
// const Reveal = ({
//   children,
//   className = "",
//   delay = 0,
//   y = 35,
// }) => {
//   const ref = useRef(null);
//   const isInView = useInView(ref, {
//     once: false,
//     amount: 0.15,
//   });
//   const shouldReduceMotion = useReducedMotion();

//   return (
//     <motion.div
//       ref={ref}
//       className={className}
//       initial="hidden"
//       animate={isInView ? "visible" : "hidden"}
//       variants={{
//         hidden: {
//           opacity: shouldReduceMotion ? 1 : 0,
//           y: shouldReduceMotion ? 0 : y,
//         },
//         visible: {
//           opacity: 1,
//           y: 0,
//           transition: shouldReduceMotion
//             ? { duration: 0 }
//             : {
//                 duration: 0.7,
//                 delay,
//                 ease: [0.22, 1, 0.36, 1],
//               },
//         },
//       }}
//     >
//       {children}
//     </motion.div>
//   );
// };

// /* ---------- Letter Reveal Heading ---------- */
// const LetterReveal = ({
//   children,
//   className = "",
//   style = {},
//   align = "center",
// }) => {
//   const ref = useRef(null);
//   const isInView = useInView(ref, {
//     once: false,
//     amount: 0.3,
//   });
//   const shouldReduceMotion = useReducedMotion();

//   const words = children.split(" ");

//   return (
//     <h2
//       ref={ref}
//       className={className}
//       style={style}
//       aria-label={children}
//     >
//       <span className="sr-only">{children}</span>

//       <span
//         aria-hidden="true"
//         className={`inline-flex flex-wrap ${
//           align === "left" ? "justify-start" : "justify-center"
//         }`}
//       >
//         {words.map((word, wordIndex) => (
//           <span
//             key={`${word}-${wordIndex}`}
//             className="mr-[0.25em] inline-flex whitespace-nowrap"
//           >
//             {word.split("").map((letter, letterIndex) => (
//               <motion.span
//                 key={`${letter}-${letterIndex}`}
//                 initial={{
//                   opacity: shouldReduceMotion ? 1 : 0,
//                   y: shouldReduceMotion ? 0 : 22,
//                   rotateX: shouldReduceMotion ? 0 : -60,
//                 }}
//                 animate={
//                   isInView
//                     ? {
//                         opacity: 1,
//                         y: 0,
//                         rotateX: 0,
//                       }
//                     : {
//                         opacity: shouldReduceMotion ? 1 : 0,
//                         y: shouldReduceMotion ? 0 : 22,
//                         rotateX: shouldReduceMotion ? 0 : -60,
//                       }
//                 }
//                 transition={
//                   shouldReduceMotion
//                     ? { duration: 0 }
//                     : {
//                         duration: 0.45,
//                         delay: wordIndex * 0.12 + letterIndex * 0.035,
//                         ease: [0.22, 1, 0.36, 1],
//                       }
//                 }
//                 className="inline-block"
//               >
//                 {letter}
//               </motion.span>
//             ))}
//           </span>
//         ))}
//       </span>
//     </h2>
//   );
// };

// /* ---------- Hero Component ---------- */
// export default function Hero() {
//   const shouldReduceMotion = useReducedMotion();

//   return (
//     <>      {/* ---------- Banner ---------- */}
//       <section
//         data-nav-hero
//         className="relative flex h-40 items-center justify-center overflow-hidden sm:h-52 md:h-[340px]"
//       >
//         {/* Background image */}
//         <motion.img
//           src="/images/wordpress-hero-image.png"
//           alt="WordPress Development Banner"
//           className="absolute inset-0 h-full w-full object-cover"
//           initial={{
//             scale: shouldReduceMotion ? 1 : 1.12,
//             opacity: shouldReduceMotion ? 1 : 0,
//           }}
//           animate={{
//             scale: 1,
//             opacity: 1,
//           }}
//           transition={{
//             duration: shouldReduceMotion ? 0 : 1.3,
//             ease: [0.22, 1, 0.36, 1],
//           }}
//         />

//         {/* Fade into page background */}
//         <div className="absolute inset-0 bg-gradient-to-b from-transparent from-60% to-[#1c1c1c] light:to-[#fafafa]" />
//       </section>

//       {/* ---------- Intro Section ---------- */}
//       <section className="bg-[#1c1c1c] text-white light:bg-[#fafafa] light:text-[#1c1c1c]">
//         <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 py-16 md:py-24 lg:grid-cols-[1.4fr_1fr]">
//           {/* Intro heading */}
//           <Reveal>
//             <LetterReveal
//               align="left"
//               className="rw-heading text-white light:text-[#1c1c1c]"
//             >
//               Powerful WordPress Websites Built For Business Growth
//             </LetterReveal>
//           </Reveal>

//           {/* Intro content */}
//           <div>
//             <Reveal delay={0.15}>
//               <p className="rw-lead text-justify text-white light:text-[#555555]">
//                 From business websites to high-converting eCommerce stores,
//                 we build WordPress solutions that help brands attract
//                 customers, generate leads, and scale with confidence.
//               </p>
//             </Reveal>

//             <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between sm:gap-3">
//               {/* CTA button */}
//               <Reveal delay={0.25}>
//                 <motion.div
//                   whileHover={shouldReduceMotion ? {} : { scale: 1.05, y: -3 }}
//                   whileTap={shouldReduceMotion ? {} : { scale: 0.96 }}
//                   transition={{ duration: 0.3 }}
//                 >
//                   <Link
//                     to="/contact"
//                     className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#f15a3a] px-5 py-3 text-sm font-medium text-white transition-all duration-300 hover:bg-[#ff704d] hover:shadow-[0_0_25px_rgba(241,90,58,0.2)] sm:w-auto sm:px-6 sm:text-base"
//                   >
//                     Book A Discovery Call
//                     <ArrowUpRight size={18} />
//                   </Link>
//                 </motion.div>
//               </Reveal>

//               {/* Technology icons: always stay together in one row */}
//               <div className="flex items-center justify-center gap-2 sm:justify-end sm:gap-3">
//                 {[FaWordpress, FaShopify, FaFigma].map((Icon, i) => (
//                   <Reveal key={i} delay={0.3 + i * 0.1}>
//                     <motion.span
//                       className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-neutral-800 text-white transition-colors duration-300 hover:bg-[#f15a3a] hover:text-white light:bg-[#eeeeee] light:text-[#1c1c1c] sm:h-12 sm:w-12"
//                       whileHover={
//                         shouldReduceMotion
//                           ? {}
//                           : { scale: 1.15, rotate: 8, y: -5 }
//                       }
//                       whileTap={shouldReduceMotion ? {} : { scale: 0.9 }}
//                       transition={{ duration: 0.3 }}
//                     >
//                       <Icon className="h-5 w-5" />
//                     </motion.span>
//                   </Reveal>
//                 ))}
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* ---------- Full-width WordPress Logo Strip ---------- */}
//       <Reveal y={45}>
//         <motion.div
//           className="w-full overflow-hidden"
//           whileHover={shouldReduceMotion ? {} : { scale: 1.01 }}
//           transition={{ duration: 0.5 }}
//         >
//           <motion.img
//             src="/images/wordpress-banner.png"
//             alt="WordPress"
//             loading="lazy"
//             className="max-h-[710px] w-full object-cover"
//             initial={{
//               scale: shouldReduceMotion ? 1 : 1.06,
//             }}
//             whileInView={{
//               scale: 1,
//             }}
//             viewport={{ once: false }}
//             transition={{
//               duration: shouldReduceMotion ? 0 : 1,
//               ease: [0.22, 1, 0.36, 1],
//             }}
//           />
//         </motion.div>
//       </Reveal>
//     </>
//   );
// }




const grad = "bg-gradient-to-r from-[#ff6b3d] to-[#f15a38]";

const Btn = ({ children, ghost, href = "/contact" }) => (
  <a
    href={href}
    className={`group relative inline-flex items-center overflow-hidden rounded-full border px-7 py-3.5 text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5 ${
      ghost
        ? "border-[color:var(--wp-line)] bg-[color:var(--wp-chip)] text-[color:var(--wp-text)] hover:border-[#ff6b3d] hover:text-white"
        : `border-transparent ${grad} text-white hover:border-[color:var(--wp-text)]`
    }`}
  >
    <span
      className={`absolute inset-0 translate-y-full transition-transform duration-300 ease-out group-hover:translate-y-0 ${
        ghost ? grad : "bg-black"
      }`}
    />
    <span className="relative z-10 flex items-center gap-2 transition-colors duration-300">
      {children}
    </span>
  </a>
);

const stats = [["100+", "WordPress Sites Launched"], ["95+", "Average Speed Score"], ["24/7", "Care & Support"]];

const menu = ["Dashboard", "Posts", "Pages", "Media", "Plugins", "Appearance"];

const chips = [
  { t: "Elementor", s: "Drag & drop pages", ic: "E", bg: "bg-pink-500", pos: "-left-8 top-14", d: "0s" },
  { t: "WooCommerce", s: "Online store", ic: "Wc", bg: "bg-violet-500", pos: "-right-6 top-4", d: "1.2s" },
  { t: "98 / 100", s: "Speed score", ic: "⚡", bg: "bg-green-500", pos: "-left-10 bottom-16", d: "2.2s" },
  { t: "SEO Ready", s: "Optimised for Google", ic: "✓", bg: "bg-sky-500", pos: "-right-8 bottom-8", d: "3s" },
];

const gridStyle = {
  backgroundImage:
    "linear-gradient(var(--wp-grid-line, rgba(255,255,255,0.06)) 1px, transparent 1px), linear-gradient(90deg, var(--wp-grid-line, rgba(255,255,255,0.06)) 1px, transparent 1px)",
  backgroundSize: "70px 70px",
  WebkitMaskImage: "radial-gradient(ellipse 85% 75% at 50% 30%, #000 30%, transparent 100%)",
  maskImage: "radial-gradient(ellipse 85% 75% at 50% 30%, #000 30%, transparent 100%)",
};

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-[color:var(--wp-bg)] px-6 pb-24 pt-36 text-[color:var(--wp-text)]">
      <style>{`
        @keyframes wpUp{from{opacity:0;transform:translateY(26px)}to{opacity:1;transform:translateY(0)}}
        @keyframes wpFloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-10px)}}
        .wp-up{animation:wpUp .8s ease-out both}
        .wp-float{animation:wpFloat 5s ease-in-out infinite}
        .wp-tilt{transform:perspective(1600px) rotateY(-9deg) rotateX(4deg);transition:transform .7s ease}
        .wp-tilt:hover{transform:perspective(1600px) rotateY(0deg) rotateX(0deg)}
      `}</style>

      <div className="pointer-events-none absolute inset-0" style={gridStyle} />
      <div className="pointer-events-none absolute left-1/3 top-0 h-[480px] w-[900px] -translate-x-1/2 rounded-full bg-[#ff6b3d]/20 blur-[130px]" />

      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-[1fr_1.1fr]">
        {/* LEFT: message */}
        <div>
          <span className="wp-up inline-flex items-center gap-2 rounded-full border border-[#ff6b3d]/40 bg-[#ff6b3d]/10 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#ff6b3d]">
            <i className="h-1.5 w-1.5 rounded-full bg-[#ff6b3d]" /> WordPress Development
          </span>
          <h1 className="wp-up mt-6 text-5xl font-extrabold leading-[1.05] text-[color:var(--wp-text)] md:text-6xl" style={{ animationDelay: ".1s" }}>
            Custom WordPress Websites That{" "}
            <span className="bg-gradient-to-r from-[#ff6b3d] to-[#f15a38] bg-clip-text text-transparent">Grow Your Business</span>
          </h1>
          <p className="wp-up mt-6 max-w-lg text-lg text-[color:var(--wp-soft)]" style={{ animationDelay: ".2s" }}>
            Fast, secure and easy-to-manage websites, from business sites to WooCommerce stores, built to rank on Google and turn visitors into customers.
          </p>
          <div className="wp-up mt-8 flex flex-wrap gap-3" style={{ animationDelay: ".3s" }}>
            <Btn>Start Your Website →</Btn>
            <Btn ghost href="#wordpress-work">▶ View Our Work</Btn>
          </div>
          <div className="wp-up mt-12 flex flex-wrap gap-x-10 gap-y-4" style={{ animationDelay: ".4s" }}>
            {stats.map(([n, l]) => (
              <div key={l}>
                <p className="text-3xl font-extrabold text-[color:var(--wp-text)]">{n}</p>
                <p className="text-xs text-[color:var(--wp-mute)]">{l}</p>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT: WordPress editor mockup */}
        <div className="wp-up relative mx-auto w-full max-w-2xl" style={{ animationDelay: ".3s" }}>
          {chips.map((c) => (
            <div
              key={c.t}
              className={`wp-float absolute z-20 hidden items-center gap-3 rounded-2xl border border-[color:var(--wp-line)] bg-[color:var(--wp-card)] px-4 py-3 shadow-2xl backdrop-blur md:flex ${c.pos}`}
              style={{ animationDelay: c.d }}
            >
              <span className={`flex h-9 w-9 items-center justify-center rounded-xl text-xs font-extrabold text-white ${c.bg}`}>{c.ic}</span>
              <div>
                <p className="text-xs font-bold text-[color:var(--wp-text)]">{c.t}</p>
                <p className="text-[10px] text-[color:var(--wp-mute)]">{c.s}</p>
              </div>
            </div>
          ))}

          <div className="wp-tilt overflow-hidden rounded-2xl border border-[color:var(--wp-line)] bg-[color:var(--wp-bg2)] shadow-[0_40px_80px_-30px_rgba(0,0,0,.9)]">
            {/* browser bar */}
            <div className="flex items-center gap-3 border-b border-[color:var(--wp-line)] bg-[color:var(--wp-bg2)] px-4 py-3">
              <span className="flex gap-1.5"><i className="h-2.5 w-2.5 rounded-full bg-red-500" /><i className="h-2.5 w-2.5 rounded-full bg-yellow-400" /><i className="h-2.5 w-2.5 rounded-full bg-green-500" /></span>
              <span className="mx-auto w-3/5 rounded-full bg-[color:var(--wp-chip)] px-3 py-1 text-center text-[10px] text-[color:var(--wp-mute)]">🔒 yourbrand.com</span>
            </div>

            <div className="flex">
              {/* admin sidebar */}
              <aside className="hidden w-36 shrink-0 bg-[color:var(--wp-bg)] p-3 sm:block">
                <div className="mb-4 flex items-center gap-2">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#3858e9] text-[11px] font-extrabold">W</span>
                  <span className="text-[11px] font-semibold text-[color:var(--wp-text)]">My Site</span>
                </div>
                <ul className="space-y-1">
                  {menu.map((m) => (
                    <li key={m} className={`rounded-md px-2.5 py-1.5 text-[11px] ${m === "Pages" ? "border-l-2 border-[#ff6b3d] bg-[color:var(--wp-card)] font-semibold text-[color:var(--wp-text)]" : "text-[color:var(--wp-mute)]"}`}>{m}</li>
                  ))}
                </ul>
                <div className={`mt-5 rounded-md py-1.5 text-center text-[10px] font-bold text-white ${grad}`}>+ Add New</div>
              </aside>

              {/* site preview */}
              <div className="flex-1 bg-[#f4f5f7] p-4 text-slate-800">
                <div className="flex items-center justify-between">
                  <b className="text-xs">Brand</b>
                  <div className="flex items-center gap-2">
                    <i className="h-1.5 w-8 rounded bg-slate-300" /><i className="h-1.5 w-8 rounded bg-slate-300" /><i className="h-1.5 w-8 rounded bg-slate-300" />
                    <i className={`h-5 w-12 rounded-full ${grad}`} />
                  </div>
                </div>
                <div className="mt-4 grid grid-cols-[1.1fr_1fr] items-center gap-3">
                  <div>
                    <p className="text-lg font-extrabold leading-tight text-slate-900">Grow your brand online</p>
                    <i className="mt-2 block h-1.5 w-full rounded bg-slate-300" />
                    <i className="mt-1.5 block h-1.5 w-3/4 rounded bg-slate-300" />
                    <div className="mt-3 flex gap-2">
                      <i className={`h-6 w-16 rounded-full ${grad}`} />
                      <i className="h-6 w-14 rounded-full border border-slate-300" />
                    </div>
                  </div>
                  <div className="relative h-28 overflow-hidden rounded-xl bg-gradient-to-br from-[#ff7a45] via-[#f15a38] to-pink-500">
                    <i className="absolute -right-4 -top-4 h-20 w-20 rounded-full bg-white/25" />
                    <i className="absolute bottom-3 left-3 h-9 w-9 rounded-full bg-white/30" />
                  </div>
                </div>
                <div className="mt-4 grid grid-cols-3 gap-2.5">
                  {[["from-sky-400 to-blue-500", "₹1,499"], ["from-amber-300 to-orange-400", "₹2,299"], ["from-emerald-400 to-teal-500", "₹999"]].map(([g, p]) => (
                    <div key={p} className="rounded-lg bg-white p-2 shadow-sm">
                      <div className={`h-12 rounded-md bg-gradient-to-br ${g}`} />
                      <i className="mt-2 block h-1.5 w-4/5 rounded bg-slate-200" />
                      <p className="mt-1.5 text-[10px] font-bold text-[#f15a38]">{p}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
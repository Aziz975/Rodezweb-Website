
// import { Link } from "react-router-dom";
// import { useRef } from "react";
// import { motion, useInView, useReducedMotion } from "motion/react";
// import { ArrowUpRight } from "lucide-react";

// /* Image source */
// const HERO_IMG = "/images/shopify-custom-design.png";

// /* Replace with the real number (country code + number, digits only) */
// const WHATSAPP_NUMBER = "XXXXXXXXXXX";
// const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}`;

// /* ---------- Animation variants ---------- */

// const fadeUpVariants = {
//   hidden: {
//     opacity: 0,
//     y: 45,
//   },
//   visible: {
//     opacity: 1,
//     y: 0,
//   },
// };

// const fadeLeftVariants = {
//   hidden: {
//     opacity: 0,
//     x: -45,
//   },
//   visible: {
//     opacity: 1,
//     x: 0,
//   },
// };

// const fadeRightVariants = {
//   hidden: {
//     opacity: 0,
//     x: 45,
//   },
//   visible: {
//     opacity: 1,
//     x: 0,
//   },
// };

// /* ---------- Reusable scroll reveal ---------- */

// function Reveal({
//   children,
//   className = "",
//   direction = "up",
//   delay = 0,
//   duration = 0.8,
// }) {
//   const ref = useRef(null);
//   const isInView = useInView(ref, {
//     once: false,
//     amount: 0.2,
//   });
//   const shouldReduceMotion = useReducedMotion();

//   const variants = {
//     up: fadeUpVariants,
//     left: fadeLeftVariants,
//     right: fadeRightVariants,
//   };

//   return (
//     <motion.div
//       ref={ref}
//       className={className}
//       variants={variants[direction]}
//       initial="hidden"
//       animate={isInView ? "visible" : "hidden"}
//       transition={{
//         duration: shouldReduceMotion ? 0 : duration,
//         delay: shouldReduceMotion ? 0 : delay,
//         ease: [0.22, 1, 0.36, 1],
//       }}
//     >
//       {children}
//     </motion.div>
//   );
// }

// /* ---------- Letter-by-letter heading reveal ---------- */

// function LetterReveal({
//   text,
//   className = "",
//   style = {},
//   as = "h2",
//   delay = 0,
// }) {
//   const ref = useRef(null);
//   const isInView = useInView(ref, {
//     once: false,
//     amount: 0.5,
//   });
//   const shouldReduceMotion = useReducedMotion();

//   const Heading = motion[as];

//   const words = text.split(" ");

//   return (
//     <Heading
//       ref={ref}
//       aria-label={text}
//       className={className}
//       style={style}
//       initial="hidden"
//       animate={isInView ? "visible" : "hidden"}
//       variants={{
//         hidden: {},
//         visible: {
//           transition: {
//             staggerChildren: shouldReduceMotion ? 0 : 0.035,
//             delayChildren: shouldReduceMotion ? 0 : delay,
//           },
//         },
//       }}
//     >
//       {words.map((word, wordIndex) => (
//         <span
//           key={`${word}-${wordIndex}`}
//           aria-hidden="true"
//           className="inline-block whitespace-nowrap"
//         >
//           {word.split("").map((letter, letterIndex) => (
//             <motion.span
//               key={`${letter}-${letterIndex}`}
//               className="inline-block"
//               variants={{
//                 hidden: {
//                   opacity: 0,
//                   y: shouldReduceMotion ? 0 : 35,
//                   rotateX: shouldReduceMotion ? 0 : -45,
//                 },
//                 visible: {
//                   opacity: 1,
//                   y: 0,
//                   rotateX: 0,
//                   transition: {
//                     duration: shouldReduceMotion ? 0 : 0.5,
//                     ease: [0.22, 1, 0.36, 1],
//                   },
//                 },
//               }}
//             >
//               {letter}
//             </motion.span>
//           ))}
//         </span>
//       ))}
//     </Heading>
//   );
// }

// /* ---------- Brand icons (custom SVGs) ---------- */

// const GoogleIcon = (props) => (
//   <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
//     <path d="M21.35 11.1H12v2.98h5.35c-.23 1.4-1.64 4.1-5.35 4.1-3.22 0-5.85-2.67-5.85-5.96S8.78 6.26 12 6.26c1.83 0 3.06.78 3.76 1.45l2.56-2.47C16.68 3.7 14.55 2.7 12 2.7 6.92 2.7 2.8 6.82 2.8 11.9S6.92 21.1 12 21.1c5.28 0 8.78-3.71 8.78-8.94 0-.6-.07-1.06-.15-1.06z" />
//   </svg>
// );

// const InstagramIcon = (props) => (
//   <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true" {...props}>
//     <rect x="3" y="3" width="18" height="18" rx="5" />
//     <circle cx="12" cy="12" r="4" />
//     <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
//   </svg>
// );

// const FacebookIcon = (props) => (
//   <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
//     <path d="M12 2C6.48 2 2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c5.05-.5 9-4.76 9-9.95 0-5.52-4.48-10-10-10z" />
//   </svg>
// );

// const LinkedinIcon = (props) => (
//   <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
//     <path d="M19 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2zM8.34 18.34H5.67V9.75h2.67v8.59zM7 8.57a1.55 1.55 0 1 1 0-3.1 1.55 1.55 0 0 1 0 3.1zm11.34 9.77h-2.67v-4.18c0-1-.02-2.28-1.39-2.28-1.39 0-1.6 1.09-1.6 2.21v4.25H10V9.75h2.56v1.17h.04c.36-.68 1.23-1.39 2.53-1.39 2.7 0 3.2 1.78 3.2 4.09v4.72z" />
//   </svg>
// );

// const WhatsAppIcon = (props) => (
//   <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true" {...props}>
//     <path
//       strokeLinecap="round"
//       strokeLinejoin="round"
//       d="M3 21l1.65-4.85A8.5 8.5 0 1 1 8 19.4L3 21z"
//     />
//     <path
//       fill="currentColor"
//       stroke="none"
//       d="M9.2 7.8c-.2-.45-.4-.46-.6-.47h-.5c-.17 0-.45.06-.69.32-.24.26-.9.88-.9 2.15 0 1.26.92 2.49 1.05 2.66.13.17 1.8 2.86 4.43 3.9 2.19.86 2.63.69 3.1.65.48-.04 1.53-.63 1.75-1.23.21-.6.21-1.12.15-1.23-.07-.1-.24-.17-.5-.3-.26-.13-1.53-.76-1.77-.84-.24-.09-.4-.13-.58.13-.17.26-.67.84-.82 1.01-.15.17-.3.2-.56.07-.26-.13-1.1-.4-2.1-1.29-.77-.69-1.3-1.54-1.45-1.8-.15-.26-.02-.4.11-.53.12-.12.26-.3.39-.45.13-.15.17-.26.26-.43.09-.17.04-.32-.02-.45-.07-.13-.58-1.4-.8-1.92z"
//     />
//   </svg>
// );

// const socials = [
//   { name: "Google", href: "#", Icon: GoogleIcon },
//   { name: "Instagram", href: "#", Icon: InstagramIcon },
//   { name: "Facebook", href: "#", Icon: FacebookIcon },
//   { name: "LinkedIn", href: "#", Icon: LinkedinIcon },
// ];

// export default function DigitalMarketing() {
//   const shouldReduceMotion = useReducedMotion();

//   return (
//     <main
//       className="min-h-screen overflow-hidden bg-[#1e1e1e] text-[#fdfaf9] transition-colors duration-300 light:bg-[#fafafa] light:text-[#1c1c1c]"
//       style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
//     >
//       {/* ---------- Hero banner ---------- */}

//       <section data-nav-hero className="relative h-[clamp(200px,16.8vw,330px)] min-h-[200px] w-full overflow-hidden bg-[#3a1b14]">
//         <motion.img
//           src={HERO_IMG}
//           alt="Digital marketing services by Rodez Web Technologies"
//           className="absolute inset-0 h-full w-full object-cover object-center"
//           initial={{ scale: 1.12, opacity: 0.5 }}
//           animate={{ scale: 1, opacity: 1 }}
//           transition={{
//             duration: shouldReduceMotion ? 0 : 1.4,
//             ease: [0.22, 1, 0.36, 1],
//           }}
//         />

//         {/* Dark fade towards the bottom */}
//         <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-black/20 to-[#1e1e1e] light:to-[#fafafa]" />

//         <LetterReveal
//           as="h1"
//           text="Digital Marketing"
//           className="rw-display absolute inset-x-0 top-[calc(40%+0.6*var(--nav-h))] -translate-y-1/2 px-4 text-center text-white"
//           style={{
//             fontSize: "clamp(2rem, 5.1vw, 6.25rem)",
//             letterSpacing: "-0.05em",
//           }}
//           delay={0.2}
//         />
//       </section>

//       {/* ---------- Intro ---------- */}

//       <section className="mx-auto grid max-w-[1700px] gap-10 bg-[#1e1e1e] px-6 pb-24 pt-12 transition-colors duration-300 sm:px-10 md:pt-16 lg:grid-cols-[1fr_minmax(0,560px)] lg:gap-16 lg:px-[7%] lg:pb-32 lg:pt-[8.5vw] xl:pt-[7.5rem] light:bg-[#fafafa]">

//         {/* Left: headings */}

//         <div>
//           <LetterReveal
//             text="Digital Marketing That Drives"
//             className="rw-heading text-[#fdfaf9] light:text-[#1c1c1c]"
//             style={{
//               fontSize: "clamp(2.25rem, 4.7vw, 5.75rem)",
//               letterSpacing: "-0.05em",
//             }}
//             delay={0.1}
//           />

//           <Reveal delay={0.25}>
//             <p
//               className="rw-heading mt-1 text-[#f05a2d]"
//               style={{
//                 fontSize: "clamp(1.35rem, 2.9vw, 3.5rem)",
//                 letterSpacing: "-0.04em",
//               }}
//             >
//               Growth, Not Just Traffic
//             </p>
//           </Reveal>
//         </div>

//         {/* Right: description + actions */}

//         <Reveal direction="right" delay={0.2} className="lg:pt-1">
//           <p
//             className="text-justify text-[#fdfaf9] light:text-[#555555]"
//             style={{
//               fontSize: "clamp(0.95rem, 1.05vw, 1.25rem)",
//               lineHeight: 1.75,
//             }}
//           >
//             We help businesses attract the right audience, generate qualified
//             leads, increase sales, and build sustainable growth through
//             data-driven digital marketing strategies.
//           </p>

//           <div className="mt-6 flex flex-wrap items-center gap-3 sm:gap-4">
//             {/* Consultation button */}

//             <motion.div
//   whileHover={shouldReduceMotion ? {} : { scale: 1.05, y: -3 }}
//   whileTap={shouldReduceMotion ? {} : { scale: 0.97 }}
//   transition={{ duration: 0.25 }}
// >
//   <Link
//     to="/contact"
//     className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#f15a3a] px-5 py-3 text-sm font-medium text-white transition-all duration-300 hover:bg-[#ff704d] hover:shadow-[0_0_25px_rgba(241,90,58,0.2)] sm:w-auto sm:px-6 sm:text-base"
//   >
//     Book A Consultation
//     <ArrowUpRight size={18} />
//   </Link>
// </motion.div>

//             {/* Social icons */}

//             <div className="flex items-center gap-2.5 sm:gap-3.5">
//               {socials.map(({ name, href, Icon }, index) => (
//                 <motion.a
//                   key={name}
//                   href={href}
//                   aria-label={name}
//                   target="_blank"
//                   rel="noopener noreferrer"
//                   initial={{
//                     opacity: 0,
//                     y: 20,
//                   }}
//                   whileInView={{
//                     opacity: 1,
//                     y: 0,
//                   }}
//                   viewport={{
//                     once: false,
//                     amount: 0.5,
//                   }}
//                   transition={{
//                     duration: shouldReduceMotion ? 0 : 0.5,
//                     delay: shouldReduceMotion ? 0 : index * 0.1,
//                   }}
//                   whileHover={
//                     shouldReduceMotion
//                       ? {}
//                       : {
//                           y: -6,
//                           scale: 1.12,
//                           rotate: 5,
//                         }
//                   }
//                   whileTap={shouldReduceMotion ? {} : { scale: 0.9 }}
//                   className="flex h-11 w-11 items-center justify-center rounded-full bg-[#2a2a2a] text-[#fdfaf9] transition-colors duration-300 hover:bg-[#f15a3a] sm:h-[52px] sm:w-[52px] light:bg-[#eeeeee] light:text-[#1c1c1c] light:hover:bg-[#f15a3a] light:hover:text-white"
//                 >
//                   <Icon className="h-5 w-5 sm:h-6 sm:w-6" />
//                 </motion.a>
//               ))}
//             </div>
//           </div>
//         </Reveal>
//       </section>

//       {/* ---------- Floating WhatsApp consultation button ---------- */}

//       {/* <motion.a
//         href={WHATSAPP_LINK}
//         target="_blank"
//         rel="noopener noreferrer"
//         aria-label="Get free consultation on WhatsApp"
//         initial={{ opacity: 0, x: 80 }}
//         animate={{ opacity: 1, x: 0 }}
//         transition={{
//           duration: shouldReduceMotion ? 0 : 0.8,
//           delay: shouldReduceMotion ? 0 : 0.8,
//         }}
//         whileHover={
//           shouldReduceMotion
//             ? {}
//             : {
//                 scale: 1.06,
//                 y: -4,
//               }
//         }
//         whileTap={shouldReduceMotion ? {} : { scale: 0.96 }}
//         className="fixed bottom-4 right-4 z-50 flex items-center gap-2.5 rounded-full bg-[#25d366] px-4 py-2.5 text-sm font-medium text-white shadow-lg transition-shadow duration-300 hover:shadow-[0_8px_30px_rgba(37,211,102,0.35)] sm:bottom-5 sm:right-6 sm:gap-3 sm:px-5 sm:py-3 sm:text-lg lg:right-9"
//       >
//         <WhatsAppIcon className="h-6 w-6 shrink-0 sm:h-8 sm:w-8" />
//         <span className="whitespace-nowrap">
//           Get Free Consultation for the Project !
//         </span>
//       </motion.a> */}

//       {/* ---------- Technology banner ---------- */}

//       <section className="relative flex min-h-[600px] w-full items-center justify-center overflow-hidden bg-[#1d1d1d] px-4 py-12 transition-colors duration-300 sm:min-h-[850px] sm:px-8 lg:min-h-[400px] light:bg-[#fafafa]">

//         {/* Technology background */}

//         <motion.img
//           src="/images/digital-future-background-enhanced.png"
//           alt="Abstract orange technology background with digital engineering graphics"
//           className="absolute inset-0 h-full w-full object-cover object-center"
//           initial={{ scale: 1.1, opacity: 0 }}
//           whileInView={{ scale: 1, opacity: 1 }}
//           viewport={{ once: false, amount: 0.2 }}
//           transition={{
//             duration: shouldReduceMotion ? 0 : 1.2,
//             ease: [0.22, 1, 0.36, 1],
//           }}
//         />

//         {/* Background overlay */}

//         <div className="absolute inset-0 bg-[#1d1d1d]/20" />

//         {/* Optional dark vignette */}

//         <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/10 via-transparent to-black/20" />

//         {/* Background glow */}

//         <motion.div
//           className="pointer-events-none absolute left-1/2 top-1/2 h-[600px] w-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#003d33]/10 blur-[130px]"
//           animate={
//             shouldReduceMotion
//               ? {}
//               : {
//                   scale: [1, 1.15, 1],
//                   opacity: [0.4, 0.8, 0.4],
//                 }
//           }
//           transition={{
//             duration: 6,
//             repeat: Infinity,
//             ease: "easeInOut",
//           }}
//         />

//         {/* Phones / technology content */}

//         <Reveal
//           direction="up"
//           className="relative mx-auto flex w-full max-w-[1200px] items-center justify-center"
//         >
//           {/* Keep your existing three phone mockups here */}
//         </Reveal>
//       </section>
//     </main>
//   );
// }


const grad = "bg-gradient-to-r from-[#ff6b3d] to-[#f15a38]";

const Btn = ({ children, ghost, href = "/contact" }) => (
  <a
    href={href}
    className={`group relative inline-flex items-center overflow-hidden rounded-full border px-7 py-3.5 text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5 ${
      ghost
        ? "border-[color:var(--dm-line)] bg-[color:var(--dm-chip)] text-[color:var(--dm-text)] hover:border-[#ff6b3d] hover:text-white"
        : `border-transparent text-white ${grad} hover:border-black`
    }`}
  >
    <span className={`absolute inset-0 translate-y-full transition-transform duration-300 ease-out group-hover:translate-y-0 ${ghost ? grad : "bg-black"}`} />
    <span className="relative z-10 flex items-center gap-2">{children}</span>
  </a>
);

const kpis = [
  ["+240%", "Organic Traffic", "text-[#ff6b3d]"],
  ["3.2x", "Qualified Leads", "text-[color:var(--dm-text)]"],
  ["-38%", "Cost per Lead", "text-green-500"],
  ["Top 3", "Keyword Rankings", "text-[color:var(--dm-text)]"],
];

const chips = [
  { t: "SEO", dot: "bg-orange-500", pos: "-left-10 top-10", delay: "0s" },
  { t: "Google Ads", dot: "bg-sky-500", pos: "-right-12 top-20", delay: "1s" },
  { t: "Instagram", dot: "bg-pink-500", pos: "-left-12 bottom-20", delay: "2s" },
  { t: "Email", dot: "bg-green-500", pos: "-right-10 bottom-10", delay: "3s" },
];

export default function DigitalMarketing() {
  return (
    <section className="relative overflow-hidden bg-[color:var(--dm-bg)] px-6 pb-24 pt-36 text-center">
      <style>{`
        @keyframes dmUp{from{opacity:0;transform:translateY(26px)}to{opacity:1;transform:translateY(0)}}
        @keyframes dmDraw{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}
        @keyframes dmFade{from{opacity:0}to{opacity:1}}
        @keyframes dmFloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-10px)}}
        @keyframes dmPulse{0%{r:5;opacity:.9}100%{r:16;opacity:0}}
        .dm-up{animation:dmUp .8s ease-out both}
        .dm-draw{stroke-dasharray:1;stroke-dashoffset:1;animation:dmDraw 2.2s .6s ease-out forwards}
        .dm-area{opacity:0;animation:dmFade 1.2s 1.6s ease-out forwards}
        .dm-float{animation:dmFloat 5s ease-in-out infinite}
        .dm-pulse{animation:dmPulse 2s 2.6s ease-out infinite}

        /* grid pattern: safed lines dark mode mein, kali lines light mode mein */
        .dm-grid{
          --dm-grid-line: rgba(255,255,255,0.06);
          background-image:
            linear-gradient(var(--dm-grid-line) 1px, transparent 1px),
            linear-gradient(90deg, var(--dm-grid-line) 1px, transparent 1px);
          background-size: 70px 70px;
          -webkit-mask-image: radial-gradient(ellipse 85% 75% at 50% 30%, #000 30%, transparent 100%);
          mask-image: radial-gradient(ellipse 85% 75% at 50% 30%, #000 30%, transparent 100%);
        }
        html.light .dm-grid{ --dm-grid-line: rgba(0,0,0,0.07); }
      `}</style>

      {/* GRID BACKGROUND */}
      <div className="dm-grid pointer-events-none absolute inset-0" />
      {/* orange glow at the top */}
      <div className="pointer-events-none absolute left-1/2 top-0 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-[#ff6b3d]/20 blur-[130px]" />

      <div className="relative mx-auto max-w-4xl">
        <span className="dm-up inline-flex items-center gap-2 rounded-full border border-[#ff6b3d]/40 bg-[#ff6b3d]/10 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#ff6b3d]">
          <i className="h-1.5 w-1.5 rounded-full bg-[#ff6b3d]" /> Digital Marketing Agency
        </span>

        <h1 className="dm-up mt-7 text-5xl font-extrabold leading-[1.05] md:text-7xl" style={{ animationDelay: ".1s" }}>
          Get Found. Get Clicks.
          <br />
          <span className="bg-gradient-to-r from-[#ff6b3d] to-[#f15a38] bg-clip-text text-transparent">Get Customers.</span>
        </h1>

        <p className="dm-up mx-auto mt-6 max-w-2xl text-lg text-[color:var(--dm-soft)]" style={{ animationDelay: ".2s" }}>
          We plan, run and optimise SEO, social media and paid campaigns that bring the right people to your business and turn them into paying customers.
        </p>

        <div className="dm-up mt-9 flex flex-wrap justify-center gap-3" style={{ animationDelay: ".3s" }}>
          <Btn>Get a Free Audit →</Btn>
          <Btn ghost href="#digital-work">▶ See Our Results</Btn>
        </div>
      </div>

      {/* DASHBOARD PREVIEW */}
      <div className="dm-up relative mx-auto mt-20 max-w-5xl" style={{ animationDelay: ".45s" }}>
        {chips.map((c) => (
          <span
            key={c.t}
            className={`dm-float absolute z-10 hidden items-center gap-2 rounded-full border border-[color:var(--dm-line)] bg-[color:var(--dm-card)] px-4 py-2 text-xs font-semibold text-[color:var(--dm-text)] shadow-2xl backdrop-blur lg:flex ${c.pos}`}
            style={{ animationDelay: c.delay }}
          >
            <i className={`h-2 w-2 rounded-full ${c.dot}`} />
            {c.t}
          </span>
        ))}

        <div className="grid gap-5 rounded-3xl border border-[color:var(--dm-line)] bg-[color:var(--dm-card)] p-5 text-left shadow-[0_40px_80px_-30px_rgba(0,0,0,.35)] md:grid-cols-[1.6fr_1fr] md:p-7">
          {/* chart */}
          <div className="rounded-2xl bg-[color:var(--dm-bg)] p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-[color:var(--dm-mute)]">Website Performance</p>
                <p className="text-xl font-extrabold">12,480 <span className="text-sm font-semibold text-green-500">▲ 24%</span></p>
              </div>
              <span className="rounded-full bg-[color:var(--dm-chip)] px-3 py-1 text-[11px] text-[color:var(--dm-soft)]">Last 6 months</span>
            </div>

            {/* text color se SVG ki grid/dashed lines theme ke hisaab se badlengi */}
            <svg viewBox="0 0 520 220" className="mt-4 w-full text-[color:var(--dm-text)]">
              <defs>
                <linearGradient id="dmArea" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#ff6b3d" stopOpacity=".45" />
                  <stop offset="1" stopColor="#ff6b3d" stopOpacity="0" />
                </linearGradient>
              </defs>
              {[40, 90, 140, 190].map((y) => (
                <line key={y} x1="0" x2="520" y1={y} y2={y} stroke="currentColor" strokeOpacity=".08" />
              ))}
              <path d="M10 195 C80 190 140 185 200 178 S320 165 400 160 S480 150 510 145" fill="none" stroke="currentColor" strokeOpacity=".25" strokeWidth="2" strokeDasharray="5 6" />
              <path className="dm-area" d="M10 190 C60 180 90 170 130 150 S200 140 240 110 S320 90 360 60 S450 40 510 20 L510 210 L10 210 Z" fill="url(#dmArea)" />
              <path className="dm-draw" pathLength="1" d="M10 190 C60 180 90 170 130 150 S200 140 240 110 S320 90 360 60 S450 40 510 20" fill="none" stroke="#ff6b3d" strokeWidth="3.5" strokeLinecap="round" />
              <circle cx="510" cy="20" r="5" fill="#ff6b3d" />
              <circle className="dm-pulse" cx="510" cy="20" r="5" fill="#ff6b3d" />
            </svg>
            <div className="mt-2 flex justify-between text-[11px] text-[color:var(--dm-mute)]">
              {["Jan", "Feb", "Mar", "Apr", "May", "Jun"].map((m) => <span key={m}>{m}</span>)}
            </div>
          </div>

          {/* KPI tiles */}
          <div className="grid grid-cols-2 gap-3 md:grid-cols-1 lg:grid-cols-2">
            {kpis.map(([n, l, c]) => (
              <div key={l} className="flex flex-col justify-center rounded-2xl border border-[color:var(--dm-line)] bg-[color:var(--dm-bg)] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#ff6b3d]">
                <p className={`text-3xl font-extrabold ${c}`}>{n}</p>
                <p className="mt-1 text-xs text-[color:var(--dm-mute)]">{l}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
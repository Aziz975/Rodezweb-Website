
// import { Link } from "react-router-dom";
// import { Check } from "lucide-react";
// import {
//   motion,
//   useAnimate,
//   useInView,
//   useReducedMotion,
// } from "motion/react";
// import { useEffect, useRef } from "react";

// /* Image sources */
// const HERO_IMG = "";
// const TURTLE_IMG = "/images/Fast-Marketing-Tortoise.png";
// const HAND_IMG = "/images/Rodez-Growth-Hand.png";

// const goals = [
//   "More qualified leads",
//   "More sales opportunities",
//   "Better customer acquisition",
//   "Stronger brand visibility",
//   "Sustainable business growth",
// ];

// /* WhatsApp number */
// const WHATSAPP_NUMBER = "XXXXXXXXXXX";
// const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}`;

// /* ---------- Animation variants ---------- */

// const revealVariants = {
//   hidden: {
//     opacity: 0,
//     y: 35,
//     filter: "blur(6px)",
//   },
//   visible: {
//     opacity: 1,
//     y: 0,
//     filter: "blur(0px)",
//     transition: {
//       duration: 0.75,
//       ease: [0.22, 1, 0.36, 1],
//     },
//   },
// };

// /* ---------- Reusable scroll reveal ---------- */

// function Reveal({
//   children,
//   className = "",
//   delay = 0,
//   amount = 0.18,
// }) {
//   const ref = useRef(null);
//   const isInView = useInView(ref, {
//     once: false,
//     amount,
//   });
//   const shouldReduceMotion = useReducedMotion();

//   const variants = shouldReduceMotion
//     ? {
//         hidden: { opacity: 1, y: 0, filter: "blur(0px)" },
//         visible: { opacity: 1, y: 0, filter: "blur(0px)" },
//       }
//     : revealVariants;

//   return (
//     <motion.div
//       ref={ref}
//       className={className}
//       variants={variants}
//       initial="hidden"
//       animate={isInView ? "visible" : "hidden"}
//       transition={{ delay: shouldReduceMotion ? 0 : delay }}
//     >
//       {children}
//     </motion.div>
//   );
// }

// /* ---------- Letter-by-letter heading reveal ---------- */

// function LetterReveal({
//   lines,
//   className = "",
//   as: Component = motion.h2,
//   amount = 0.35,
// }) {
//   const ref = useRef(null);
//   const isInView = useInView(ref, {
//     once: false,
//     amount,
//   });
//   const shouldReduceMotion = useReducedMotion();

//   const parentVariants = {
//     hidden: {},
//     visible: {
//       transition: {
//         staggerChildren: shouldReduceMotion ? 0 : 0.035,
//         delayChildren: shouldReduceMotion ? 0 : 0.08,
//       },
//     },
//   };

//   const letterVariants = {
//     hidden: {
//       opacity: shouldReduceMotion ? 1 : 0,
//       y: shouldReduceMotion ? 0 : 24,
//       rotateX: shouldReduceMotion ? 0 : -70,
//     },
//     visible: {
//       opacity: 1,
//       y: 0,
//       rotateX: 0,
//       transition: {
//         duration: shouldReduceMotion ? 0 : 0.5,
//         ease: [0.22, 1, 0.36, 1],
//       },
//     },
//   };

//   return (
//     <Component
//       ref={ref}
//       className={className}
//       aria-label={lines.join(" ")}
//       variants={parentVariants}
//       initial="hidden"
//       animate={isInView ? "visible" : "hidden"}
//     >
//       <span aria-hidden="true">
//         {lines.map((line, lineIndex) => (
//           <span
//             key={lineIndex}
//             className="block"
//           >
//             {line.split(" ").map((word, wordIndex) => (
//               <span
//                 key={`${lineIndex}-${wordIndex}`}
//                 className="inline-block whitespace-nowrap"
//               >
//                 {Array.from(word).map((letter, letterIndex) => (
//                   <motion.span
//                     key={`${lineIndex}-${wordIndex}-${letterIndex}`}
//                     className="inline-block"
//                     variants={letterVariants}
//                     style={{ transformOrigin: "bottom" }}
//                   >
//                     {letter}
//                   </motion.span>
//                 ))}

//                 {wordIndex !== line.split(" ").length - 1 && (
//                   <span className="inline-block">{"\u00a0"}</span>
//                 )}
//               </span>
//             ))}
//           </span>
//         ))}
//       </span>
//     </Component>
//   );
// }

// /* ---------- Brand icons ---------- */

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

// /* ---------- Hand flicks the turtle ----------
//    Both images are the same shape (about 1.64 : 1), so equal widths make
//    them the same size. Loop while the scene is on screen:
//    1. hand moves in, 2. index finger flicks the turtle's tail,
//    3. turtle shoots straight left out of the section (speed lines behind it),
//    4. hand pulls back, turtle slides back in, repeat.
//    The contact points are fractions of each image (measured on the pictures):
//    - turtle's tail end:           88% across, 52% down
//    - hand's curled index finger:  56% across, 60% down
// */
// const TURTLE_TAIL = { x: 0.88, y: 0.52 };
// const HAND_FINGER = { x: 0.56, y: 0.6 };

// const wait = (ms) => new Promise((r) => setTimeout(r, ms));

// function FlickScene() {
//   const [scope, animate] = useAnimate();
//   const inView = useInView(scope, { amount: 0.5 });
//   const reduce = useReducedMotion();

//   useEffect(() => {
//     if (!inView || reduce) return;
//     let alive = true;

//     const run = async () => {
//       while (alive) {
//         const root = scope.current;
//         const turtle = root?.querySelector("[data-turtle]");
//         const hand = root?.querySelector("[data-hand]");
//         if (!turtle || !hand) return;

//         // Distance the hand must travel so its finger meets the tail
//         const t = turtle.getBoundingClientRect();
//         const h = hand.getBoundingClientRect();
//         const hitX = t.left + t.width * TURTLE_TAIL.x - (h.left + h.width * HAND_FINGER.x);
//         // How far left the turtle must go to leave the section completely
//         const exitX = -(t.right - root.getBoundingClientRect().left) - window.innerWidth * 0.5;

//         // 1. wind up: hand eases in close to the turtle
//         await animate(hand, { x: hitX * 0.82, rotate: 4 }, { duration: 0.7, ease: [0.22, 1, 0.36, 1] });
//         if (!alive) return;
//         await wait(180);

//         // 2. flick: quick snap forward
//         await animate(hand, { x: hitX, rotate: -10 }, { duration: 0.11, ease: "easeIn" });
//         if (!alive) return;

//         // 3. turtle shoots left, hand recoils
//         animate("[data-speed]", { opacity: [0, 1, 0], scaleX: [0.3, 1.2, 1.5] }, { duration: 0.55, ease: "easeOut" });
//         animate(hand, { x: hitX * 0.6, rotate: 6 }, { duration: 0.35, ease: "easeOut" });
//         animate(turtle, { x: [0, 10] }, { duration: 0.06 }); // tiny squash/kick before launch
//         await animate(turtle, { x: exitX }, { duration: 0.75, ease: [0.55, 0, 0.75, 0] });
//         if (!alive) return;

//         // 4. reset: hand back home, turtle rolls back in from the left
//         animate(hand, { x: 0, rotate: 0 }, { duration: 0.7, ease: [0.22, 1, 0.36, 1] });
//         await wait(500);
//         if (!alive) return;
//         await animate(turtle, { x: [exitX * 0.35, 0], opacity: [0, 1] }, { duration: 0.9, ease: [0.22, 1, 0.36, 1] });
//         await wait(1400);
//       }
//     };

//     run();
//     return () => {
//       alive = false;
//     };
//   }, [inView, reduce, animate, scope]);

//   return (
//     <div
//       ref={scope}
//       className="relative mx-auto flex w-full max-w-5xl items-center justify-center gap-[4%] sm:gap-[6%]"
//     >
//       {/* Turtle (left) */}
//       <div className="relative w-[46%] max-w-[380px]">
//         {/* Speed lines, shown for a moment when the turtle is flicked */}
//         <span
//           data-speed
//           aria-hidden="true"
//           className="pointer-events-none absolute right-[-6%] top-[30%] flex h-[40%] w-[60%] origin-right flex-col justify-around opacity-0"
//         >
//           {[70, 100, 55].map((w, i) => (
//             <span
//               key={i}
//               className="ml-auto block h-[3px] rounded-full bg-gradient-to-l from-[#f15a3a] to-transparent"
//               style={{ width: `${w}%` }}
//             />
//           ))}
//         </span>

//         <img
//           data-turtle
//           src={TURTLE_IMG}
//           alt="Turtle riding a skateboard representing a slow website"
//           className="relative h-auto w-full object-contain will-change-transform"
//         />
//       </div>

//       {/* Hand (right), same size as the turtle; lifted a little so the
//           finger lines up with the tail */}
//       <div className="w-[46%] max-w-[380px]" style={{ transform: `translateY(${(TURTLE_TAIL.y - HAND_FINGER.y) * 100}%)` }}>
//         <img
//           data-hand
//           src={HAND_IMG}
//           alt="Hand flicking the turtle away, representing fast, seamless experiences"
//           className="h-auto w-full origin-[80%_70%] object-contain will-change-transform"
//         />
//       </div>
//     </div>
//   );
// }

// /* ---------- Main component ---------- */

// export default function BeingOnline() {
//   const shouldReduceMotion = useReducedMotion();

//   return (
//     <main
//       className="min-h-screen overflow-hidden bg-[#1e1e1e] text-[#fdfaf9] transition-colors duration-300 light:bg-[#fafafa] light:text-[#1c1c1c]"
//       style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
//     >
//       {/* ---------- Being Online Isn't Enough ---------- */}

//       <section className="px-6 pb-16 pt-4 sm:px-10 md:pb-24">
//         <div className="mx-auto max-w-5xl text-center">
//           <LetterReveal
//             lines={["Being Online Isn't Enough Anymore"]}
//             className="rw-heading text-[#fdfaf9] light:text-[#1c1c1c]"
//             amount={0.3}
//           />

//           <Reveal delay={0.15}>
//             <div
//               className="rw-lead mx-auto mt-5 max-w-4xl space-y-1 text-[#fdfaf9] light:text-[#555555]"
//               style={{
//                 fontSize: "clamp(0.8rem, 0.95vw, 1.05rem)",
//                 lineHeight: 1.7,
//               }}
//             >
//               <p>Your website is often the first impression people have of your business.</p>
//               <p>
//                 A slow, outdated, or confusing website can drive potential customers away before they
//                 even contact you.
//               </p>
//               <p>
//                 Today's customers expect fast loading speeds, seamless experiences, and instant
//                 access to information. Businesses that deliver those experiences earn more trust, more
//                 leads, and more opportunities to grow.
//               </p>
//             </div>
//           </Reveal>
//         </div>

//         {/* Turtle + hand: the hand flicks the turtle off to the left */}
//         <Reveal className="mt-12 md:mt-20" delay={0.1}>
//           <FlickScene />
//         </Reveal>
//       </section>

//       {/* ---------- We Create Growth Opportunities ---------- */}

//       <section className="px-6 pb-32 pt-2 sm:px-10 md:pb-40">
//         <div className="mx-auto max-w-5xl text-center">
//           <LetterReveal
//             lines={[
//               "We Don't Just Run Campaigns.",
//               "We Create Growth Opportunities.",
//             ]}
//             className="rw-heading text-[#fdfaf9] light:text-[#1c1c1c]"
//             amount={0.25}
//           />

//           <Reveal delay={0.12}>
//             <div
//               className="mt-4 space-y-0.5 font-medium text-[#d0d0d0] light:text-[#555555]"
//               style={{
//                 fontSize: "clamp(0.8rem, 0.95vw, 1.05rem)",
//                 lineHeight: 1.7,
//               }}
//             >
//               <p>Clicks, impressions, and followers are important.</p>
//               <p>But they're not the goal.</p>
//               <p>The real goal is:</p>
//             </div>
//           </Reveal>

//           {/* Animated goal items */}

//           <ul className="mx-auto mt-5 flex max-w-4xl flex-wrap items-center justify-center gap-x-5 gap-y-2.5">
//             {goals.map((goal, index) => (
//               <Reveal
//                 key={goal}
//                 delay={index * 0.08}
//                 amount={0.5}
//               >
//                 <motion.li
//                   whileHover={shouldReduceMotion ? {} : { y: -5, scale: 1.045 }}
//                   transition={{ type: "spring", stiffness: 250, damping: 15 }}
//                   className="flex cursor-default items-center gap-1.5 rounded-lg px-2 py-1 font-semibold text-[#fdfaf9] transition-colors duration-300 hover:bg-white/5 light:text-[#1c1c1c] light:hover:bg-black/5"
//                   style={{ fontSize: "clamp(0.75rem, 0.9vw, 1rem)" }}
//                 >
//                   <Check
//                     className="h-3.5 w-3.5 shrink-0 text-[#f15a3a]"
//                     strokeWidth={3}
//                   />
//                   {goal}
//                 </motion.li>
//               </Reveal>
//             ))}
//           </ul>

//           <Reveal delay={0.2}>
//             <p
//               className="mt-5 text-[#d0d0d0] light:text-[#555555]"
//               style={{
//                 fontSize: "clamp(0.75rem, 0.9vw, 1rem)",
//                 lineHeight: 1.7,
//               }}
//             >
//               Every strategy we create is designed to connect marketing efforts with measurable
//               business outcomes.
//             </p>
//           </Reveal>
//         </div>
//       </section>

//       {/* ---------- Floating WhatsApp consultation button ---------- */}

//       {/* <motion.a
//         href={WHATSAPP_LINK}
//         target="_blank"
//         rel="noopener noreferrer"
//         aria-label="Get free consultation on WhatsApp"
//         initial={{ opacity: 0, x: 50 }}
//         animate={{ opacity: 1, x: 0 }}
//         transition={{
//           duration: shouldReduceMotion ? 0 : 0.7,
//           delay: shouldReduceMotion ? 0 : 0.8,
//         }}
//         whileHover={shouldReduceMotion ? {} : { scale: 1.07, y: -4 }}
//         whileTap={shouldReduceMotion ? {} : { scale: 0.96 }}
//         className="fixed bottom-4 right-4 z-50 flex items-center gap-2.5 rounded-full bg-[#25d366] px-4 py-2.5 text-sm font-medium text-white shadow-lg transition-shadow duration-300 hover:shadow-[0_8px_30px_rgba(37,211,102,0.35)] sm:bottom-5 sm:right-6 sm:gap-3 sm:px-5 sm:py-3 sm:text-lg lg:right-9"
//       >
//         <WhatsAppIcon className="h-6 w-6 shrink-0 sm:h-8 sm:w-8" />
//         <span className="whitespace-nowrap">
//           Get Free Consultation for the Project !
//         </span>
//       </motion.a> */}
//     </main>
//   );
// }


import { useEffect, useRef, useState } from "react";

const O = "text-[#ff6b3d]";
const grad = "bg-gradient-to-r from-[#ff6b3d] to-[#f15a38]";

const Eyebrow = ({ children }) => (
  <p className="mb-3 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[color:var(--dm-soft)]">
    <i className="h-1.5 w-1.5 rounded-full bg-[#ff6b3d]" />{children}
  </p>
);

/* true while the section is visible, false once fully out of view (so it replays) */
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

function Counter({ to, run, prefix = "", suffix = "", decimals = 0, duration = 1800 }) {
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
  return <>{prefix}{v.toFixed(decimals)}{suffix}</>;
}

const stats = [
  { to: 240, prefix: "+", suffix: "%", label: "Organic traffic growth", bar: 88, tone: "text-[#ff6b3d]", fill: "bg-[#ff6b3d]" },
  { to: 3.2, suffix: "x", decimals: 1, label: "More qualified leads", bar: 72, tone: "text-sky-500", fill: "bg-sky-400" },
  { to: 38, prefix: "-", suffix: "%", label: "Lower cost per lead", bar: 55, tone: "text-green-500", fill: "bg-green-400" },
  { to: 98, suffix: "%", label: "Client retention", bar: 98, tone: "text-violet-500", fill: "bg-violet-400" },
];

const points = [
  ["Customers search before they buy", "Most buying journeys start with a search or a social scroll."],
  ["Your competitors are already visible", "If they show up first, they get the click and the customer."],
  ["Trust is built on page one", "Strong rankings and reviews make people choose you with confidence."],
];

export default function BeingOnline() {
  const [ref, show] = useInView(0.3);

  return (
    <section ref={ref} className="bg-[color:var(--dm-bg2)] px-6 py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">
        {/* LEFT */}
        <div>
          <Eyebrow>Being online</Eyebrow>
          <h2 className="text-3xl font-extrabold leading-tight md:text-5xl">
            Being Online Isn't Enough. <span className={O}>Being Found Is.</span>
          </h2>
          <p className="mt-5 max-w-lg text-[color:var(--dm-soft)]">
            A website alone doesn't bring customers. Digital marketing puts your business in front of people at the exact moment they are looking for what you offer.
          </p>

          <div className="mt-8 space-y-3">
            {points.map(([t, d], i) => (
              <div
                key={t}
                className={`flex gap-4 rounded-2xl border border-[color:var(--dm-line)] bg-[color:var(--dm-card)] p-4 transition-all duration-700 hover:border-[#ff6b3d] ${
                  show ? "translate-x-0 opacity-100" : "-translate-x-8 opacity-0"
                }`}
                style={{ transitionDelay: show ? `${200 + i * 150}ms` : "0ms" }}
              >
                <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-sm font-bold text-white ${grad}`}>{i + 1}</span>
                <div>
                  <p className="font-bold">{t}</p>
                  <p className="mt-0.5 text-sm text-[color:var(--dm-mute)]">{d}</p>
                </div>
              </div>
            ))}
          </div>

          <a href="/contact" className={`mt-8 inline-flex rounded-full px-7 py-3.5 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-[#ff6b3d]/40 ${grad}`}>
            Find Out How You Rank →
          </a>
        </div>

        {/* RIGHT: count-up stats */}
        <div className="grid grid-cols-2 gap-4">
          {stats.map((s, i) => (
            <div
              key={s.label}
              className={`rounded-3xl border border-[color:var(--dm-line)] bg-[color:var(--dm-card)] p-6 transition-all duration-700 hover:-translate-y-1.5 hover:border-[#ff6b3d] ${
                i % 2 === 1 ? "sm:mt-8" : ""
              } ${show ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"}`}
              style={{ transitionDelay: show ? `${150 + i * 130}ms` : "0ms" }}
            >
              <p className={`text-4xl font-extrabold md:text-5xl ${s.tone}`}>
                <Counter to={s.to} run={show} prefix={s.prefix} suffix={s.suffix} decimals={s.decimals} />
              </p>
              <p className="mt-2 text-sm text-[color:var(--dm-soft)]">{s.label}</p>
              <div className="mt-5 h-1.5 overflow-hidden rounded-full bg-[color:var(--dm-chip)]">
                <div
                  className={`h-full rounded-full ${s.fill} transition-all duration-[1600ms] ease-out`}
                  style={{ width: show ? `${s.bar}%` : "0%", transitionDelay: show ? `${400 + i * 130}ms` : "0ms" }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
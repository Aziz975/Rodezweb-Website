// import React from "react";
// import { TrendingUp, Users, Settings, Target } from "lucide-react";

// // Add your banner image path later
// const STATS_BG_IMAGE = "";

// /* ---------- Shared sizing ---------- */
// const SIDE_SPACE = "px-5 sm:px-8 lg:px-[7.5%]";
// const WRAP = "mx-auto max-w-[1700px]";

// const headingStyle = {
//   fontSize: "clamp(1.9rem, 3.6vw, 4.25rem)",
//   letterSpacing: "-0.03em",
// };

// const bodyStyle = {
//   fontSize: "clamp(0.9rem, 1.05vw, 1.25rem)",
//   lineHeight: 1.7,
//   letterSpacing: "-0.02em",
// };

// const smallStyle = {
//   fontSize: "clamp(0.8rem, 0.95vw, 1.1rem)",
//   lineHeight: 1.6,
//   letterSpacing: "-0.02em",
// };

// const cardTitleStyle = {
//   fontSize: "clamp(1.05rem, 1.35vw, 1.6rem)",
//   letterSpacing: "-0.02em",
// };

// const stats = [
//   {
//     value: "1,000+",
//     label: "Hours Saved Through Automation",
//   },
//   {
//     value: "+160%",
//     label: "Increase in Customer Engagement",
//   },
//   {
//     value: "99%",
//     label: "Smartphone Usage Among Internet Users",
//   },
// ];

// const benefits = [
//   {
//     Icon: TrendingUp,
//     title: "Generate More Revenue",
//     description: "Open new sales channels and increase customer lifetime value.",
//     color: "bg-[#29264b] text-[#7774ff]",
//   },
//   {
//     Icon: Users,
//     title: "Improve Customer Loyalty",
//     description: "Stay connected with customers long after the first purchase.",
//     color: "bg-[#3a2525] text-[#F45132]",
//   },
//   {
//     Icon: Settings,
//     title: "Automate Operations",
//     description: "Reduce repetitive tasks and free up valuable resources.",
//     color: "bg-[#223b3a] text-[#2dd4bf]",
//   },
//   {
//     Icon: Target,
//     title: "Scale Efficiently",
//     description: "Build systems that support growth without adding complexity.",
//     color: "bg-[#3a2231] text-[#ec4899]",
//   },
// ];

// export default function AppBusinessImpact() {
//   return (
//     <section
//       className={`w-full bg-[#1c1c1c] ${SIDE_SPACE} py-14 font-['Plus_Jakarta_Sans',system-ui,sans-serif] text-[#fdfaf9] transition-colors duration-300 light:bg-[#fafafa] light:text-[#1c1c1c] sm:py-16 lg:py-24`}
//     >
//       <div className={WRAP}>
//         {/* ================= STATS BANNER ================= */}
//         <div className="relative overflow-hidden rounded-md bg-gradient-to-r from-[#173653] via-[#172d48] to-[#102043]">
//           {/* Background image */}
//           {STATS_BG_IMAGE && (
//             <img
//               src={STATS_BG_IMAGE}
//               alt="Abstract technology background"
//               className="absolute inset-0 h-full w-full object-cover"
//               loading="lazy"
//             />
//           )}

//           {/* Image overlay */}
//           <div className="absolute inset-0 bg-gradient-to-r from-[#173653]/80 via-[#101c35]/65 to-[#101f45]/90" />

//           {/* Stats content */}
//           <div className="relative z-10 grid grid-cols-1 gap-8 px-6 py-9 sm:grid-cols-2 lg:grid-cols-4 lg:items-center lg:gap-6 lg:px-10 lg:py-10">
//             {stats.map((stat) => (
//               <div key={stat.value} className="text-center">
//                 <h3
//                   className="font-bold leading-none text-white"
//                   style={{
//                     fontSize: "clamp(2.5rem, 3.9vw, 4.75rem)",
//                     letterSpacing: "-0.03em",
//                   }}
//                 >
//                   {stat.value}
//                 </h3>

//                 <p
//                   className="mx-auto mt-3 max-w-[260px] font-semibold text-white/90"
//                   style={{
//                     fontSize: "clamp(0.75rem, 0.9vw, 1.05rem)",
//                     lineHeight: 1.45,
//                   }}
//                 >
//                   {stat.label}
//                 </p>
//               </div>
//             ))}

//             {/* Stat 4 (heading) */}
//             <div className="flex items-center justify-center text-center sm:col-span-2 lg:col-span-1 lg:justify-start lg:text-left">
//               <h3
//                 className="max-w-[340px] font-bold leading-tight text-white"
//                 style={{
//                   fontSize: "clamp(1.25rem, 1.7vw, 2.1rem)",
//                   letterSpacing: "-0.03em",
//                 }}
//               >
//                 The Impact Of Mobile-First Experiences
//               </h3>
//             </div>
//           </div>
//         </div>

//         {/* ================= SECTION HEADING ================= */}
//         <div className="mx-auto mt-16 max-w-[1200px] text-center sm:mt-20 lg:mt-28">
//           <h2 className="font-bold leading-[1.1]" style={headingStyle}>
//             What Can A Custom Application Do For Your Business?
//           </h2>

//           <p
//             className="mx-auto mt-5 max-w-[900px] text-[#fdfaf9] light:text-[#555555]"
//             style={bodyStyle}
//           >
//             A great app isn&apos;t just installed. It&apos;s used, loved, and
//             remembered. We build applications that solve real problems and create
//             real business impact.
//           </p>
//         </div>

//         {/* ================= BENEFITS GRID ================= */}
//         <div className="mt-12 grid grid-cols-1 gap-10 sm:grid-cols-2 sm:gap-8 lg:mt-16 lg:grid-cols-4 lg:gap-10">
//           {benefits.map(({ Icon, title, description, color }) => (
//             <div
//               key={title}
//               className="group flex flex-col items-center text-center"
//             >
//               {/* Icon circle */}
//               <div
//                 className={`mb-5 flex h-12 w-12 items-center justify-center rounded-full transition-transform duration-300 group-hover:-translate-y-1 sm:h-14 sm:w-14 lg:h-16 lg:w-16 ${color}`}
//               >
//                 <Icon className="h-5 w-5 lg:h-6 lg:w-6" strokeWidth={1.7} />
//               </div>

//               {/* Title */}
//               <h3
//                 className="font-semibold leading-tight text-[#fdfaf9] light:text-[#1c1c1c]"
//                 style={cardTitleStyle}
//               >
//                 {title}
//               </h3>

//               {/* Description */}
//               <p
//                 className="mt-3 max-w-[320px] text-gray-300 light:text-[#666666]"
//                 style={smallStyle}
//               >
//                 {description}
//               </p>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }





// import React, { useState, useEffect, useRef } from "react";
// import { TrendingUp, Users, Settings, Target } from "lucide-react";

// // Add your banner image path later
// const STATS_BG_IMAGE = "";

// /* ---------- Shared sizing ---------- */
// const SIDE_SPACE = "px-5 sm:px-8 lg:px-[7.5%]";
// const WRAP = "mx-auto max-w-[1700px]";

// const headingStyle = {
//   fontSize: "clamp(1.9rem, 3.6vw, 4.25rem)",
//   letterSpacing: "-0.03em",
// };

// const bodyStyle = {
//   fontSize: "clamp(0.9rem, 1.05vw, 1.25rem)",
//   lineHeight: 1.7,
//   letterSpacing: "-0.02em",
// };

// const smallStyle = {
//   fontSize: "clamp(0.8rem, 0.95vw, 1.1rem)",
//   lineHeight: 1.6,
//   letterSpacing: "-0.02em",
// };

// const cardTitleStyle = {
//   fontSize: "clamp(1.05rem, 1.35vw, 1.6rem)",
//   letterSpacing: "-0.02em",
// };

// const stats = [
//   {
//     value: "1,000+",
//     label: "Hours Saved Through Automation",
//   },
//   {
//     value: "+160%",
//     label: "Increase in Customer Engagement",
//   },
//   {
//     value: "99%",
//     label: "Smartphone Usage Among Internet Users",
//   },
// ];

// const benefits = [
//   {
//     Icon: TrendingUp,
//     title: "Generate More Revenue",
//     description: "Open new sales channels and increase customer lifetime value.",
//     color: "bg-[#29264b] text-[#7774ff]",
//   },
//   {
//     Icon: Users,
//     title: "Improve Customer Loyalty",
//     description: "Stay connected with customers long after the first purchase.",
//     color: "bg-[#3a2525] text-[#F45132]",
//   },
//   {
//     Icon: Settings,
//     title: "Automate Operations",
//     description: "Reduce repetitive tasks and free up valuable resources.",
//     color: "bg-[#223b3a] text-[#2dd4bf]",
//   },
//   {
//     Icon: Target,
//     title: "Scale Efficiently",
//     description: "Build systems that support growth without adding complexity.",
//     color: "bg-[#3a2231] text-[#ec4899]",
//   },
// ];

// /* ---------- Count-up: 0 -> number, starts when it scrolls into view ----------
//    Works with values like "1,000+", "+160%", "99%" (keeps the + / % and commas). */
// function CountUp({ value, duration = 2000 }) {
//   const match = value.match(/^(\D*)([\d,]+)(\D*)$/);
//   const prefix = match ? match[1] : "";
//   const target = match ? parseInt(match[2].replace(/,/g, ""), 10) : 0;
//   const suffix = match ? match[3] : "";

//   const [count, setCount] = useState(0);
//   const [started, setStarted] = useState(false);
//   const ref = useRef(null);

//   // 1) wait until the number is visible on screen
//   useEffect(() => {
//     const el = ref.current;
//     if (!el) return;
//     if (!("IntersectionObserver" in window)) {
//       setStarted(true); // old browser fallback
//       return;
//     }
//     const observer = new IntersectionObserver(
//       ([entry]) => {
//         if (entry.isIntersecting) {
//           setStarted(true);
//           observer.disconnect(); // run only once per page load
//         }
//       },
//       { threshold: 0.4 }
//     );
//     observer.observe(el);
//     return () => observer.disconnect();
//   }, []);

//   // 2) run the 0 -> target animation once it is visible
//   useEffect(() => {
//     if (!started) return;

//     // users who prefer no motion see the final number directly
//     if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
//       setCount(target);
//       return;
//     }

//     let startTime = null;
//     let frameId;

//     const step = (timestamp) => {
//       if (!startTime) startTime = timestamp;
//       const progress = Math.min((timestamp - startTime) / duration, 1);
//       const eased = 1 - Math.pow(1 - progress, 3); // fast at first, slows near the end
//       setCount(Math.floor(eased * target));
//       if (progress < 1) frameId = requestAnimationFrame(step);
//     };

//     frameId = requestAnimationFrame(step);
//     return () => cancelAnimationFrame(frameId);
//   }, [started, target, duration]);

//   return (
//     <span ref={ref}>
//       {prefix}
//       {count.toLocaleString("en-US")}
//       {suffix}
//     </span>
//   );
// }

// export default function AppBusinessImpact() {
//   return (
//     <section
//       className={`w-full bg-[#1c1c1c] ${SIDE_SPACE} py-14 font-['Plus_Jakarta_Sans',system-ui,sans-serif] text-[#fdfaf9] transition-colors duration-300 light:bg-[#fafafa] light:text-[#1c1c1c] sm:py-16 lg:py-24`}
//     >
//       <div className={WRAP}>
//         {/* ================= STATS BANNER ================= */}
//         <div className="relative overflow-hidden rounded-md bg-gradient-to-r from-[#173653] via-[#172d48] to-[#102043]">
//           {/* Background image */}
//           {STATS_BG_IMAGE && (
//             <img
//               src={STATS_BG_IMAGE}
//               alt="Abstract technology background"
//               className="absolute inset-0 h-full w-full object-cover"
//               loading="lazy"
//             />
//           )}

//           {/* Image overlay */}
//           <div className="absolute inset-0 bg-gradient-to-r from-[#173653]/80 via-[#101c35]/65 to-[#101f45]/90" />

//           {/* Stats content */}
//           <div className="relative z-10 grid grid-cols-1 gap-8 px-6 py-9 sm:grid-cols-2 lg:grid-cols-4 lg:items-center lg:gap-6 lg:px-10 lg:py-10">
//             {stats.map((stat) => (
//               <div key={stat.value} className="text-center">
//                 <h3
//                   className="font-bold leading-none text-white tabular-nums"
//                   style={{
//                     fontSize: "clamp(2.5rem, 3.9vw, 4.75rem)",
//                     letterSpacing: "-0.03em",
//                   }}
//                 >
//                   <CountUp value={stat.value} />
//                 </h3>

//                 <p
//                   className="mx-auto mt-3 max-w-[260px] font-semibold text-white/90"
//                   style={{
//                     fontSize: "clamp(0.75rem, 0.9vw, 1.05rem)",
//                     lineHeight: 1.45,
//                   }}
//                 >
//                   {stat.label}
//                 </p>
//               </div>
//             ))}

//             {/* Stat 4 (heading) */}
//             <div className="flex items-center justify-center text-center sm:col-span-2 lg:col-span-1 lg:justify-start lg:text-left">
//               <h3
//                 className="max-w-[340px] font-bold leading-tight text-white"
//                 style={{
//                   fontSize: "clamp(1.25rem, 1.7vw, 2.1rem)",
//                   letterSpacing: "-0.03em",
//                 }}
//               >
//                 The Impact Of Mobile-First Experiences
//               </h3>
//             </div>
//           </div>
//         </div>

//         {/* ================= SECTION HEADING ================= */}
//         <div className="mx-auto mt-16 max-w-[1200px] text-center sm:mt-20 lg:mt-28">
//           <h2 className="font-bold leading-[1.1]" style={headingStyle}>
//             What Can A Custom Application Do For Your Business?
//           </h2>

//           <p
//             className="mx-auto mt-5 max-w-[900px] text-[#fdfaf9] light:text-[#555555]"
//             style={bodyStyle}
//           >
//             A great app isn&apos;t just installed. It&apos;s used, loved, and
//             remembered. We build applications that solve real problems and create
//             real business impact.
//           </p>
//         </div>

//         {/* ================= BENEFITS GRID ================= */}
//         <div className="mt-12 grid grid-cols-1 gap-10 sm:grid-cols-2 sm:gap-8 lg:mt-16 lg:grid-cols-4 lg:gap-10">
//           {benefits.map(({ Icon, title, description, color }) => (
//             <div
//               key={title}
//               className="group flex flex-col items-center text-center"
//             >
//               {/* Icon circle */}
//               <div
//                 className={`mb-5 flex h-12 w-12 items-center justify-center rounded-full transition-transform duration-300 group-hover:-translate-y-1 sm:h-14 sm:w-14 lg:h-16 lg:w-16 ${color}`}
//               >
//                 <Icon className="h-5 w-5 lg:h-6 lg:w-6" strokeWidth={1.7} />
//               </div>

//               {/* Title */}
//               <h3
//                 className="font-semibold leading-tight text-[#fdfaf9] light:text-[#1c1c1c]"
//                 style={cardTitleStyle}
//               >
//                 {title}
//               </h3>

//               {/* Description */}
//               <p
//                 className="mt-3 max-w-[320px] text-gray-300 light:text-[#666666]"
//                 style={smallStyle}
//               >
//                 {description}
//               </p>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }


// new

// import React, { useState, useEffect, useRef } from "react";
// import { Banknote, User, Bot, Box } from "lucide-react";

// // Add your banner image path later
// const STATS_BG_IMAGE = "/images/shopify-banner.png"; // TODO: put the abstract banner image from the live page here

// /* ---------- Shared sizing ---------- */
// const SIDE_SPACE = "px-5 sm:px-8 lg:px-[7.5%]";
// const WRAP = "mx-auto max-w-[1700px]";

// const headingStyle = {
//   fontSize: "clamp(1.9rem, 3.6vw, 4.25rem)",
//   letterSpacing: "-0.03em",
// };

// const bodyStyle = {
//   fontSize: "clamp(0.9rem, 1.05vw, 1.25rem)",
//   lineHeight: 1.7,
//   letterSpacing: "-0.02em",
// };

// const smallStyle = {
//   fontSize: "clamp(0.8rem, 0.95vw, 1.1rem)",
//   lineHeight: 1.6,
//   letterSpacing: "-0.02em",
// };

// const cardTitleStyle = {
//   fontSize: "clamp(1.05rem, 1.35vw, 1.6rem)",
//   letterSpacing: "-0.02em",
// };

// const stats = [
//   {
//     value: "+1,000",
//     label: "Hours Saved Through Automation",
//   },
//   {
//     value: "+160%",
//     label: "Increase In Customer Engagement",
//   },
//   {
//     value: "99%",
//     label: "Smartphone Usage Among Internet Users",
//   },
// ];

// const benefits = [
//   {
//     Icon: Banknote,
//     title: "Generate More Revenue",
//     description: "Open new sales channels and increase customer lifetime value.",
//     color: "bg-[#29264b] text-[#7774ff]",
//   },
//   {
//     Icon: User,
//     title: "Improve Customer Loyalty",
//     description: "Stay connected with customers long after the first purchase.",
//     color: "bg-[#3a2525] text-[#F45132]",
//   },
//   {
//     Icon: Bot,
//     title: "Automate Operations",
//     description: "Reduce repetitive tasks and free up valuable resources.",
//     color: "bg-[#223b3a] text-[#2dd4bf]",
//   },
//   {
//     Icon: Box,
//     title: "Scale Efficiently",
//     description: "Build systems that support growth without adding complexity.",
//     color: "bg-[#3a2231] text-[#ec4899]",
//   },
// ];

// /* ---------- Count-up: 0 -> number, starts when it scrolls into view ----------
//    Works with values like "1,000+", "+160%", "99%" (keeps the + / % and commas). */
// function CountUp({ value, duration = 2000 }) {
//   const match = value.match(/^(\D*)([\d,]+)(\D*)$/);
//   const prefix = match ? match[1] : "";
//   const target = match ? parseInt(match[2].replace(/,/g, ""), 10) : 0;
//   const suffix = match ? match[3] : "";

//   const [count, setCount] = useState(0);
//   const [started, setStarted] = useState(false);
//   const ref = useRef(null);

//   // 1) wait until the number is visible on screen
//   useEffect(() => {
//     const el = ref.current;
//     if (!el) return;
//     if (!("IntersectionObserver" in window)) {
//       setStarted(true); // old browser fallback
//       return;
//     }
//     const observer = new IntersectionObserver(
//       ([entry]) => {
//         if (entry.isIntersecting) {
//           setStarted(true);
//           observer.disconnect(); // run only once per page load
//         }
//       },
//       { threshold: 0.4 }
//     );
//     observer.observe(el);
//     return () => observer.disconnect();
//   }, []);

//   // 2) run the 0 -> target animation once it is visible
//   useEffect(() => {
//     if (!started) return;

//     // users who prefer no motion see the final number directly
//     if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
//       setCount(target);
//       return;
//     }

//     let startTime = null;
//     let frameId;

//     const step = (timestamp) => {
//       if (!startTime) startTime = timestamp;
//       const progress = Math.min((timestamp - startTime) / duration, 1);
//       const eased = 1 - Math.pow(1 - progress, 3); // fast at first, slows near the end
//       setCount(Math.floor(eased * target));
//       if (progress < 1) frameId = requestAnimationFrame(step);
//     };

//     frameId = requestAnimationFrame(step);
//     return () => cancelAnimationFrame(frameId);
//   }, [started, target, duration]);

//   return (
//     <span ref={ref}>
//       {prefix}
//       {count.toLocaleString("en-US")}
//       {suffix}
//     </span>
//   );
// }

// export default function AppBusinessImpact() {
//   return (
//     <section
//       className={`w-full bg-[#1c1c1c] ${SIDE_SPACE} py-14 font-['Plus_Jakarta_Sans',system-ui,sans-serif] text-[#fdfaf9] transition-colors duration-300 light:bg-[#fafafa] light:text-[#1c1c1c] sm:py-16 lg:py-24`}
//     >
//       <div className={WRAP}>
//         {/* ================= STATS BANNER ================= */}
//         <div className="relative overflow-hidden rounded-[20px] bg-gradient-to-r from-[#173653] via-[#172d48] to-[#102043]">
//           {/* Background image */}
//           {STATS_BG_IMAGE && (
//             <img
//               src={STATS_BG_IMAGE}
//               alt=""
//               aria-hidden="true"
//               className="absolute inset-0 h-full w-full object-cover"
//               loading="lazy"
//             />
//           )}

//           {/* Image overlay */}
//           <div className="absolute inset-0 bg-gradient-to-r from-[#173653]/55 via-[#101c35]/25 to-[#101f45]/60" />

//           {/* Stats content */}
//           <div className="relative z-10 grid grid-cols-1 gap-8 px-6 py-9 sm:grid-cols-2 lg:grid-cols-4 lg:items-center lg:gap-6 lg:px-10 lg:py-10">
//             {stats.map((stat) => (
//               <div key={stat.value} className="text-center">
//                 <h3
//                   className="font-bold leading-none text-white tabular-nums"
//                   style={{
//                     fontSize: "clamp(2.5rem, 4.6vw, 5.5rem)",
//                     letterSpacing: "-0.03em",
//                   }}
//                 >
//                   <CountUp value={stat.value} />
//                 </h3>

//                 <p
//                   className="mx-auto mt-3 max-w-[260px] font-semibold text-white/90"
//                   style={{
//                     fontSize: "clamp(0.75rem, 0.9vw, 1.05rem)",
//                     lineHeight: 1.45,
//                   }}
//                 >
//                   {stat.label}
//                 </p>
//               </div>
//             ))}

//             {/* Stat 4 (heading) */}
//             <div className="flex items-center justify-center text-center sm:col-span-2 lg:col-span-1 lg:justify-start lg:text-left">
//               <h3
//                 className="rw-subheading max-w-[340px] text-white"
//                 style={{
//                   fontSize: "clamp(1.25rem, 1.7vw, 2.1rem)",
//                   letterSpacing: "-0.03em",
//                 }}
//               >
//                 The Impact Of Mobile-First Experiences
//               </h3>
//             </div>
//           </div>
//         </div>

//         {/* ================= SECTION HEADING ================= */}
//         <div className="mx-auto mt-16 max-w-[1200px] text-center sm:mt-20 lg:mt-28">
//           <h2 className="rw-heading" style={headingStyle}>
//             What Can A Custom Application Do For Your Business?
//           </h2>

//           <p
//             className="rw-lead mx-auto mt-5 max-w-[900px] text-[#fdfaf9] light:text-[#555555]"
//             style={bodyStyle}
//           >
//             A great app isn&apos;t just installed. It&apos;s used, loved, and
//             remembered. We build applications that solve real problems and create
//             real business impact.
//           </p>
//         </div>

//         {/* ================= BENEFITS GRID ================= */}
//         <div className="mt-12 grid grid-cols-1 gap-10 sm:grid-cols-2 sm:gap-8 lg:mt-16 lg:grid-cols-4 lg:gap-10">
//           {benefits.map(({ Icon, title, description, color }) => (
//             <div
//               key={title}
//               className="group flex flex-col items-center text-center"
//             >
//               {/* Icon circle */}
//               <div
//                 className={`mb-5 flex h-12 w-12 items-center justify-center rounded-full transition-transform duration-300 group-hover:-translate-y-1 sm:h-14 sm:w-14 lg:h-16 lg:w-16 ${color}`}
//               >
//                 <Icon className="h-5 w-5 lg:h-6 lg:w-6" strokeWidth={1.7} />
//               </div>

//               {/* Title */}
//               <h3
//                 className="rw-card-title text-[#fdfaf9] light:text-[#1c1c1c]"
//                 style={cardTitleStyle}
//               >
//                 {title}
//               </h3>

//               {/* Description */}
//               <p
//                 className="rw-text mt-3 max-w-[320px] text-gray-300 light:text-[#666666]"
//                 style={smallStyle}
//               >
//                 {description}
//               </p>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }


// latest
const O = "text-[#ff6b3d]";

const Eyebrow = ({ children, center }) => (
  <p className={`mb-3 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[color:var(--ap-soft)] ${center ? "justify-center" : ""}`}>
    <i className="h-1.5 w-1.5 rounded-full bg-[#ff6b3d]" />{children}
  </p>
);

const Title = ({ a, b, c }) => (
  <h2 className="text-3xl font-extrabold leading-tight md:text-5xl">{a} <span className={O}>{b}</span> {c}</h2>
);

/* ---------- ICONS (inline SVG, no library needed) ---------- */
const Line = ({ children }) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    {children}
  </svg>
);

const AndroidIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
    <path d="M6 18c0 .6.4 1 1 1h1v3.5c0 .8.7 1.5 1.5 1.5S11 23.300 11 22.500V19h2v3.500c0 .8.7 1.500 1.500 1.500s1.500-.7 1.500-1.500V19h1c.6 0 1-.4 1-1V8H6v10zM3.500 8C2.700 8 2 8.700 2 9.500v7c0 .8.7 1.500 1.500 1.500S5 17.300 5 16.500v-7C5 8.700 4.300 8 3.500 8zm17 0c-.8 0-1.500.7-1.500 1.500v7c0 .8.7 1.500 1.500 1.500s1.500-.7 1.500-1.500v-7c0-.8-.7-1.500-1.500-1.500zM15.500 2.200l1.300-1.300c.2-.2.2-.5 0-.7s-.5-.2-.7 0L14.600 1.700C13.800 1.300 12.900 1 12 1s-1.800.3-2.600.7L7.900.2c-.2-.2-.5-.2-.7 0s-.2.5 0 .7l1.300 1.300C7.100 3.200 6 4.900 6 7h12c0-2.100-1.100-3.800-2.500-4.800zM10 5H9V4h1v1zm5 0h-1V4h1v1z" />
  </svg>
);

const AppleIcon = () => (
  <svg width="22" height="24" viewBox="0 0 24 28" fill="currentColor">
    <path d="M17 14.800c0-2.400 2-3.500 2-3.600-1.100-1.600-2.800-1.800-3.400-1.800-1.400-.1-2.800.8-3.500.8s-1.800-.8-3-.8c-1.500 0-2.900.9-3.700 2.200-1.600 2.800-.4 6.800 1.100 9 .8 1.100 1.600 2.300 2.800 2.300 1.100 0 1.500-.7 2.900-.7s1.700.7 2.900.7 2-1.100 2.700-2.200c.9-1.300 1.200-2.500 1.200-2.600 0 0-2.900-1.100-3-4.300zM14.700 7.700c.6-.8 1-1.800.9-2.900-.9 0-2 .6-2.600 1.400-.6.700-1.100 1.800-.9 2.800 1 .1 2-.5 2.600-1.300z" />
  </svg>
);

const CrossIcon = () => (
  <Line>
    <path d="M18 8V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h8" />
    <path d="M10 19v-3.960 3.150" />
    <path d="M7 19h5" />
    <rect x="16" y="12" width="6" height="10" rx="2" />
  </Line>
);

const ServerIcon = () => (
  <Line>
    <rect x="2" y="2" width="20" height="8" rx="2" />
    <rect x="2" y="14" width="20" height="8" rx="2" />
    <line x1="6" y1="6" x2="6.01" y2="6" />
    <line x1="6" y1="18" x2="6.01" y2="18" />
  </Line>
);

const DesignIcon = () => (
  <Line>
    <path d="m12 19 7-7 3 3-7 7-3-3z" />
    <path d="m18 13-1.5-7.5L2 2l3.5 14.5L13 18l5-5z" />
    <path d="m2 2 7.586 7.586" />
    <circle cx="11" cy="11" r="2" />
  </Line>
);

const RocketIcon = () => (
  <Line>
    <path d="M4.500 16.500c-1.500 1.260-2 5-2 5s3.740-.5 5-2c.710-.840.700-2.130-.090-2.910a2.180 2.180 0 0 0-2.910-.090z" />
    <path d="m12 15-3-3a22 22 0 0 1 2-3.950A12.880 12.880 0 0 1 22 2c0 2.720-.780 7.500-6 11a22.350 22.350 0 0 1-4 2z" />
    <path d="M9 12H4s.550-3.030 2-4c1.620-1.080 5 0 5 0" />
    <path d="M12 15v5s3.030-.550 4-2c1.080-1.620 0-5 0-5" />
  </Line>
);

/* ---------- DATA ----------
   Each card has its own hover colours, matching its icon.
   (Full class names are written out so Tailwind can find them.) */
const services = [
  {
    n: "01", t: "Android Apps", d: "Fast, reliable native apps for the Google Play Store, built for every screen size.",
    tags: ["Kotlin", "Material", "Play Store"], icon: <AndroidIcon />,
    iconBg: "from-green-500 to-emerald-600",
    card: "hover:border-green-500 hover:shadow-[0_0_0_1px_rgba(34,197,94,0.6),0_20px_40px_-15px_rgba(34,197,94,0.4)]",
    title: "group-hover:text-green-400", num: "group-hover:text-green-500/25", tag: "group-hover:bg-green-500/10",
  },
  {
    n: "02", t: "iOS Apps", d: "Polished iPhone and iPad apps that follow Apple guidelines and pass review smoothly.",
    tags: ["Swift", "TestFlight", "App Store"], icon: <AppleIcon />,
    iconBg: "from-slate-500 to-slate-700",
    card: "hover:border-slate-400 hover:shadow-[0_0_0_1px_rgba(148,163,184,0.6),0_20px_40px_-15px_rgba(148,163,184,0.35)]",
    title: "group-hover:text-slate-300", num: "group-hover:text-slate-400/25", tag: "group-hover:bg-slate-400/10",
  },
  {
    n: "03", t: "Cross-Platform Apps", d: "One codebase for Android and iOS to launch faster and keep costs down.",
    tags: ["React Native", "Flutter", "Expo"], icon: <CrossIcon />,
    iconBg: "from-sky-500 to-blue-600",
    card: "hover:border-sky-500 hover:shadow-[0_0_0_1px_rgba(14,165,233,0.6),0_20px_40px_-15px_rgba(14,165,233,0.4)]",
    title: "group-hover:text-sky-400", num: "group-hover:text-sky-500/25", tag: "group-hover:bg-sky-500/10",
  },
  {
    n: "04", t: "Backend & APIs", d: "Secure, scalable servers, databases and admin panels that power your app.",
    tags: ["Node.js", "MySQL", "REST"], icon: <ServerIcon />,
    iconBg: "from-violet-500 to-purple-600",
    card: "hover:border-violet-500 hover:shadow-[0_0_0_1px_rgba(139,92,246,0.6),0_20px_40px_-15px_rgba(139,92,246,0.4)]",
    title: "group-hover:text-violet-400", num: "group-hover:text-violet-500/25", tag: "group-hover:bg-violet-500/10",
  },
  {
    n: "05", t: "App UI/UX Design", d: "Clean interfaces and smooth user flows that people enjoy using every day.",
    tags: ["Figma", "Prototype", "UX"], icon: <DesignIcon />,
    iconBg: "from-pink-500 to-fuchsia-600",
    card: "hover:border-pink-500 hover:shadow-[0_0_0_1px_rgba(236,72,153,0.6),0_20px_40px_-15px_rgba(236,72,153,0.4)]",
    title: "group-hover:text-pink-400", num: "group-hover:text-pink-500/25", tag: "group-hover:bg-pink-500/10",
  },
  {
    n: "06", t: "Publishing & Support", d: "Store publishing, monitoring, updates and ongoing maintenance after launch.",
    tags: ["Release", "CI/CD", "24/7"], icon: <RocketIcon />,
    iconBg: "from-orange-500 to-red-500",
    card: "hover:border-orange-500 hover:shadow-[0_0_0_1px_rgba(249,115,22,0.6),0_20px_40px_-15px_rgba(249,115,22,0.4)]",
    title: "group-hover:text-orange-400", num: "group-hover:text-orange-500/25", tag: "group-hover:bg-orange-500/10",
  },
];

const band = [["50+", "Apps Delivered"], ["8+", "Years of Experience"], ["60+", "Happy Clients"], ["24/7", "Support & Maintenance"]];

export default function AppBusinessImpact() {
  return (
    <>
      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div data-reveal="left">
            <Eyebrow>What we build</Eyebrow>
            <Title a="App Solutions Built" b="Around Your" c="Goals" />
          </div>
          <p data-reveal="right" className="max-w-sm text-sm text-[color:var(--ap-soft)]">
            From a single-purpose app to a complex multi-user platform, we engineer experiences that look sharp and perform even better.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <div
              key={s.n}
              data-reveal
              style={{ "--reveal-delay": `${0 + i * 0.08}s` }}
              className={`group relative cursor-pointer rounded-2xl border border-[color:var(--ap-line)] bg-[color:var(--ap-card)] p-7 transition-all duration-300 ease-out hover:-translate-y-1.5 ${s.card}`}
            >
              <span className={`absolute right-6 top-4 text-5xl font-extrabold text-[color:var(--ap-line)] transition-colors duration-300 ${s.num}`}>{s.n}</span>

              <div className={`mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br text-white shadow-lg transition-transform duration-300 group-hover:-rotate-3 group-hover:scale-110 ${s.iconBg}`}>
                {s.icon}
              </div>

              <h3 className={`text-lg font-bold transition-colors duration-300 ${s.title}`}>{s.t}</h3>
              <p className="mt-2 text-sm text-[color:var(--ap-soft)]">{s.d}</p>

              <div className="mt-5 flex flex-wrap gap-2">
                {s.tags.map((t) => (
                  <span
                    key={t}
                    className={`rounded-full bg-[color:var(--ap-chip)] px-3 py-1 text-[10px] text-[color:var(--ap-soft)] transition-colors duration-300 group-hover:text-[color:var(--ap-text)] ${s.tag}`}
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-gradient-to-r from-[#ff7a45] to-[#f15a38] px-6 py-14 text-white">
        <div className="mx-auto grid max-w-5xl grid-cols-2 gap-8 md:grid-cols-4 md:divide-x md:divide-white/30">
          {band.map(([n, l], i) => (
            <div key={l} data-reveal="zoom" style={{ "--reveal-delay": `${0 + i * 0.12}s` }} className="text-center transition-transform duration-300 hover:scale-110">
              <p className="text-4xl font-extrabold md:text-5xl">{n}</p>
              <p className="mt-1 text-xs text-white/90">{l}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
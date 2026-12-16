
// import React from "react";

// const PhoneShowcase = () => {
//   return (
//     <section className="flex min-h-screen w-full items-center justify-center overflow-hidden bg-[#1c1c1c] px-4 py-16 transition-colors duration-300 light:bg-[#fafafa]">
//       <div className="relative flex h-[clamp(420px,45vw,600px)] w-full max-w-[700px] items-start justify-center">

//         {/* Left phone */}
//         <div className="absolute left-[2%] top-0 w-[27%] -rotate-[8deg] origin-bottom">
//           <img
//             src="/images/Left-Rodez-Phone.png"
//             alt="App development phone mockup left"
//             className="h-auto w-full object-contain drop-shadow-2xl"
//           />
//         </div>

//         {/* Center phone */}
//         <div className="absolute left-1/2 top-[24%] z-10 w-[40%] -translate-x-1/2">
//           <img
//             src="/images/Mid-Rodez-Phone.png"
//             alt="Building the future phone mockup center"
//             className="h-auto w-full object-contain drop-shadow-2xl"
//           />
//         </div>

//         {/* Right phone */}
//         <div className="absolute right-[2%] top-[-1%] w-[29%] rotate-[6deg] origin-bottom">
//           <img
//             src="/images/Right-Rodez-Phone.png"
//             alt="App development phone mockup right"
//             className="h-auto w-full object-contain drop-shadow-2xl"
//           />
//         </div>

//       </div>
//     </section>
//   );
// };

// export default PhoneShowcase;


// new
// import { useEffect, useRef, useState } from "react";
// import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";

// export default function PhonesShowcase() {
//   const sectionRef = useRef(null);
//   // Very old browsers without IntersectionObserver: show the phones straight away
//   const [show, setShow] = useState(() => !("IntersectionObserver" in window));

//   // start the animation when the section scrolls into view (runs once)
//   useEffect(() => {
//     const el = sectionRef.current;
//     if (!el) return;

//     if (!("IntersectionObserver" in window)) {
//       return; // old browser: already shown (see useState above)
//     }

//     const observer = new IntersectionObserver(
//       ([entry]) => {
//         if (entry.isIntersecting) {
//           setShow(true);
//           observer.disconnect();
//         }
//       },
//       { threshold: 0.3 }
//     );
//     observer.observe(el);
//     return () => observer.disconnect();
//   }, []);

//   /* ---- Scroll-linked movement ----
//      progress: 0 = section just entering from the bottom,
//                0.5 = section centred, 1 = section leaving at the top.
//      Side phones: tucked in -> fan out and tilt; they move faster than the
//      centre phone, which gives a parallax/depth feel. */
//   const reduce = useReducedMotion();
//   const { scrollYProgress } = useScroll({
//     target: sectionRef,
//     offset: ["start end", "end start"],
//   });
//   const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.4 });
//   const range = [0, 0.5, 1];

//   const leftX = useTransform(progress, range, ["30%", "0%", "-22%"]);
//   const leftY = useTransform(progress, range, [140, 0, -120]);
//   const leftRotate = useTransform(progress, range, [6, 0, -8]);

//   const rightX = useTransform(progress, range, ["-30%", "0%", "22%"]);
//   const rightY = useTransform(progress, range, [180, 0, -150]);
//   const rightRotate = useTransform(progress, range, [-6, 0, 8]);

//   const centerY = useTransform(progress, range, [70, 0, -60]);
//   const centerScale = useTransform(progress, range, [0.9, 1, 1.06]);

//   const leftStyle = reduce ? undefined : { x: leftX, y: leftY, rotate: leftRotate };
//   const rightStyle = reduce ? undefined : { x: rightX, y: rightY, rotate: rightRotate };
//   const centerStyle = reduce ? undefined : { y: centerY, scale: centerScale };

//   return (
//     <section
//       ref={sectionRef}
//       className="flex min-h-screen w-full items-center justify-center overflow-hidden bg-[#1c1c1c] px-4 py-16 transition-colors duration-300 light:bg-[#fafafa]"
//     >
//       {/* floating animation (starts after the entrance finishes) */}
//       <style>{`
//         @keyframes phoneFloat {
//           0%, 100% { transform: translateY(0); }
//           50% { transform: translateY(-12px); }
//         }
//         @media (prefers-reduced-motion: reduce) {
//           .phone-float { animation: none !important; }
//         }
//       `}</style>

//       <div className="relative flex h-[clamp(420px,45vw,600px)] w-full max-w-[700px] items-start justify-center">

//         {/* Left phone: comes out from behind the center phone */}
//         <div className="absolute left-[2%] top-0 w-[27%] -rotate-[8deg] origin-bottom">
//           <motion.div style={leftStyle} className="origin-bottom will-change-transform">
//           <div
//             className={`transition-all duration-[900ms] ease-out motion-reduce:transition-none ${
//               show ? "translate-x-0 opacity-100" : "translate-x-[70%] opacity-0"
//             }`}
//             style={{ transitionDelay: show ? "350ms" : "0ms" }}
//           >
//             <div
//               className="phone-float"
//               style={{ animation: show ? "phoneFloat 5s ease-in-out 1.6s infinite" : "none" }}
//             >
//               <img
//                 src="/images/Left-Rodez-Phone.png"
//                 alt="App development phone mockup left"
//                 className="h-auto w-full object-contain drop-shadow-2xl"
//               />
//             </div>
//           </div>
//           </motion.div>
//         </div>

//         {/* Center phone: rises first */}
//         <div className="absolute left-1/2 top-[24%] z-10 w-[40%] -translate-x-1/2">
//           <motion.div style={centerStyle} className="will-change-transform">
//           <div
//             className={`transition-all duration-[900ms] ease-out motion-reduce:transition-none ${
//               show ? "translate-y-0 scale-100 opacity-100" : "translate-y-24 scale-95 opacity-0"
//             }`}
//           >
//             <div
//               className="phone-float"
//               style={{ animation: show ? "phoneFloat 6s ease-in-out 1.2s infinite" : "none" }}
//             >
//               <img
//                 src="/images/Mid-Rodez-Phone.png"
//                 alt="Building the future phone mockup center"
//                 className="h-auto w-full object-contain drop-shadow-2xl"
//               />
//             </div>
//           </div>
//           </motion.div>
//         </div>

//         {/* Right phone: comes out from behind the center phone */}
//         <div className="absolute right-[2%] top-[-1%] w-[29%] rotate-[6deg] origin-bottom">
//           <motion.div style={rightStyle} className="origin-bottom will-change-transform">
//           <div
//             className={`transition-all duration-[900ms] ease-out motion-reduce:transition-none ${
//               show ? "translate-x-0 opacity-100" : "-translate-x-[70%] opacity-0"
//             }`}
//             style={{ transitionDelay: show ? "500ms" : "0ms" }}
//           >
//             <div
//               className="phone-float"
//               style={{ animation: show ? "phoneFloat 5.5s ease-in-out 1.8s infinite" : "none" }}
//             >
//               <img
//                 src="/images/Right-Rodez-Phone.png"
//                 alt="App development phone mockup right"
//                 className="h-auto w-full object-contain drop-shadow-2xl"
//               />
//             </div>
//           </div>
//           </motion.div>
//         </div>

//       </div>
//     </section>
//   );
// }




// new



import { useRef, useState } from "react";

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

const projects = [
  { t: "Fitness Booking App", s: "Mobile App · React Native · Node.js", g: "from-orange-700 to-orange-500", phone: false },
  { t: "Circulogy Platform", s: "Web App · Sustainability", g: "from-indigo-900 to-violet-500", phone: true },
];

/* ---------- ADD YOUR VIDEOS HERE ----------
   src    : "/videos/client1.mp4"  (put the files in  public/videos/)
   poster : optional thumbnail, e.g. "/videos/client1.jpg"
   Leave src as "" to show the empty placeholder. */
const videos = [
  { src: "/team/clientvideo1.mp4", poster: "/images/testimonial1.png" },
  { src: "/team/clientvideo2.mp4", poster: "/images/testimonial2.png" },
  { src: "/team/clientvideo3.mp4", poster: "/images/testimonial4.png" },
  { src: "/team/clientvideo4.mp4", poster: "/images/testimonial5.png" },
];

function VideoCard({ src, poster }) {
  const ref = useRef(null);
  const [playing, setPlaying] = useState(false);

  const play = () => {
    ref.current?.play();
    setPlaying(true);
  };

  return (
    <div className="group relative aspect-video overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-[#2a2a2a] to-[#1c1c1c] transition-all duration-300 hover:border-[#ff6b3d] hover:shadow-[0_20px_40px_-15px_rgba(255,107,61,0.4)]">
      {src ? (
        <>
          <video
            ref={ref}
            src={src}
            poster={poster || undefined}
            controls={playing}
            playsInline
            preload="metadata"
            onPause={() => setPlaying(false)}
            onEnded={() => setPlaying(false)}
            className="h-full w-full object-cover"
          />
          {!playing && (
            <button
              onClick={play}
              aria-label="Play video"
              className="absolute inset-0 flex items-center justify-center bg-black/20 transition hover:bg-black/10"
            >
              <span className={`flex h-16 w-16 items-center justify-center rounded-full text-xl text-white shadow-lg transition-transform duration-300 group-hover:scale-110 ${grad}`}>▶</span>
            </button>
          )}
        </>
      ) : (
        <div className="flex h-full w-full items-center justify-center">
          <span className={`flex h-16 w-16 items-center justify-center rounded-full text-xl text-white opacity-80 ${grad}`}>▶</span>
        </div>
      )}
    </div>
  );
}

export default function PhoneShowCase() {
  return (
    <>
      {/* PROJECTS */}
      <section className="mx-auto max-w-7xl px-6 pb-24">
        <div className="mb-10 flex items-end justify-between">
          <div><Eyebrow>Selected work</Eyebrow><Title a="Projects We're" b="Proud Of" c="" /></div>
          <a href="/projects" className="rounded-full border border-white/20 px-5 py-2 text-xs font-semibold">View All Projects →</a>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((p) => (
            <div key={p.t} className="overflow-hidden rounded-2xl border border-white/10 bg-[#242424]">
              <div className={`flex h-64 items-end justify-center bg-gradient-to-br ${p.g} pt-10`}>
                {p.phone
                  ? <div className="h-full w-32 rounded-t-3xl border-4 border-b-0 border-black bg-white p-3"><div className={`h-16 rounded-xl ${grad}`} /></div>
                  : <div className="w-[70%] rounded-t-xl bg-white p-3"><div className="h-14 rounded bg-[#111]" /><div className="mt-2 grid grid-cols-3 gap-2">{[...Array(3)].map((_, i) => <div key={i} className="h-8 rounded bg-zinc-200" />)}</div></div>}
              </div>
              <div className="flex items-center justify-between p-5">
                <div><p className="font-bold">{p.t}</p><p className="text-xs text-white/50">{p.s}</p></div>
                <span className={`flex h-9 w-9 items-center justify-center rounded-full ${grad}`}>↗</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS: 4 videos, 2 per row, no text */}
      <section className="bg-[#1f1f1f] px-6 py-24">
        <div className="mx-auto max-w-5xl text-center">
          <Eyebrow center>Client testimonials</Eyebrow>
          <Title a="Trusted by Companies" b="Building Their Future" c="" />
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {videos.map((v, i) => (
              <VideoCard key={i} src={v.src} poster={v.poster} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
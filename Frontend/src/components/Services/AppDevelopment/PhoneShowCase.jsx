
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
import { FiArrowLeft, FiArrowRight, FiArrowUpRight } from "react-icons/fi";

const O = "text-[#ff6b3d]";
const grad = "bg-gradient-to-r from-[#ff6b3d] to-[#f15a38]";

const Eyebrow = ({ children, center }) => (
  <p className={`mb-3 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[color:var(--ap-soft)] ${center ? "justify-center" : ""}`}>
    <i className="h-1.5 w-1.5 rounded-full bg-[#ff6b3d]" />{children}
  </p>
);

const Title = ({ a, b, c }) => (
  <h2 className="text-3xl font-extrabold leading-tight md:text-5xl">{a} <span className={O}>{b}</span> {c}</h2>
);

const projects = [
  {
    title: "Ekalakaar App",
    category: "Mobile App · React Native · Node.js",
    image: "/work/ekalakaar.png",
    url: "https://www.ekalakaar.com/",
  },
  {
    title: "Brainee App",
    category: "Web App · Sustainability",
    image: "/work/brainee-app.png",
    url: "https://trybrainee.app/",
  },
   {
    title: "MyShopzzy",
    category: "Web App · Sustainability",
    image: "/work/myshopzzy.png",
    url: "https://www.myshopzzy.com/",
  },
   {
    title: "MyShopzzy",
    category: "Web App · Sustainability",
    image: "/work/Ooulet.png",
    url: "https://ooulet.com/",
  },
];

/* ---------- ADD YOUR VIDEOS HERE ---------- */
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
    <div className="group relative aspect-video overflow-hidden rounded-2xl border border-[color:var(--ap-line)] bg-[color:var(--ap-card)] transition-all duration-300 hover:border-[#ff6b3d] hover:shadow-[0_20px_40px_-15px_rgba(255,107,61,0.4)]">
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
  const projectTrackRef = useRef(null);

  const scrollProjects = (direction) => {
    const track = projectTrackRef.current;
    if (!track) return;

    const card = track.firstElementChild;
    const gap = parseFloat(window.getComputedStyle(track).columnGap) || 24;
    const distance = (card?.getBoundingClientRect().width || track.clientWidth) + gap;

    track.scrollBy({
      left: direction * distance,
      behavior: "smooth",
    });
  };

  return (
    <>
      {/* PROJECTS */}
      <section id="our-work" className="mx-auto max-w-7xl scroll-mt-24 px-6 pb-24">
        <div className="mb-10 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div><Eyebrow>Selected work</Eyebrow><Title a="Projects We're" b="Proud Of" c="" /></div>
        </div>

        <div className="flex items-center gap-3 sm:gap-5">
          <button
            type="button"
            onClick={() => scrollProjects(-1)}
            aria-label="Previous project"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[color:var(--ap-line)] text-[color:var(--ap-text)] transition hover:border-[#ff6b3d] hover:text-[#ff6b3d]"
          >
            <FiArrowLeft />
          </button>

          <div
            ref={projectTrackRef}
            className="flex min-w-0 flex-1 snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {projects.map((project) => (
              <a
                key={project.title}
                href={project.url || undefined}
                target={project.url ? "_blank" : undefined}
                rel={project.url ? "noopener noreferrer" : undefined}
                className="group block w-[85%] shrink-0 snap-start overflow-hidden rounded-2xl border border-[color:var(--ap-line)] bg-[color:var(--ap-card)] sm:w-[70%] md:w-[calc(50%-12px)]"
              >
                <div className="relative h-64 bg-[#d94a1f] sm:h-72">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="h-full w-full transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
                </div>
                <div className="flex items-center justify-between p-5">
                  <div>
                    <p className="font-bold transition-colors duration-300 group-hover:text-[#ff6b3d]">{project.title}</p>
                    <p className="mt-1 text-xs text-[color:var(--ap-mute)]">{project.category}</p>
                  </div>
                  <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-white ${grad}`}>
                    <FiArrowUpRight />
                  </span>
                </div>
              </a>
            ))}
          </div>

          <button
            type="button"
            onClick={() => scrollProjects(1)}
            aria-label="Next project"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[color:var(--ap-line)] text-[color:var(--ap-text)] transition hover:border-[#ff6b3d] hover:text-[#ff6b3d]"
          >
            <FiArrowRight />
          </button>
        </div>
      </section>


    </>
  );
}
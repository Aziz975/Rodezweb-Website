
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

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";

export default function PhonesShowcase() {
  const sectionRef = useRef(null);
  // Very old browsers without IntersectionObserver: show the phones straight away
  const [show, setShow] = useState(() => !("IntersectionObserver" in window));

  // start the animation when the section scrolls into view (runs once)
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    if (!("IntersectionObserver" in window)) {
      return; // old browser: already shown (see useState above)
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShow(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  /* ---- Scroll-linked movement ----
     progress: 0 = section just entering from the bottom,
               0.5 = section centred, 1 = section leaving at the top.
     Side phones: tucked in -> fan out and tilt; they move faster than the
     centre phone, which gives a parallax/depth feel. */
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.4 });
  const range = [0, 0.5, 1];

  const leftX = useTransform(progress, range, ["30%", "0%", "-22%"]);
  const leftY = useTransform(progress, range, [140, 0, -120]);
  const leftRotate = useTransform(progress, range, [6, 0, -8]);

  const rightX = useTransform(progress, range, ["-30%", "0%", "22%"]);
  const rightY = useTransform(progress, range, [180, 0, -150]);
  const rightRotate = useTransform(progress, range, [-6, 0, 8]);

  const centerY = useTransform(progress, range, [70, 0, -60]);
  const centerScale = useTransform(progress, range, [0.9, 1, 1.06]);

  const leftStyle = reduce ? undefined : { x: leftX, y: leftY, rotate: leftRotate };
  const rightStyle = reduce ? undefined : { x: rightX, y: rightY, rotate: rightRotate };
  const centerStyle = reduce ? undefined : { y: centerY, scale: centerScale };

  return (
    <section
      ref={sectionRef}
      className="flex min-h-screen w-full items-center justify-center overflow-hidden bg-[#1c1c1c] px-4 py-16 transition-colors duration-300 light:bg-[#fafafa]"
    >
      {/* floating animation (starts after the entrance finishes) */}
      <style>{`
        @keyframes phoneFloat {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-12px); }
        }
        @media (prefers-reduced-motion: reduce) {
          .phone-float { animation: none !important; }
        }
      `}</style>

      <div className="relative flex h-[clamp(420px,45vw,600px)] w-full max-w-[700px] items-start justify-center">

        {/* Left phone: comes out from behind the center phone */}
        <div className="absolute left-[2%] top-0 w-[27%] -rotate-[8deg] origin-bottom">
          <motion.div style={leftStyle} className="origin-bottom will-change-transform">
          <div
            className={`transition-all duration-[900ms] ease-out motion-reduce:transition-none ${
              show ? "translate-x-0 opacity-100" : "translate-x-[70%] opacity-0"
            }`}
            style={{ transitionDelay: show ? "350ms" : "0ms" }}
          >
            <div
              className="phone-float"
              style={{ animation: show ? "phoneFloat 5s ease-in-out 1.6s infinite" : "none" }}
            >
              <img
                src="/images/Left-Rodez-Phone.png"
                alt="App development phone mockup left"
                className="h-auto w-full object-contain drop-shadow-2xl"
              />
            </div>
          </div>
          </motion.div>
        </div>

        {/* Center phone: rises first */}
        <div className="absolute left-1/2 top-[24%] z-10 w-[40%] -translate-x-1/2">
          <motion.div style={centerStyle} className="will-change-transform">
          <div
            className={`transition-all duration-[900ms] ease-out motion-reduce:transition-none ${
              show ? "translate-y-0 scale-100 opacity-100" : "translate-y-24 scale-95 opacity-0"
            }`}
          >
            <div
              className="phone-float"
              style={{ animation: show ? "phoneFloat 6s ease-in-out 1.2s infinite" : "none" }}
            >
              <img
                src="/images/Mid-Rodez-Phone.png"
                alt="Building the future phone mockup center"
                className="h-auto w-full object-contain drop-shadow-2xl"
              />
            </div>
          </div>
          </motion.div>
        </div>

        {/* Right phone: comes out from behind the center phone */}
        <div className="absolute right-[2%] top-[-1%] w-[29%] rotate-[6deg] origin-bottom">
          <motion.div style={rightStyle} className="origin-bottom will-change-transform">
          <div
            className={`transition-all duration-[900ms] ease-out motion-reduce:transition-none ${
              show ? "translate-x-0 opacity-100" : "-translate-x-[70%] opacity-0"
            }`}
            style={{ transitionDelay: show ? "500ms" : "0ms" }}
          >
            <div
              className="phone-float"
              style={{ animation: show ? "phoneFloat 5.5s ease-in-out 1.8s infinite" : "none" }}
            >
              <img
                src="/images/Right-Rodez-Phone.png"
                alt="App development phone mockup right"
                className="h-auto w-full object-contain drop-shadow-2xl"
              />
            </div>
          </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
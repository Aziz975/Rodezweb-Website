// import { useEffect, useRef, useState } from "react";

// export default function PhonesShowcase() {
//   const sectionRef = useRef(null);
//   const [show, setShow] = useState(false);

//   // start the animation when the section scrolls into view (runs once)
//   useEffect(() => {
//     const el = sectionRef.current;
//     if (!el) return;

//     if (!("IntersectionObserver" in window)) {
//       setShow(true); // old browser fallback
//       return;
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
//         </div>

//         {/* Center phone: rises first */}
//         <div className="absolute left-1/2 top-[24%] z-10 w-[40%] -translate-x-1/2">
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
//         </div>

//         {/* Right phone: comes out from behind the center phone */}
//         <div className="absolute right-[2%] top-[-1%] w-[29%] rotate-[6deg] origin-bottom">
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
//         </div>

//       </div>
//     </section>
//   );
// }



import { useEffect, useRef } from "react";

export default function PhonesShowcase() {
  const wrapRef = useRef(null);
  const leftRef = useRef(null);
  const rightRef = useRef(null);
  const midRef = useRef(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const clamp = (v, a, b) => Math.min(Math.max(v, a), b);

    let raf = 0;

const apply = (p, midY) => {
  const wrap = wrapRef.current;
  if (!wrap) return;

  // shuru mein side phones beech ke paas
  const shift = (1 - p) * wrap.offsetWidth * 0.277;

  // shuru mein tilt, p = 1 par bilkul seedhe (0deg)
  const leftRot = -(1 - p) * 10;
  const rightRot = (1 - p) * 8;

  if (leftRef.current)
    leftRef.current.style.transform = `translate3d(${shift.toFixed(1)}px,0,0) rotate(${leftRot.toFixed(2)}deg)`;

  if (rightRef.current)
    rightRef.current.style.transform = `translate3d(${(-shift).toFixed(1)}px,0,0) rotate(${rightRot.toFixed(2)}deg)`;

  if (midRef.current)
    midRef.current.style.transform = `translate3d(0,${midY.toFixed(1)}px,0)`;
};

    // const apply = (p, midY) => {
    //   const wrap = wrapRef.current;
    //   if (!wrap) return;

    //   // shuru mein side phones beech ke paas (container width ka ~17.7%)
    //   const shift = (1 - p) * wrap.offsetWidth * 0.300;
    //   // shuru mein thode zyada tilted, final par apne tilt par
    //   const tiltExtra = (1 - p) * 4;

    //   if (leftRef.current)
    //     leftRef.current.style.transform = `translate3d(${shift.toFixed(1)}px,0,0) rotate(${(-8 - tiltExtra).toFixed(2)}deg)`;

    //   if (rightRef.current)
    //     rightRef.current.style.transform = `translate3d(${(-shift).toFixed(1)}px,0,0) rotate(${(6 + tiltExtra).toFixed(2)}deg)`;

    //   if (midRef.current)
    //     midRef.current.style.transform = `translate3d(0,${midY.toFixed(1)}px,0)`;
    // };

    const update = () => {
      raf = 0;
      const wrap = wrapRef.current;
      if (!wrap) return;

      const rect = wrap.getBoundingClientRect();
      const vh = window.innerHeight;

      // s = 0 jab container ka top screen ki ~15% height par ho
      // negative = abhi neeche hai, positive = aur scroll ho chuka
      const s = vh * 0.15 - rect.top;

      // side phones: 0 = paas, 1 = poore alag
      const p = clamp(1 + s / (0.63 * vh), 0, 1);

      // beech wala phone: neeche se uthta hai, page se ~1.36x tez
      const H = wrap.offsetHeight;
      const midY = clamp(0.261 * H - 0.36 * s, 0, 0.305 * H);

      apply(p, midY);
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    if (reduce) {
      apply(1, 0);
      return;
    }

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  const smooth = { transition: "transform 100ms linear" };

  return (
    <section className="w-full bg-[#1c1c1c] px-4 py-16 transition-colors duration-300 light:bg-[#fafafa]">
      <div
        ref={wrapRef}
        className="relative mx-auto aspect-[960/984] w-full max-w-[960px]"
      >
        {/* Left phone */}
        <div className="absolute left-0 top-0 w-[27%]">
          <div
            ref={leftRef}
            style={{ ...smooth, transformOrigin: "50% 100%" }}
            className="will-change-transform"
          >
            <img
              src="/images/Left-Rodez-Phone.png"
              alt="App development phone mockup left"
              className="h-auto w-full object-contain drop-shadow-2xl"
            />
          </div>
        </div>

        {/* Right phone */}
        <div className="absolute right-0 top-[-1%] w-[29%]">
          <div
            ref={rightRef}
            style={{ ...smooth, transformOrigin: "50% 100%" }}
            className="will-change-transform"
          >
            <img
              src="/images/Right-Rodez-Phone.png"
              alt="App development phone mockup right"
              className="h-auto w-full object-contain drop-shadow-2xl"
            />
          </div>
        </div>

        {/* Center phone (neeche se uthta hai, side phones ke aage) */}
        <div className="absolute left-1/2 top-[15%] z-10 w-[41.5%] -translate-x-1/2">
          <div ref={midRef} style={smooth} className="will-change-transform">
            <img
              src="/images/Mid-Rodez-Phone.png"
              alt="Building the future phone mockup center"
              className="h-auto w-full object-contain drop-shadow-2xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
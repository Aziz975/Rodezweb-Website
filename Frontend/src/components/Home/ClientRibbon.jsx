import { useEffect, useId, useRef } from "react";

/*
  Client logos riding a curved ribbon from right to left, with a thinner
  ribbon underneath carrying sliding text.

  <ClientRibbon logos={[{ src: "/images/x.png", alt: "Name" }]} />

  ── EDIT HERE ───────────────────────────────────────────────────────
  RIBBON_PATH   : shape of the wave (SVG units; drawn left -> right and wider
                  than the 1600-unit view so both ends stay off-screen)
  LOGO_DURATION : seconds for one logo to cross the whole wave (higher = slower)
  text prop     : words on the thin ribbon
  Colours       : --cr-ribbon / --cr-ribbon-soft below (dark and light mode)
*/

const RIBBON_PATH = "M -250 190 C 150 30, 520 40, 820 210 S 1420 360, 1850 140";
const LOGO_DURATION = 48;
const TEXT_SPEED = 0.045; // SVG units per millisecond
// The wave is ~2190 units long: this many cards keeps the spacing even and gap-free
const MIN_CARDS = 14;

const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Thin ribbon text sliding right -> left along the wave.
function RibbonText({ pathId, text }) {
  const measureRef = useRef(null);
  const pathTextRef = useRef(null);

  useEffect(() => {
    if (reducedMotion()) return;
    let frame;
    let cancelled = false;

    const start = () => {
      // Length of one repeat, measured after the web font has loaded
      const unit = measureRef.current?.getComputedTextLength() || 0;
      if (!unit || cancelled) return;
      let offset = 0;
      let last = performance.now();
      const tick = (now) => {
        offset -= (now - last) * TEXT_SPEED;
        last = now;
        if (offset <= -unit) offset += unit;
        pathTextRef.current?.setAttribute("startOffset", offset.toFixed(1));
        frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    };

    (document.fonts?.ready ?? Promise.resolve()).then(start);
    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
    };
  }, [text]);

  const textProps = {
    fontSize: 26,
    fontWeight: 600,
    fill: "#121212",
    dominantBaseline: "central",
    style: { fontFamily: "Manrope, sans-serif" },
  };

  return (
    <>
      {/* Invisible copy, only used to measure one repeat */}
      <text ref={measureRef} {...textProps} opacity="0">
        {text}
      </text>
      <text {...textProps}>
        <textPath ref={pathTextRef} href={`#${pathId}`} startOffset="0">
          {text.repeat(8)}
        </textPath>
      </text>
    </>
  );
}

export default function ClientRibbon({ logos, text = "Our Clients ✳ Brands we’ve helped grow ✳ " }) {
  const svgRef = useRef(null);
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const waveId = `cr-wave-${uid}`;
  const thinId = `cr-wave-thin-${uid}`;

  // Repeat short lists so the wave is evenly filled
  const cards = [];
  while (logos.length && cards.length < MIN_CARDS) cards.push(...logos);

  useEffect(() => {
    if (reducedMotion()) svgRef.current?.pauseAnimations();
  }, []);

  return (
    <div
      className="cr-root relative h-[300px] overflow-hidden sm:h-[360px] lg:h-[440px]"
      // Pause the logos while the mouse is over them, so visitors can read them
      onMouseEnter={() => svgRef.current?.pauseAnimations()}
      onMouseLeave={() => {
        if (!reducedMotion()) svgRef.current?.unpauseAnimations();
      }}
    >
      <style>{`
        .cr-root { --cr-ribbon: #f05a2d; --cr-ribbon-soft: #ffb59b; }
        html.light .cr-root { --cr-ribbon: #f05a2d; --cr-ribbon-soft: #ffc9b5; }
      `}</style>

      {/* Screen readers get a plain list; the animated ribbon is decorative */}
      <ul className="sr-only">
        {logos.map((logo, i) => (
          <li key={`${logo.src}-${i}`}>{logo.alt}</li>
        ))}
      </ul>

      {/* On small screens the drawing keeps its size and is cropped at the sides,
          so the logos stay readable */}
      <svg
        ref={svgRef}
        viewBox="0 -40 1600 560"
        aria-hidden="true"
        className="absolute left-1/2 top-1/2 h-full w-auto min-w-full -translate-x-1/2 -translate-y-1/2"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <path id={waveId} d={RIBBON_PATH} />
          <path id={thinId} d={RIBBON_PATH} transform="translate(0 122)" />
        </defs>

        {/* Thin ribbon (behind) with sliding text */}
        <use href={`#${thinId}`} fill="none" stroke="var(--cr-ribbon-soft)" strokeWidth="50" />
        <RibbonText pathId={thinId} text={text} />

        {/* Main ribbon */}
        <use href={`#${waveId}`} fill="none" stroke="var(--cr-ribbon)" strokeWidth="128" />

        {/* Logos riding the main ribbon from right to left, tilting with the curve */}
        {cards.map((logo, i) => (
          <g key={`${logo.src}-${i}`}>
            <rect x="-56" y="-44" width="112" height="88" rx="16" fill="#ffffff" />
            <image
              href={logo.src.startsWith("/") || /^https?:/.test(logo.src) ? logo.src : `/${logo.src}`}
              x="-50"
              y="-38"
              width="100"
              height="76"
              preserveAspectRatio="xMidYMid meet"
            />
            <animateMotion
              dur={`${LOGO_DURATION}s`}
              begin={`${-(LOGO_DURATION / cards.length) * i}s`}
              repeatCount="indefinite"
              rotate="auto"
              keyPoints="1;0"
              keyTimes="0;1"
              calcMode="linear"
            >
              <mpath href={`#${waveId}`} />
            </animateMotion>
          </g>
        ))}
      </svg>
    </div>
  );
}

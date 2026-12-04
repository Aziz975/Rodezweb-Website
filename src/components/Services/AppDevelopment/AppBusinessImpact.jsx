import React, { useState, useEffect, useRef } from "react";
import { Banknote, User, Bot, Box } from "lucide-react";

// Add your banner image path later
const STATS_BG_IMAGE = "/images/image-glasses.png"; // TODO: put the abstract banner image from the live page here

/* ---------- Shared sizing ---------- */
const SIDE_SPACE = "px-5 sm:px-8 lg:px-[7.5%]";
const WRAP = "mx-auto max-w-[1700px]";

const headingStyle = {
  fontSize: "clamp(1.9rem, 3.6vw, 4.25rem)",
  letterSpacing: "-0.03em",
};

const bodyStyle = {
  fontSize: "clamp(0.9rem, 1.05vw, 1.25rem)",
  lineHeight: 1.7,
  letterSpacing: "-0.02em",
};

const smallStyle = {
  fontSize: "clamp(0.8rem, 0.95vw, 1.1rem)",
  lineHeight: 1.6,
  letterSpacing: "-0.02em",
};

const cardTitleStyle = {
  fontSize: "clamp(1.05rem, 1.35vw, 1.6rem)",
  letterSpacing: "-0.02em",
};

const stats = [
  {
    value: "+1,000",
    label: "Hours Saved Through Automation",
  },
  {
    value: "+160%",
    label: "Increase In Customer Engagement",
  },
  {
    value: "99%",
    label: "Smartphone Usage Among Internet Users",
  },
];

const benefits = [
  {
    Icon: Banknote,
    title: "Generate More Revenue",
    description: "Open new sales channels and increase customer lifetime value.",
    color: "bg-[#29264b] text-[#7774ff]",
    glow: "rgba(119,116,255,0.18)",
    borderGlow: "hover:border-[#7774ff]",
  },
  {
    Icon: User,
    title: "Improve Customer Loyalty",
    description: "Stay connected with customers long after the first purchase.",
    color: "bg-[#3a2525] text-[#F45132]",
    glow: "rgba(244,81,50,0.16)",
    borderGlow: "hover:border-[#F45132]",
  },
  {
    Icon: Bot,
    title: "Automate Operations",
    description: "Reduce repetitive tasks and free up valuable resources.",
    color: "bg-[#223b3a] text-[#2dd4bf]",
    glow: "rgba(45,212,191,0.16)",
    borderGlow: "hover:border-[#2dd4bf]",
  },
  {
    Icon: Box,
    title: "Scale Efficiently",
    description: "Build systems that support growth without adding complexity.",
    color: "bg-[#3a2231] text-[#ec4899]",
    glow: "rgba(236,72,153,0.16)",
    borderGlow: "hover:border-[#ec4899]",
  },
];

/* ---------- Count-up: 0 -> number, starts when it scrolls into view ----------
   Works with values like "1,000+", "+160%", "99%" (keeps the + / % and commas). */
function CountUp({ value, duration = 2000 }) {
  const match = value.match(/^(\D*)([\d,]+)(\D*)$/);
  const prefix = match ? match[1] : "";
  const target = match ? parseInt(match[2].replace(/,/g, ""), 10) : 0;
  const suffix = match ? match[3] : "";

  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);
  const ref = useRef(null);

  // 1) wait until the number is visible on screen
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) {
      setStarted(true); // old browser fallback
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true);
          observer.disconnect(); // run only once per page load
        }
      },
      { threshold: 0.4 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // 2) run the 0 -> target animation once it is visible
  useEffect(() => {
    if (!started) return;

    // users who prefer no motion see the final number directly
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setCount(target);
      return;
    }

    let startTime = null;
    let frameId;

    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // fast at first, slows near the end
      setCount(Math.floor(eased * target));
      if (progress < 1) frameId = requestAnimationFrame(step);
    };

    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [started, target, duration]);

  return (
    <span ref={ref}>
      {prefix}
      {count.toLocaleString("en-US")}
      {suffix}
    </span>
  );
}

export default function AppBusinessImpact() {
  return (
    <section
      className={`w-full bg-[#1c1c1c] ${SIDE_SPACE} py-14 font-['Plus_Jakarta_Sans',system-ui,sans-serif] text-[#fdfaf9] transition-colors duration-300 light:bg-[#fafafa] light:text-[#1c1c1c] sm:py-16 lg:py-24`}
    >
      <div className={WRAP}>
        {/* ================= STATS BANNER ================= */}
        {/* No background color or gradient: only the image is used */}
        <div className="relative overflow-hidden rounded-[20px]">
          {/* Background image (covers the full banner) */}
          {STATS_BG_IMAGE && (
            <img
              src={STATS_BG_IMAGE}
              alt=""
              aria-hidden="true"
              className="absolute inset-0 h-full w-full object-cover"
              loading="lazy"
            />
          )}

          {/* Stats content */}
          <div className="relative z-10 grid grid-cols-1 gap-8 px-6 py-9 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6 lg:px-10 lg:py-10">
            {stats.map((stat) => (
              <div key={stat.value} className="text-center">
                <h3
                  className="font-bold leading-none text-white tabular-nums"
                  style={{
                    fontSize: "clamp(2.5rem, 4.6vw, 5.5rem)",
                    letterSpacing: "-0.03em",
                  }}
                >
                  <CountUp value={stat.value} />
                </h3>

                <p
                  className="mx-auto mt-3 max-w-[260px] font-semibold text-white/90"
                  style={{
                    fontSize: "clamp(0.75rem, 0.9vw, 1.05rem)",
                    lineHeight: 1.45,
                  }}
                >
                  {stat.label}
                </p>
              </div>
            ))}

            {/* Stat 4 (heading) */}
            <div className="flex items-center justify-center text-center sm:col-span-2 lg:col-span-1 lg:justify-start lg:text-left">
              <h3
                className="max-w-[340px] font-bold leading-tight text-white"
                style={{
                  fontSize: "clamp(1.25rem, 1.7vw, 2.1rem)",
                  letterSpacing: "-0.03em",
                }}
              >
                The Impact Of Mobile-First Experiences
              </h3>
            </div>
          </div>
        </div>

        {/* ================= SECTION HEADING ================= */}
        <div className="mx-auto mt-16 max-w-[1200px] text-center sm:mt-20 lg:mt-28">
          <h2 className="font-bold leading-[1.1]" style={headingStyle}>
            What Can A Custom Application Do For Your Business?
          </h2>

          <p
            className="mx-auto mt-5 max-w-[900px] text-[#fdfaf9] light:text-[#555555]"
            style={bodyStyle}
          >
            A great app isn&apos;t just installed. It&apos;s used, loved, and
            remembered. We build applications that solve real problems and create
            real business impact.
          </p>
        </div>

        {/* ================= BENEFITS GRID ================= */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-8 lg:mt-16 xl:grid-cols-4 xl:gap-8">
          {benefits.map(({ Icon, title, description, color, glow, borderGlow }) => (
            <article
              key={title}
              className={`group relative isolate flex h-full flex-col items-center overflow-hidden rounded-[24px] border border-[#333333] bg-[#232323] px-6 pb-8 pt-8 text-center transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_18px_50px_rgba(0,0,0,0.35)] sm:rounded-[30px] sm:px-7 lg:pt-10 ${borderGlow} light:border-[#eeeeee] light:bg-white light:hover:shadow-[0_18px_45px_rgba(0,0,0,0.10)]`}
              style={{ "--card-glow": glow }}
            >
              {/* Background glow on hover */}
              <div
                className="pointer-events-none absolute inset-0 -z-10 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                style={{
                  background:
                    "radial-gradient(circle at 50% 0%, var(--card-glow), transparent 65%)",
                }}
              />

              {/* Icon circle */}
              <div
                className={`mb-6 flex h-16 w-16 items-center justify-center rounded-full transition-all duration-500 group-hover:scale-110 group-hover:shadow-[0_0_30px_var(--card-glow)] sm:h-[72px] sm:w-[72px] lg:h-20 lg:w-20 ${color}`}
              >
                <Icon className="h-6 w-6 lg:h-7 lg:w-7" strokeWidth={1.7} />
              </div>

              {/* Title */}
              <h3
                className="font-semibold leading-tight text-[#fdfaf9] light:text-[#1c1c1c]"
                style={cardTitleStyle}
              >
                {title}
              </h3>

              {/* Description */}
              <p
                className="mt-3 max-w-[320px] text-gray-300 transition-colors duration-300 group-hover:text-[#eeeeee] light:text-[#666666] light:group-hover:text-[#333333]"
                style={smallStyle}
              >
                {description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
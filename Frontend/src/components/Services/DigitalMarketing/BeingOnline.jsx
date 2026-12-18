import { useEffect, useRef, useState } from "react";

const O = "text-[#ff6b3d]";
const grad = "bg-gradient-to-r from-[#ff6b3d] to-[#f15a38]";

const Eyebrow = ({ children }) => (
  <p className="mb-3 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[color:var(--dm-soft)]">
    <i className="h-1.5 w-1.5 rounded-full bg-[#ff6b3d]" />{children}
  </p>
);

/* Replays the entrance animation whenever the section leaves and re-enters view. */
function useInView(threshold = 0.3) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio >= threshold) setInView(true);
        else if (entry.intersectionRatio === 0) setInView(false);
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
    if (!run) {
      setV(0);
      return;
    }

    let raf;
    const start = performance.now();
    const tick = (time) => {
      const progress = Math.min(1, (time - start) / duration);
      setV(to * (1 - Math.pow(1 - progress, 3)));
      if (progress < 1) raf = requestAnimationFrame(tick);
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

/* Update each href below to the real URL for that project. */
const marketingProjects = [
  {
    title: "Organic Growth Campaign",
    href: "/projects/organic-growth-campaign",
    category: "SEO & CONTENT MARKETING",
    description: "A search-focused strategy built around useful content, technical SEO, and stronger search visibility.",
    services: ["SEO strategy", "Content planning", "Analytics"],
    visual: "from-orange-500 via-rose-500 to-pink-600",
    mark: "SEO",
    metric: "BE FOUND",
  },
  {
    title: "Social Media Brand Launch",
    href: "/projects/social-media-brand-launch",
    category: "SOCIAL MEDIA MARKETING",
    description: "A consistent social presence with creative direction, content themes, and audience engagement.",
    services: ["Social strategy", "Creative content", "Community"],
    visual: "from-violet-600 via-fuchsia-500 to-orange-400",
    mark: "SOCIAL",
    metric: "GET NOTICED",
  },
  {
    title: "Performance Ads Campaign",
    href: "/projects/performance-ads-campaign",
    category: "PAID ADVERTISING",
    description: "A conversion-minded campaign structure designed to reach relevant audiences and improve ad efficiency.",
    services: ["Google Ads", "Audience targeting", "Conversion tracking"],
    visual: "from-sky-600 via-blue-500 to-indigo-600",
    mark: "ADS",
    metric: "GROW SMARTER",
  },
  {
    title: "Brand Content Strategy",
    href: "/projects/brand-content-strategy",
    category: "CONTENT MARKETING",
    description: "A clear content direction that helps communicate your value and build trust with potential customers.",
    services: ["Brand messaging", "Content calendar", "Copywriting"],
    visual: "from-emerald-500 via-teal-500 to-cyan-600",
    mark: "BRAND",
    metric: "BUILD TRUST",
  },
  {
    title: "Lead Generation Funnel",
    href: "/projects/lead-generation-funnel",
    category: "DIGITAL STRATEGY",
    description: "A connected customer journey that brings landing pages, campaigns, and follow-up into one strategy.",
    services: ["Landing pages", "Lead capture", "Optimization"],
    visual: "from-amber-500 via-orange-500 to-red-500",
    mark: "GROWTH",
    metric: "CREATE LEADS",
  },
];

function ProjectLinkIcon({ href, title }) {
  return (
    <a
      href={href}
      aria-label={`View ${title} project`}
      title={`View ${title}`}
      className="absolute right-5 top-5 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-white/40 bg-white/20 text-white shadow-lg backdrop-blur-md transition duration-300 hover:scale-110 hover:bg-white hover:text-[#ff6b3d] focus:outline-none focus-visible:ring-4 focus-visible:ring-white/70"
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        className="h-5 w-5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M7 17 17 7" />
        <path d="M8 7h9v9" />
      </svg>
    </a>
  );
}



export default function BeingOnline() {
  const [ref, show] = useInView(0.3);

  return (
    <>
      <section ref={ref} className="bg-[color:var(--dm-bg2)] px-6 py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">
          <div>
            <Eyebrow>Being online</Eyebrow>
            <h2 className="text-3xl font-extrabold leading-tight md:text-5xl">
              Being Online Isn't Enough. <span className={O}>Being Found Is.</span>
            </h2>
            <p className="mt-5 max-w-lg text-[color:var(--dm-soft)]">
              A website alone doesn't bring customers. Digital marketing puts your business in front of people at the exact moment they are looking for what you offer.
            </p>

            <div className="mt-8 space-y-3">
              {points.map(([title, description], i) => (
                <div
                  key={title}
                  className={`flex gap-4 rounded-2xl border border-[color:var(--dm-line)] bg-[color:var(--dm-card)] p-4 transition-all duration-700 hover:border-[#ff6b3d] ${show ? "translate-x-0 opacity-100" : "-translate-x-8 opacity-0"}`}
                  style={{ transitionDelay: show ? `${200 + i * 150}ms` : "0ms" }}
                >
                  <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-sm font-bold text-white ${grad}`}>{i + 1}</span>
                  <div>
                    <p className="font-bold">{title}</p>
                    <p className="mt-0.5 text-sm text-[color:var(--dm-mute)]">{description}</p>
                  </div>
                </div>
              ))}
            </div>

            <a href="/contact" className={`mt-8 inline-flex rounded-full px-7 py-3.5 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-[#ff6b3d]/40 ${grad}`}>
              Find Out How You Rank →
            </a>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {stats.map((stat, i) => (
              <div
                key={stat.label}
                className={`rounded-3xl border border-[color:var(--dm-line)] bg-[color:var(--dm-card)] p-6 transition-all duration-700 hover:-translate-y-1.5 hover:border-[#ff6b3d] ${i % 2 === 1 ? "sm:mt-8" : ""} ${show ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"}`}
                style={{ transitionDelay: show ? `${150 + i * 130}ms` : "0ms" }}
              >
                <p className={`text-4xl font-extrabold md:text-5xl ${stat.tone}`}>
                  <Counter to={stat.to} run={show} prefix={stat.prefix} suffix={stat.suffix} decimals={stat.decimals} />
                </p>
                <p className="mt-2 text-sm text-[color:var(--dm-soft)]">{stat.label}</p>
                <div className="mt-5 h-1.5 overflow-hidden rounded-full bg-[color:var(--dm-chip)]">
                  <div className={`h-full rounded-full ${stat.fill} transition-all duration-[1600ms] ease-out`} style={{ width: show ? `${stat.bar}%` : "0%", transitionDelay: show ? `${400 + i * 130}ms` : "0ms" }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

    
    </>
  );
}

import { useEffect, useMemo, useRef, useState } from "react";
import { HeroBackground, HeroBadge, HeroButton } from "../HeroTheme";
import { BRAND_LOGOS } from "../../lib/brandLogos";
import { Link } from "react-router-dom";
import {
  motion,
  AnimatePresence,
  useInView,
  useReducedMotion,
} from "framer-motion";
import {
  FiArrowLeft,
  FiArrowRight,
  FiArrowUpRight,
  FiCheck,
  FiCloud,
  FiEdit3,
  FiLayout,
  FiMinus,
  FiPause,
  FiPlay,
  FiPlus,
  FiRefreshCw,
  FiSettings,
  FiShoppingCart,
  FiTrendingUp,
  FiZap,
} from "react-icons/fi";
import {
  SiDocker,
  SiExpress,
  SiGit,
  SiMysql,
  SiNextdotjs,
  SiNodedotjs,
  SiReact,
  SiTailwindcss,
} from "react-icons/si";

/* ------------------------------------------------------------------ */
/* Data                                                                */
/* ------------------------------------------------------------------ */
const ICON_COLOR = "bg-[#f15a2b]"; // same colour for every icon

const heroStats = [
  { value: "220+", label: "Websites Launched" },
  { value: "98%", label: "Client Satisfaction" },
  { value: "3x", label: "Avg. Faster Load" },
];

const services = [
  {
    icon: FiLayout,
    title: "Business Websites",
    text: "Premium corporate sites that tell your story, build trust and generate qualified enquiries.",
    tags: ["React", "Tailwind", "SEO"],
    highlight: true,
    gradient: "from-[#ff7a4d] to-[#f05a2d]",
  },
  {
    icon: FiShoppingCart,
    title: "E-Commerce Stores",
    text: "Conversion-focused stores with secure checkout, inventory and payment gateway integration.",
    tags: ["Payments", "Cart", "Admin"],
    gradient: "from-[#8b5cf6] to-[#5b2fd6]",
  },
  {
    icon: FiSettings,
    title: "Custom Web Apps",
    text: "Dashboards, portals and SaaS tools built on scalable Node.js, Express and MySQL backends.",
    tags: ["Node.js", "MySQL", "API"],
    gradient: "from-[#f05a2d] to-[#8b5cf6]",
  },
  {
    icon: FiEdit3,
    title: "CMS & Blog Systems",
    text: "Easy-to-manage admin panels so your team can publish content without touching code.",
    tags: ["Admin", "CRUD", "Auth"],
    gradient: "from-[#444] to-[#2f2f2f]",
  },
  {
    icon: FiRefreshCw,
    title: "Redesign & Speed",
    text: "Modernise outdated websites and cut load times with performance and accessibility audits.",
    tags: ["Core Web Vitals", "UX"],
    gradient: "from-[#444] to-[#2f2f2f]",
  },
  {
    icon: FiCloud,
    title: "Hosting & Support",
    text: "Secure deployment, monitoring, backups and ongoing maintenance, so you never worry about uptime.",
    tags: ["Docker", "CI/CD", "24/7"],
    gradient: "from-[#444] to-[#2f2f2f]",
  },
];

const stats = [
  { to: 150, suffix: "+", label: "Projects Delivered" },
  { to: 8, suffix: "+", label: "Years of Experience" },
  { to: 60, suffix: "+", label: "Happy Clients" },
  { text: "24/7", label: "Support & Maintenance" },
];

const steps = [
  { title: "Discover", text: "We learn your goals, audience and competitors." },
  { title: "Design", text: "Wireframes and UI that match your brand." },
  { title: "Develop", text: "Clean, scalable code in React and Node.js." },
  { title: "Test", text: "Cross-device, speed and security checks." },
  { title: "Launch", text: "Go live, monitor and keep improving." },
];

const techStack = [
  { name: "React", icon: SiReact, color: "#61dafb" },
  { name: "Node.js", icon: SiNodedotjs, color: "#7ec96f" },
  { name: "Express", icon: SiExpress, color: "#ffffff" },
  { name: "MySQL", icon: SiMysql, color: "#5fb3e8" },
  { name: "Tailwind", icon: SiTailwindcss, color: "#38bdf8" },
  { name: "Next.js", icon: SiNextdotjs, color: "#ffffff" },
  { name: "Docker", icon: SiDocker, color: "#38a3f5" },
  { name: "Git", icon: SiGit, color: "#f59e0b" },
];

const checks = [
  "Fully responsive on every screen size",
  "SEO-ready, accessible and lightning fast",
  "Secure authentication and data protection",
  "Dark and light theme support",
];

/*
  Projects shown in the carousel (order: newProjects, projects, moreProjects).
  - "external: true" opens the live site in a new tab; otherwise `link` is a router path.
  - `image` can be a path such as "/images/amcol-project.png".
  - The old "Circulogy Platform" card was removed because "Circulogy" below replaces it,
    so the same project is not shown twice. Konsole Group is also listed only once.
*/

// Live screenshot of each site's hero section (top of the homepage), so the cards show
// real images with no files to add. For production, save your own screenshots in
// /public/images/projects/ and use e.g. image: "/images/projects/circulogy.jpg" instead.
const shot = (url) =>
  `https://s.wordpress.com/mshots/v1/${encodeURIComponent(url)}?w=1400&h=900`;

const newProjects = [
  {
    title: "Circulogy",
    meta: "Urban Mining · Website",
    link: "https://circulogy.com/",
    external: true,
    image: shot("https://circulogy.com/"),
    bg: "from-emerald-700 to-emerald-950",
  },
  {
    title: "Bhramantoo",
    meta: "Travel & Tours · Website",
    link: "https://bhramantoo.com/",
    external: true,
    image: shot("https://bhramantoo.com/"),
    bg: "from-amber-600 to-orange-900",
  },
  {
    title: "Konsole Group",
    meta: "Corporate · Website",
    link: "https://www.konsolegroup.com/",
    external: true,
    image: shot("https://www.konsolegroup.com/"),
    bg: "from-slate-600 to-slate-900",
  },
];

const projects = [
  {
    title: "AMCOL Hardware Store",
    meta: "E-Commerce · React · Node.js",
    kind: "browser",
    image: "/work/amcolwebsite.png", // e.g. "/images/amcol-project.png"
    bg: "from-[#3a1f15] to-[#f05a2d]",
    link: "https://www.amcolhardwarett.com/",
  },
];

const moreProjects = [
  {
    title: "Rodez Flow",
    meta: "Web Application",
    link: "https://rodezflow.in/", // replace with the Rodez Flow URL or route
    image: "/work/rodezflow.png",
    bg: "from-[#3a2118] to-[#1c120e]",
  },
];

const faqs = [
  {
    q: "How long does a website project take?",
    a: "Most business websites take 3–6 weeks depending on pages and features. Custom web apps and e-commerce stores may take 8–12 weeks.",
  },
  {
    q: "Will my website work on mobile devices?",
    a: "Yes. Every website we build is fully responsive and tested on phones, tablets, laptops and large desktop screens.",
  },
  {
    q: "Do you provide support after launch?",
    a: "Yes. We offer maintenance plans that cover updates, security monitoring, backups and quick fixes whenever you need them.",
  },
  {
    q: "Can I update the content myself?",
    a: "Absolutely. We can add an easy admin panel or CMS so you can edit pages, publish blogs and manage products without any code.",
  },
  {
    q: "Which technologies do you use?",
    a: "We mainly work with React, Tailwind CSS, Node.js, Express and MySQL, and deploy with Docker and modern CI/CD pipelines.",
  },
];

/* ------------------------------------------------------------------ */
/* Shared animation helpers                                            */
/* ------------------------------------------------------------------ */

const EASE = [0.22, 1, 0.36, 1];

/* Scroll-into-view reveal */
function Reveal({ children, delay = 0, y = 40, className = "" }) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: reduce ? 0 : y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{
        duration: reduce ? 0 : 0.7,
        delay: reduce ? 0 : delay,
        ease: EASE,
      }}
    >
      {children}
    </motion.div>
  );
}

/* Letter-by-letter reveal for headings */
function Letters({ text }) {
  const reduce = useReducedMotion();

  const letter = {
    hidden: { opacity: 0, y: reduce ? 0 : 22 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: reduce ? 0 : 0.45, ease: EASE },
    },
  };

  return text.split(" ").map((word, wi) => (
    <span key={`${word}-${wi}`}>
      <span className="inline-block whitespace-nowrap">
        {word.split("").map((char, ci) => (
          <motion.span key={ci} variants={letter} className="inline-block">
            {char}
          </motion.span>
        ))}
      </span>{" "}
    </span>
  ));
}

function Heading({ plain, accent, as = "h2", className = "" }) {
  const reduce = useReducedMotion();
  const Tag = motion[as];

  return (
    <Tag
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      variants={{
        hidden: {},
        visible: {
          transition: { staggerChildren: reduce ? 0 : 0.02 },
        },
      }}
    >
      <Letters text={plain} />
      {accent && (
        <span className="text-[#f05a2d]">
          <Letters text={accent} />
        </span>
      )}
    </Tag>
  );
}

/* Number count-up */
function CountUp({ to, suffix = "", duration = 1.6 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const reduce = useReducedMotion();
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;

    if (reduce) {
      setValue(to);
      return;
    }

    let raf;
    let start;

    const step = (t) => {
      if (start === undefined) start = t;
      const p = Math.min((t - start) / (duration * 1000), 1);
      setValue(Math.round(to * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(step);
    };

    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [inView, reduce, to, duration]);

  return (
    <span ref={ref}>
      {value}
      {suffix}
    </span>
  );
}

function Eyebrow({ children, center = false }) {
  return (
    <div
      className={`flex items-center gap-2.5 text-[12px] font-semibold uppercase tracking-[0.14em] text-[color:var(--wd-soft)] ${
        center ? "justify-center" : ""
      }`}
    >
      <span className="h-2 w-2 rounded-full bg-[#f05a2d]" aria-hidden="true" />
      {children}
    </div>
  );
}

const sectionHeadClass =
  "mt-4 text-[32px] font-extrabold leading-[1.12] tracking-tight sm:text-[40px] lg:text-[46px]";

const containerClass = "mx-auto w-full max-w-[1240px] px-5 sm:px-6";

/* ------------------------------------------------------------------ */
/* Hero                                                                */
/* ------------------------------------------------------------------ */

function FloatChip({ className, icon: Icon, bg, children, delay = 0 }) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      className={`absolute z-20 flex items-center gap-2.5 rounded-2xl bg-white px-3.5 py-2.5 text-[12px] font-bold text-[#1c1c1c] shadow-[0_20px_40px_rgba(0,0,0,.4)] sm:px-4 sm:py-3 sm:text-[14px] ${className}`}
      animate={reduce ? undefined : { y: [0, -9, 0] }}
      transition={{
        duration: 3.6,
        delay,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    >
      <span
        className="flex h-7 w-7 items-center justify-center rounded-full text-white sm:h-[30px] sm:w-[30px]"
        style={{ background: bg }}
      >
        <Icon className="h-3.5 w-3.5" />
      </span>
      {children}
    </motion.div>
  );
}

function HeroVisual() {
  return (
    <div className="relative mx-auto h-[360px] w-full max-w-[580px] sm:h-[480px] lg:h-[520px]">
      {/* Main Image */}
      <div className="absolute inset-0 overflow-hidden rounded-[28px]">
        <img
          src="/work/hero-visual.png"
          alt="Rodez Web Technologies web development and digital marketing"
          className="h-full w-full object-cover object-center"
        />

        {/* Image overlay */}
        <div className="absolute inset-0 bg-black/10" />
      </div>

      {/* Floating Chips */}
      <FloatChip
        className="left-[-2%] top-[66%]"
        icon={FiCheck}
        bg="#000000"
        delay={0.2}
      >
        Lighthouse 98/100
      </FloatChip>

      <FloatChip
        className="right-[2%] top-[5%]"
        icon={FiZap}
        bg="#000000"
        delay={0.6}
      >
        0.8s Load Time
      </FloatChip>

      <FloatChip
        className="left-[36%] top-[84%]"
        icon={FiTrendingUp}
        bg="#000000"
        delay={1}
      >
        +240% Leads
      </FloatChip>
    </div>
  );
}

function Hero() {
  const reduce = useReducedMotion();

  return (
    <section className="relative overflow-hidden pb-20 pt-[132px] sm:pb-24 sm:pt-[160px] lg:pb-28 lg:pt-[188px]">
      <HeroBackground />

      <div
        className={`${containerClass} relative grid items-center gap-14 lg:grid-cols-[1.05fr_1fr] lg:gap-10`}
      >
        <div>
          <HeroBadge>Web Development</HeroBadge>
          <motion.h1
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: reduce ? 0 : 0.022 } },
            }}
            className="mt-6 text-[40px] font-extrabold leading-[1.05] tracking-[-0.03em] sm:text-[56px] lg:text-[68px]"
          >
            <Letters text="Websites That " />
            <span className="rw-grad-text">
              <Letters text="Convert" />
            </span>{" "}
            <Letters text="Visitors Into Customers" />
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: reduce ? 0 : 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduce ? 0 : 0.7, delay: reduce ? 0 : 0.5 }}
            className="mt-6 max-w-[560px] text-base leading-relaxed text-[color:var(--wd-soft)] sm:text-lg"
          >
            We design and build fast, secure and beautifully responsive websites
            using React, Node.js and modern cloud tooling — made to grow your
            brand and your revenue.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: reduce ? 0 : 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduce ? 0 : 0.7, delay: reduce ? 0 : 0.65 }}
            className="mt-9 flex flex-wrap gap-4"
          >
            <HeroButton to="/contact">
              Start Your Project <FiArrowRight />
            </HeroButton>
            <HeroButton ghost to="#our-work">
              <FiPlay /> View Our Work
            </HeroButton>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: reduce ? 0 : 0.8, delay: reduce ? 0 : 0.85 }}
            className="mt-12 flex flex-wrap gap-x-9 gap-y-5 border-t border-[color:var(--wd-line)] pt-7"
          >
            {heroStats.map((s) => (
              <div key={s.label}>
                <b className="block text-[28px] font-extrabold sm:text-3xl">
                  {s.value}
                </b>
                <span className="text-[13px] text-[color:var(--wd-soft)]">
                  {s.label}
                </span>
              </div>
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, x: reduce ? 0 : 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: reduce ? 0 : 0.9, delay: reduce ? 0 : 0.3, ease: EASE }}
        >
          <HeroVisual />
        </motion.div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Logo strip                                                          */
/* ------------------------------------------------------------------ */

function LogoStrip() {
  return (
    <section className="w-full overflow-hidden bg-[#fff8f3] py-4">
      <style>{`
        @keyframes logo-scroll {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
      `}</style>

      <div className="[mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
        <ul className="flex w-max animate-[logo-scroll_40s_linear_infinite] hover:[animation-play-state:paused]">
          {/* list is repeated 4 times so the loop has no gap on wide screens */}
          {[1, 2, 3, 4]
            .flatMap(() => BRAND_LOGOS) // same brands as the home page
            .map(({ name, src }, i) => (
              <li
                key={i}
                aria-hidden={i >= BRAND_LOGOS.length}
                className="mr-3 flex h-16 w-40 shrink-0 items-center justify-center rounded-2xl border border-[#eee3dc] bg-white px-5 sm:mr-5 sm:h-20 sm:w-52"
              >
                {src ? (
                  <img
                    src={src}
                    alt={i >= BRAND_LOGOS.length ? "" : name}
                    className="max-h-12 max-w-full object-contain sm:max-h-14"
                  />
                ) : (
                  <span className="text-base font-bold text-neutral-800">{name}</span>
                )}
              </li>
            ))}
        </ul>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* What we build                                                       */
/* ------------------------------------------------------------------ */

function Services() {
  const reduce = useReducedMotion();

  return (
    <section className="py-20 sm:py-24 lg:py-28">
      <div className={containerClass}>
        <div className="mb-12 flex flex-col gap-6 lg:mb-14 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <Eyebrow>What We Build</Eyebrow>
            <Heading
              plain="Web Solutions Built "
              accent="Around Your Goals"
              className={sectionHeadClass}
            />
          </div>

          <Reveal className="max-w-[430px]">
            <p className="text-base leading-relaxed text-[color:var(--wd-soft)] sm:text-[17px]">
              From a single landing page to complex web platforms, we engineer
              experiences that look sharp and perform even better.
            </p>
          </Reveal>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => {
            const Icon = s.icon;

            return (
              <motion.article
                key={s.title}
                initial={{ opacity: 0, y: reduce ? 0 : 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  duration: reduce ? 0 : 0.65,
                  delay: reduce ? 0 : (i % 3) * 0.12,
                  ease: EASE,
                }}
                whileHover={reduce ? undefined : { y: -8 }}
                onMouseMove={(e) => {
                  const box = e.currentTarget.getBoundingClientRect();
                  e.currentTarget.style.setProperty("--x", `${e.clientX - box.left}px`);
                  e.currentTarget.style.setProperty("--y", `${e.clientY - box.top}px`);
                }}
                className={`wd-card group relative overflow-hidden rounded-[22px] border border-[color:var(--wd-line)] p-8 transition-[border-color,box-shadow] duration-300 hover:border-[#f15a2b]/70 hover:shadow-[0_20px_50px_-20px_rgba(241,90,43,0.55)] ${
                  s.highlight
                    ? "bg-gradient-to-br from-[#3a2118] to-[color:var(--wd-card)]"
                    : "bg-[color:var(--wd-card)]"
                }`}
              >
                {/* glow that follows the cursor */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(280px_circle_at_var(--x,50%)_var(--y,50%),rgba(241,90,43,0.18),transparent_70%)] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                />
                {/* line that draws along the bottom */}
                <div
                  aria-hidden="true"
                  className="absolute bottom-0 left-0 h-1 w-full origin-left scale-x-0 bg-[#f15a2b] transition-transform duration-500 group-hover:scale-x-100 motion-reduce:transition-none"
                />

                <span className="absolute right-7 top-5 text-[54px] font-extrabold leading-none text-[color:var(--wd-text)]/5 transition duration-300 group-hover:-translate-x-1 group-hover:text-[#f15a2b]/25">
                  {String(i + 1).padStart(2, "0")}
                </span>

                <div
                  className={`mb-6 flex h-14 w-14 items-center justify-center rounded-2xl ${ICON_COLOR} text-white transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6`}
                >
                  <Icon className="h-6 w-6" />
                </div>

                <h3
                  className={`mb-3 text-[22px] font-bold ${
                    s.highlight ? "text-white" : ""
                  }`}
                >
                  {s.title}
                </h3>

                <p
                  className={`text-[15px] leading-relaxed ${
                    s.highlight ? "text-white/70" : "text-[color:var(--wd-soft)]"
                  }`}
                >
                  {s.text}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {s.tags.map((t) => (
                    <span
                      key={t}
                      className={`rounded-full border px-3 py-1.5 text-[12px] transition-colors duration-300 group-hover:border-[#f15a2b]/50 ${
                        s.highlight
                          ? "border-white/15 text-white/70"
                          : "border-[color:var(--wd-line)] text-[color:var(--wd-soft)]"
                      }`}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Stats band                                                          */
/* ------------------------------------------------------------------ */

function StatsBand() {
  return (
    <section className="bg-gradient-to-br from-[#ff7a4d] to-[#f05a2d] py-14 text-white sm:py-16">
      <div
        className={`${containerClass} grid grid-cols-2 gap-y-10 text-center lg:grid-cols-4`}
      >
        {stats.map((s, i) => (
          <Reveal
            key={s.label}
            delay={i * 0.1}
            y={24}
            className={i > 0 ? "lg:border-l lg:border-white/30" : ""}
          >
            <b className="block text-[40px] font-extrabold tracking-tight sm:text-5xl lg:text-[58px]">
              {s.text ? s.text : <CountUp to={s.to} suffix={s.suffix} />}
            </b>
            <span className="text-sm font-semibold opacity-90 sm:text-[15px]">
              {s.label}
            </span>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Process                                                             */
/* ------------------------------------------------------------------ */

function Process() {
  const reduce = useReducedMotion();
  const sectionRef = useRef(null);
  const timerRef = useRef(null);
  const phaseRef = useRef("idle");
  const [active, setActive] = useState(-1);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const stop = () => {
      clearInterval(timerRef.current);
      timerRef.current = null;
    };

    const start = () => {
      if (reduce || phaseRef.current !== "idle") return;
      phaseRef.current = "running";
      let i = 0;
      setActive(0);
      timerRef.current = setInterval(() => {
        i += 1;
        setActive(i);
        if (i >= steps.length - 1) {
          stop();
          phaseRef.current = "done";
        }
      }, 1100);
    };

    const reset = () => {
      stop();
      phaseRef.current = "idle";
      setActive(-1);
    };

    if (reduce) {
      setActive(steps.length - 1);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio >= 0.3) start();
        else if (entry.intersectionRatio === 0) reset();
      },
      { threshold: [0, 0.3] }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      stop();
    };
  }, [reduce]);

  const progress = (Math.max(active, 0) / (steps.length - 1)) * 80;

  return (
    <section ref={sectionRef} className="bg-[color:var(--wd-bg2)] py-20 sm:py-24 lg:py-28">
      <div className={containerClass}>
        <div className="mb-16 text-center">
          <Eyebrow center>Our Process</Eyebrow>
          <Heading
            plain="The Roadmap Behind "
            accent="Every Website"
            className={sectionHeadClass}
          />
        </div>

        <div className="relative grid gap-10 sm:grid-cols-2 md:grid-cols-5 md:gap-4">
          {/* dashed connector */}
          <div
            className="absolute left-[8%] right-[8%] top-[34px] hidden h-0.5 opacity-50 md:block"
            style={{
              background:
                "repeating-linear-gradient(90deg,#f05a2d 0 8px,transparent 8px 16px)",
            }}
            aria-hidden="true"
          />
          <div
            className="absolute left-[8%] top-[34px] hidden h-0.5 bg-[#f05a2d] transition-all duration-1000 ease-in-out md:block"
            style={{ width: `${progress * 1.05}%` }}
            aria-hidden="true"
          />

          {steps.map((s, i) => (
            <div key={s.title} className="group relative text-center">
              <div
                  className={`relative mx-auto mb-6 flex h-[68px] w-[68px] items-center justify-center rounded-full border-2 border-[#f05a2d] text-xl font-extrabold transition-all duration-500 ease-out ${
                    i === active
                      ? "scale-110 bg-[#f05a2d] text-white shadow-[0_0_28px_rgba(255,107,61,0.65)]"
                      : i < active
                        ? "bg-[#ffd9cc] text-[#f05a2d]"
                        : "bg-[color:var(--wd-bg)] text-[#f05a2d]"
                }`}
              >
                {String(i + 1).padStart(2, "0")}
              </div>

                <h4 className={`mb-2.5 text-[19px] font-bold transition-colors duration-500 ${i === active ? "text-[#f05a2d]" : ""}`}>{s.title}</h4>

                <p className={`px-2 text-sm leading-relaxed transition-colors duration-500 ${i === active ? "text-[color:var(--wd-text)]" : "text-[color:var(--wd-soft)]"}`}>
                {s.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Technology                                                          */
/* ------------------------------------------------------------------ */

function TechStack() {
  const reduce = useReducedMotion();

  return (
    <section className="py-20 sm:py-24 lg:py-28">
      <div
        className={`${containerClass} grid items-center gap-14 lg:grid-cols-[1fr_1.15fr] lg:gap-16`}
      >
        <div>
          <Eyebrow>Technology</Eyebrow>
          <Heading
            plain="Modern Stack, "
            accent="Reliable Results"
            className={sectionHeadClass}
          />

          <ul className="mt-8 grid gap-4">
            {checks.map((c, i) => (
              <Reveal key={c} delay={i * 0.08} y={20}>
                <li className="flex items-center gap-3.5 text-base text-[color:var(--wd-soft)]">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#f05a2d]/20 text-[#f05a2d]">
                    <FiCheck className="h-3.5 w-3.5" />
                  </span>
                  {c}
                </li>
              </Reveal>
            ))}
          </ul>

          <Link
            to="/contact"
            className="wd-btn mt-9 inline-flex items-center gap-2.5 rounded-full bg-gradient-to-br from-[#ff7a4d] to-[#f05a2d] px-7 py-3.5 text-[15px] font-bold text-white shadow-[0_10px_30px_rgba(240,90,45,.35)]"
          >
            Get a Free Consultation <FiArrowRight />
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {techStack.map((t, i) => {
            const Icon = t.icon;

            return (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, scale: reduce ? 1 : 0.85 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{
                  duration: reduce ? 0 : 0.5,
                  delay: reduce ? 0 : i * 0.06,
                  ease: EASE,
                }}
                whileHover={reduce ? undefined : { y: -6 }}
                style={{ "--tech": t.color }}
                className="wd-card wd-tech rounded-[18px] border border-[color:var(--wd-line)] bg-[color:var(--wd-card)] px-3 py-6 text-center text-sm font-semibold"
              >
                <span className="wd-tech-icon relative mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-[14px] bg-black/30">
                  <Icon className="h-6 w-6" style={{ color: t.color }} />
                </span>
                {t.name}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Selected work (carousel)                                            */
/* ------------------------------------------------------------------ */

function ProjectVisual({ kind }) {
  if (kind === "phone") {
    return (
      <div className="absolute left-1/2 top-10 h-[300px] w-[180px] -translate-x-1/2 rounded-[30px] border-[3px] border-[#3a3a3a] bg-[#0f0f0f] p-2.5 transition-transform duration-500 group-hover:-translate-y-2">
        <div className="h-full rounded-[22px] bg-white p-3">
          <div className="h-[70px] rounded-xl bg-gradient-to-br from-[#ff7a4d] to-[#f05a2d]" />
        </div>
      </div>
    );
  }

  return (
    <div className="absolute left-[8%] top-[17%] w-[72%] rounded-2xl bg-white shadow-[0_30px_60px_rgba(0,0,0,.4)] transition-transform duration-500 group-hover:-translate-y-2 group-hover:scale-[1.02]">
      <div className="h-[30px] rounded-t-2xl bg-[#f1f1f1]" />
      <div className="m-3.5 h-[90px] rounded-[10px] bg-[#1c1c1c]" />
      <div className="mx-3.5 mb-3.5 flex gap-2.5">
        <div className="h-[60px] flex-1 rounded-[10px] bg-[#f1f1f1]" />
        <div className="h-[60px] flex-1 rounded-[10px] bg-[#f1f1f1]" />
        <div className="h-[60px] flex-1 rounded-[10px] bg-[#f1f1f1]" />
      </div>
    </div>
  );
}

const SLIDE_MS = 3000; // time each step stays on screen

// 2 cards at a time from the lg breakpoint up (1024px), 1 card below
function usePerView() {
  const [perView, setPerView] = useState(1);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const update = () => setPerView(mq.matches ? 2 : 1);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  return perView;
}

// Screenshot sits on top of the gradient / ProjectVisual. If it fails to load, it is
// removed and the fallback underneath shows instead.
function ProjectImage({ src, alt, top }) {
  const [failed, setFailed] = useState(false);
  if (failed) return null;

  return (
    <img
      src={src}
      alt={alt}
      loading="eager"
      onError={() => setFailed(true)}
      className={`absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105 ${
        top ? "object-top" : "object-center"
      }`}
    />
  );
}

const ctrlBtn =
  "wd-btn inline-flex h-12 w-12 items-center justify-center rounded-full border border-[color:var(--wd-text)]/25 text-lg hover:border-[#f05a2d] hover:text-[#f05a2d]";


function Projects() {
  const reduce = useReducedMotion();
  const perView = usePerView();

  const all = useMemo(
    () => [...newProjects, ...projects, ...moreProjects],
    []
  );

  const total = all.length;

  const [index, setIndex] = useState(0);
  const [hovered, setHovered] = useState(false);

  const maxIndex = Math.max(0, total - perView);
  const current = Math.min(index, maxIndex);

  const next = () =>
    setIndex((i) => (i >= maxIndex ? 0 : i + 1));

  const prev = () =>
    setIndex((i) => (i <= 0 ? maxIndex : i - 1));

  // Automatic carousel movement
  const autoplay = !reduce && !hovered && maxIndex > 0;

  useEffect(() => {
    if (!autoplay) return;

    const timer = setTimeout(next, SLIDE_MS);
    return () => clearTimeout(timer);

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoplay, current, maxIndex]);

  return (
    <section id="our-work" className="pb-20 pt-4 sm:pb-24 lg:pb-28">
      <div className={containerClass}>
        <div className="mb-12">
          <Eyebrow>Selected Work</Eyebrow>

          <Heading
            plain="Projects We're "
            accent="Proud Of"
            className={sectionHeadClass}
          />
        </div>

        {/* Project carousel */}
        <div
          role="region"
          aria-roledescription="carousel"
          aria-label="Selected projects"
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          onFocus={() => setHovered(true)}
          onBlur={() => setHovered(false)}
        >
          <div className="relative">

            {/* LEFT ARROW */}
            {maxIndex > 0 && (
              <button
                type="button"
                onClick={prev}
                aria-label="Previous projects"
                className={`${ctrlBtn} absolute left-0 top-1/2 z-20 -translate-y-1/2 bg-[color:var(--wd-card)] shadow-xl`}
              >
                <FiArrowLeft />
              </button>
            )}

            {/* RIGHT ARROW */}
            {maxIndex > 0 && (
              <button
                type="button"
                onClick={next}
                aria-label="Next projects"
                className={`${ctrlBtn} absolute right-0 top-1/2 z-20 -translate-y-1/2 bg-[color:var(--wd-card)] shadow-xl`}
              >
                <FiArrowRight />
              </button>
            )}

            {/* CARDS */}
            <div className="mx-14 overflow-hidden py-3 sm:mx-16">
              <motion.div
                className="flex"
                animate={{
                  x: `-${current * (100 / perView)}%`,
                }}
                transition={{
                  duration: reduce ? 0 : 0.7,
                  ease: EASE,
                }}
              >
                {all.map((p, i) => {
                  const visible =
                    i >= current && i < current + perView;

                  const CardLink = p.external ? "a" : Link;

                  const linkProps = p.external
                    ? {
                        href: p.link,
                        target: "_blank",
                        rel: "noopener noreferrer",
                      }
                    : { to: p.link };

                  return (
                    <div
                      key={p.title}
                      role="group"
                      aria-roledescription="slide"
                      aria-label={`${i + 1} of ${total}`}
                      aria-hidden={!visible}
                      className="shrink-0 px-3"
                      style={{ width: `${100 / perView}%` }}
                    >
                      <CardLink
                        {...linkProps}
                        tabIndex={visible ? undefined : -1}
                        className="wd-card group block overflow-hidden rounded-3xl border border-[color:var(--wd-line)] bg-[color:var(--wd-card)]"
                      >
                        <div
                          className={`relative h-[260px] overflow-hidden bg-gradient-to-br sm:h-[300px] ${p.bg}`}
                        >
                          {p.kind ? (
                            <ProjectVisual kind={p.kind} />
                          ) : (
                            <span className="absolute inset-0 flex items-center justify-center text-3xl font-extrabold text-white/80">
                              {p.title}
                            </span>
                          )}

                          {p.image && (
                            <ProjectImage
                              src={p.image}
                              alt={`${p.title} homepage`}
                              top={p.external}
                            />
                          )}
                        </div>

                        <div className="flex items-center justify-between px-7 py-6">
                          <div>
                            <h4 className="text-xl font-bold">
                              {p.title}
                            </h4>

                            <span className="text-sm text-[color:var(--wd-soft)]">
                              {p.meta}
                            </span>
                          </div>

                          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#f05a2d] text-white transition-transform duration-300 group-hover:rotate-45">
                            <FiArrowUpRight className="h-5 w-5" />
                          </span>
                        </div>

                        {p.external && (
                          <span className="sr-only">
                            (opens in a new tab)
                          </span>
                        )}
                      </CardLink>
                    </div>
                  );
                })}
              </motion.div>
            </div>
          </div>

          {/* Carousel dots */}
          {maxIndex > 0 && (
            <div className="mt-8 flex items-center justify-center gap-2">
              {Array.from({ length: maxIndex + 1 }, (_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setIndex(i)}
                  aria-label={`Go to projects ${i + 1}`}
                  aria-current={i === current}
                  className={`h-2.5 rounded-full transition-all duration-300 ${
                    i === current
                      ? "w-8 bg-[#f05a2d]"
                      : "w-2.5 bg-[color:var(--wd-text)]/25 hover:bg-[color:var(--wd-text)]/50"
                  }`}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* FAQ                                                                 */
/* ------------------------------------------------------------------ */

function Faqs() {
  const [open, setOpen] = useState(0);

  return (
    <section className="py-20 sm:py-24 lg:py-28">
      <div
        className={`${containerClass} grid gap-12 lg:grid-cols-[0.9fr_1.3fr] lg:gap-16`}
      >
        <div>
          <Eyebrow>FAQ</Eyebrow>
          <Heading
            plain="Frequently Asked "
            accent="Questions!"
            className={sectionHeadClass}
          />

          <Reveal>
            <p className="mb-8 mt-5 text-base leading-relaxed text-[color:var(--wd-soft)]">
              Still have questions? Our team is happy to help you plan the right
              solution.
            </p>

            <Link
              to="/contact"
              className="wd-btn inline-flex items-center gap-2.5 rounded-full bg-gradient-to-br from-[#ff7a4d] to-[#f05a2d] px-7 py-3.5 text-[15px] font-bold text-white shadow-[0_10px_30px_rgba(240,90,45,.35)]"
            >
              Talk to an Expert <FiArrowRight />
            </Link>
          </Reveal>
        </div>

        <div>
          {faqs.map((f, i) => {
            const isOpen = open === i;

            return (
              <Reveal key={f.q} delay={i * 0.07} y={24}>
                <div className="border-b border-[color:var(--wd-line)]">
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 py-6 text-left text-[17px] font-semibold transition-colors hover:text-[#f05a2d] sm:text-[19px]"
                  >
                    {f.q}

                    <span
                      className={`flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-full border transition-colors ${
                        isOpen
                          ? "border-[#f05a2d] bg-[#f05a2d] text-white"
                          : "border-[color:var(--wd-line)] text-[#f05a2d]"
                      }`}
                    >
                      {isOpen ? <FiMinus /> : <FiPlus />}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key="content"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: EASE }}
                        className="overflow-hidden"
                      >
                        <p className="max-w-[600px] pb-6 text-[15px] leading-[1.7] text-[color:var(--wd-soft)]">
                          {f.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Final call to action                                                */
/* ------------------------------------------------------------------ */

function CtaBanner() {
  return (
    <section className="pb-20 sm:pb-24 lg:pb-28">
      <div className={containerClass}>
        <Reveal>
          <div className="relative flex flex-col items-start justify-between gap-8 overflow-hidden rounded-[32px] border border-white/10 bg-gradient-to-br from-[#3a1f15] to-[#2a1a3f] p-8 text-white sm:p-12 lg:flex-row lg:items-center lg:p-20">
            <div
              className="pointer-events-none absolute -right-28 -top-40 h-[520px] w-[520px] rounded-full"
              style={{
                background:
                  "radial-gradient(circle, rgba(240,90,45,.5), transparent 70%)",
              }}
              aria-hidden="true"
            />

            <div className="relative">
              <div className="flex items-center gap-2.5 text-[12px] font-semibold uppercase tracking-[0.14em] text-white/70">
                <span className="h-2 w-2 rounded-full bg-[#f05a2d]" />
                Let's Work Together
              </div>

              <h2 className="mt-4 max-w-[640px] text-[32px] font-extrabold leading-[1.12] tracking-tight sm:text-[42px] lg:text-[50px]">
                Ready to build a website that{" "}
                <span className="text-[#f05a2d]">works for you?</span>
              </h2>

              <p className="mt-4 text-base text-white/70 sm:text-lg">
                Tell us about your idea and get a free quote within 24 hours.
              </p>
            </div>

            <Link
              to="/contact"
              className="wd-btn relative inline-flex items-center gap-2.5 rounded-full bg-gradient-to-br from-[#ff7a4d] to-[#f05a2d] px-8 py-4 text-base font-bold text-white shadow-[0_10px_30px_rgba(240,90,45,.35)] sm:px-10 sm:py-5 sm:text-[17px]"
            >
              Got a Project in Mind? <FiArrowRight />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

/*
  Navbar and Footer are NOT included on purpose — render them in your
  layout / App.jsx so they are shared by every page.
*/
export default function WebDevelopment() {
  return (
    <main data-nav-offset className="wd-root -mt-[var(--nav-h)] w-full overflow-x-clip bg-[color:var(--wd-bg)] font-['Manrope',sans-serif] text-[color:var(--wd-text)]">
      <style>{`
        .wd-root {
          --wd-bg: #1c1c1c;
          --wd-bg2: #232323;
          --wd-card: #2a2a2a;
          --wd-line: rgba(255,255,255,.09);
          --wd-text: #ffffff;
          --wd-soft: rgba(255,255,255,.68);
          transition: background-color .3s ease, color .3s ease;
        }

        html.light .wd-root {
          --wd-bg: #ffffff;
          --wd-bg2: #f6f6f6;
          --wd-card: #f1f1f1;
          --wd-line: rgba(0,0,0,.08);
          --wd-text: #1c1c1c;
          --wd-soft: rgba(28,28,28,.7);
        }

        .wd-card {
          transition: box-shadow .35s ease, border-color .35s ease, background-color .3s ease;
        }

        .wd-card:hover {
          border-color: rgba(240,90,45,.55);
          box-shadow: 0 18px 40px rgba(0,0,0,.18);
        }

        /* Tech stack tiles: on hover the icon box lights up in the
           technology's own colour (--tech) and sends out one ring */
        .wd-tech-icon {
          transition: transform .45s cubic-bezier(.34,1.56,.64,1), background-color .3s ease, box-shadow .35s ease;
        }

        .wd-tech-icon svg {
          transition: transform .45s cubic-bezier(.34,1.56,.64,1);
        }

        .wd-tech-icon::after {
          content: "";
          position: absolute;
          inset: 0;
          border-radius: inherit;
          border: 2px solid var(--tech);
          opacity: 0;
          pointer-events: none;
        }

        @media (hover: hover) {
          .wd-tech:hover {
            border-color: color-mix(in srgb, var(--tech) 55%, transparent);
          }

          .wd-tech:hover .wd-tech-icon {
            transform: scale(1.14) rotate(-6deg);
            background-color: #141414;
            box-shadow:
              inset 0 0 0 1px color-mix(in srgb, var(--tech) 60%, transparent),
              0 10px 28px -4px color-mix(in srgb, var(--tech) 55%, transparent);
          }

          .wd-tech:hover .wd-tech-icon svg {
            transform: scale(1.12) rotate(6deg);
          }

          .wd-tech:hover .wd-tech-icon::after {
            animation: wdTechRing .8s ease-out;
          }
        }

        @keyframes wdTechRing {
          from { opacity: .8; transform: scale(1); }
          to { opacity: 0; transform: scale(1.7); }
        }

        .wd-btn {
          transition: transform .25s ease, box-shadow .25s ease, color .25s ease, border-color .25s ease;
        }

        .wd-btn:hover {
          transform: translateY(-3px);
        }

        .wd-btn:focus-visible {
          outline: 2px solid #f05a2d;
          outline-offset: 3px;
        }

        @media (prefers-reduced-motion: reduce) {
          .wd-root,
          .wd-card,
          .wd-btn {
            transition: none !important;
          }

          .wd-btn:hover,
          .wd-tech:hover .wd-tech-icon,
          .wd-tech:hover .wd-tech-icon svg {
            transform: none !important;
          }

          .wd-tech:hover .wd-tech-icon::after {
            animation: none !important;
          }
        }
      `}</style>

      <Hero />
      <LogoStrip />
      <Services />
      <StatsBand />
      <Process />
      <TechStack />
      <Projects />
      <Faqs />
      <CtaBanner />
    </main>
  );
}

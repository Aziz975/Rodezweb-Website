import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  motion,
  AnimatePresence,
  useInView,
  useReducedMotion,
} from "framer-motion";
import {
  FiArrowRight,
  FiArrowUpRight,
  FiCheck,
  FiCloud,
  FiEdit3,
  FiLayout,
  FiMinus,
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
import TestimonialsSection from "../Home/TestimonialsSection";

/*
  Your existing testimonials carousel is reused here.
  Adjust the path if your folder structure is different.
*/

/* ------------------------------------------------------------------ */
/* Data                                                                */
/* ------------------------------------------------------------------ */

const heroStats = [
  { value: "150+", label: "Websites Launched" },
  { value: "98%", label: "Client Satisfaction" },
  { value: "3x", label: "Avg. Faster Load" },
];

const clientLogos = ["Circulogy", "AMCOL", "Konsole", "Pinnacle", "Driftwork"];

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

const projects = [
  {
    title: "AMCOL Hardware Store",
    meta: "E-Commerce · React · Node.js",
    kind: "browser",
    image: null, // e.g. "/images/amcol-project.png"
    bg: "from-[#3a1f15] to-[#f05a2d]",
    link: "/projects/amcol",
  },
  {
    title: "Circulogy Platform",
    meta: "Web App · Sustainability",
    kind: "phone",
    image: null, // e.g. "/images/circulogy-project.png"
    bg: "from-[#1f1a3f] to-[#8b5cf6]",
    link: "/projects/circulogy",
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
    <section className="relative overflow-hidden bg-[radial-gradient(900px_500px_at_80%_40%,rgba(240,90,45,.22),transparent_70%),radial-gradient(600px_400px_at_10%_0%,rgba(139,92,246,.16),transparent_70%)] pb-20 pt-14 sm:pb-24 sm:pt-20 lg:pb-28 lg:pt-24">
      <div
        className={`${containerClass} grid items-center gap-14 lg:grid-cols-[1.05fr_1fr] lg:gap-10`}
      >
        <div>
          <motion.p
            initial={{ opacity: 0, x: reduce ? 0 : -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: reduce ? 0 : 0.6 }}
            className="mb-6 text-sm text-[color:var(--wd-soft)]"
          >
            <Link to="/" className="hover:text-[#f05a2d]">
              Home
            </Link>{" "}
            /{" "}
            <Link to="/services" className="hover:text-[#f05a2d]">
              Services
            </Link>{" "}
            / <span className="text-[#f05a2d]">Web Development</span>
          </motion.p>

          <motion.h1
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: reduce ? 0 : 0.022 } },
            }}
            className="text-[40px] font-extrabold leading-[1.05] tracking-[-0.03em] sm:text-[56px] lg:text-[68px]"
          >
            <Letters text="Websites That " />
            <span className="bg-gradient-to-r from-[#ff7a4d] to-[#8b5cf6] bg-clip-text text-transparent">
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
            <Link
              to="/contact"
              className="wd-btn inline-flex items-center gap-2.5 rounded-full bg-gradient-to-br from-[#ff7a4d] to-[#f05a2d] px-7 py-3.5 text-[15px] font-bold text-white shadow-[0_10px_30px_rgba(240,90,45,.35)]"
            >
              Start Your Project <FiArrowRight />
            </Link>

            <a
              href="#our-work"
              className="wd-btn inline-flex items-center gap-2.5 rounded-full border border-[color:var(--wd-text)]/25 px-7 py-3.5 text-[15px] font-bold text-[color:var(--wd-text)] hover:border-[#f05a2d] hover:text-[#f05a2d]"
            >
              <FiPlay /> View Our Work
            </a>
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
    <section className="w-full overflow-hidden bg-white py-6">
      <svg
        viewBox="0 0 1869 590"
        className="block h-auto w-[200%] -ml-[60%] sm:w-[150%] sm:-ml-[25%] lg:ml-0 lg:w-full"
        role="img"
        aria-label="Our clients: brands we've helped grow"
      >
        <defs>
          {/* one wave shared by both bands */}
          <path
            id="logo-wave"
            d="M -260 220 C 0 120, 200 92, 360 96 C 660 100, 830 200, 1040 300 C 1180 368, 1290 388, 1440 388 C 1640 388, 1800 335, 2130 220"
          />
        </defs>

        {/* Orange band */}
        <use href="#logo-wave" fill="none" stroke="#F15A2D" strokeWidth="152" />

        {/* Pink band with moving text */}
        <g transform="translate(0 148)">
          <use href="#logo-wave" fill="none" stroke="#FFC9B5" strokeWidth="58" />
          <text
            fill="#111"
            fontSize="30"
            fontWeight="500"
            dominantBaseline="central"
            style={{ fontFamily: "Manrope, sans-serif" }}
          >
            <textPath href="#logo-wave" textLength="3960" lengthAdjust="spacing">
              {"Brands we’ve helped grow ✳\u00A0Our Clients ✳\u00A0".repeat(6)}
              <animate
                attributeName="startOffset"
                from="0"
                to="-660"
                dur="8s"
                repeatCount="indefinite"
              />
            </textPath>
          </text>
        </g>

        {/* Moving logo cards: add each logo path in the empty quotes */}
        {[1, 2]
          .flatMap(() => [
            ["KORRAJ", ""],
            ["Rudra Centre", ""],
            ["Nidal Jewels", ""],
            ["Zero Label", ""],
            ["Jain Ji", ""],
            ["La Diamantés", ""],
            ["Furrvita", ""],
            ["Konsole Group", ""],
          ])
          .map(([name, src], i) => (
            <g key={i}>
              <rect x="-66" y="-52" width="132" height="104" rx="22" fill="#fff" />
              {src ? (
                <image
                  href={src}
                  x="-54"
                  y="-38"
                  width="108"
                  height="76"
                  preserveAspectRatio="xMidYMid meet"
                />
              ) : (
                <text
                  textAnchor="middle"
                  dominantBaseline="central"
                  fontSize="15"
                  fontWeight="700"
                  fill="#111"
                >
                  {name}
                </text>
              )}
              <animateMotion
                dur="32s"
                begin={`-${i * 2}s`}
                repeatCount="indefinite"
                rotate="auto"
                calcMode="linear"
                keyPoints="1;0"
                keyTimes="0;1"
              >
                <mpath href="#logo-wave" />
              </animateMotion>
            </g>
          ))}
      </svg>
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
                className={`wd-card group relative overflow-hidden rounded-[22px] border border-[color:var(--wd-line)] p-8 ${
                  s.highlight
                    ? "bg-gradient-to-br from-[#3a2118] to-[color:var(--wd-card)]"
                    : "bg-[color:var(--wd-card)]"
                }`}
              >
                <span className="absolute right-7 top-5 text-[54px] font-extrabold leading-none text-[color:var(--wd-text)]/5">
                  {String(i + 1).padStart(2, "0")}
                </span>

                <div
                  className={`mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${s.gradient} text-white transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6`}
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
                    s.highlight
                      ? "text-white/70"
                      : "text-[color:var(--wd-soft)]"
                  }`}
                >
                  {s.text}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {s.tags.map((t) => (
                    <span
                      key={t}
                      className={`rounded-full border px-3 py-1.5 text-[12px] ${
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

  return (
    <section className="bg-[color:var(--wd-bg2)] py-20 sm:py-24 lg:py-28">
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

          {steps.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: reduce ? 0 : 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: reduce ? 0 : 0.6,
                delay: reduce ? 0 : i * 0.14,
                ease: EASE,
              }}
              className="group relative text-center"
            >
              <div
                className={`relative mx-auto mb-6 flex h-[68px] w-[68px] items-center justify-center rounded-full border-2 border-[#f05a2d] text-xl font-extrabold transition-all duration-300 group-hover:scale-110 group-hover:bg-[#f05a2d] group-hover:text-white ${
                  i === 2
                    ? "bg-[#f05a2d] text-white"
                    : "bg-[color:var(--wd-bg)] text-[#f05a2d]"
                }`}
              >
                {String(i + 1).padStart(2, "0")}
              </div>

              <h4 className="mb-2.5 text-[19px] font-bold">{s.title}</h4>

              <p className="px-2 text-sm leading-relaxed text-[color:var(--wd-soft)]">
                {s.text}
              </p>
            </motion.div>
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
                className="wd-card rounded-[18px] border border-[color:var(--wd-line)] bg-[color:var(--wd-card)] px-3 py-6 text-center text-sm font-semibold"
              >
                <span className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-[14px] bg-black/30">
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
/* Selected work                                                       */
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

function Projects() {
  const reduce = useReducedMotion();

  return (
    <section id="our-work" className="pb-20 pt-4 sm:pb-24 lg:pb-28">
      <div className={containerClass}>
        <div className="mb-12 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <Eyebrow>Selected Work</Eyebrow>
            <Heading
              plain="Projects We're "
              accent="Proud Of"
              className={sectionHeadClass}
            />
          </div>

          <Link
            to="/projects"
            className="wd-btn inline-flex w-fit items-center gap-2.5 rounded-full border border-[color:var(--wd-text)]/25 px-7 py-3.5 text-[15px] font-bold hover:border-[#f05a2d] hover:text-[#f05a2d]"
          >
            View All Projects <FiArrowRight />
          </Link>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr]">
          {projects.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: reduce ? 0 : 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: reduce ? 0 : 0.7,
                delay: reduce ? 0 : i * 0.15,
                ease: EASE,
              }}
            >
              <Link
                to={p.link}
                className="wd-card group block overflow-hidden rounded-3xl border border-[color:var(--wd-line)] bg-[color:var(--wd-card)]"
              >
                <div
                  className={`relative h-[260px] overflow-hidden bg-gradient-to-br sm:h-[300px] ${p.bg}`}
                >
                  {p.image ? (
                    <img
                      src={p.image}
                      alt={p.title}
                      loading="lazy"
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  ) : (
                    <ProjectVisual kind={p.kind} />
                  )}
                </div>

                <div className="flex items-center justify-between px-7 py-6">
                  <div>
                    <h4 className="text-xl font-bold">{p.title}</h4>
                    <span className="text-sm text-[color:var(--wd-soft)]">
                      {p.meta}
                    </span>
                  </div>

                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#f05a2d] text-white transition-transform duration-300 group-hover:rotate-45">
                    <FiArrowUpRight className="h-5 w-5" />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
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
export default function WebDevelopmentt() {
  return (
    <main className="wd-root w-full overflow-x-clip bg-[color:var(--wd-bg)] font-['Manrope',sans-serif] text-[color:var(--wd-text)]">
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

          .wd-btn:hover {
            transform: none !important;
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
      <TestimonialsSection />
      <Faqs />
      <CtaBanner />
    </main>
  );
}

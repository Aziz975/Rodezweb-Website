import { useRef } from "react";
import { HeroBackground, HeroBadge } from "../HeroTheme";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from "motion/react";

/* ----------------------------- CONTENT ----------------------------- */

const reasons = [
  {
    title: "Strategic Thinking",
    text: "Every design, campaign, and digital solution is created with a clear business objective in mind. We focus on outcomes, not just aesthetics.",
  },
  {
    title: "Modern & Creative Design",
    text: "We craft visually stunning digital experiences that capture attention and strengthen brand credibility.",
  },
  {
    title: "Results-Driven Approach",
    text: "Whether it’s generating leads, increasing sales, or improving user engagement, our solutions are built to deliver measurable impact.",
  },
  {
    title: "Complete Digital Solutions",
    text: "From website development and eCommerce stores to branding, content creation, and digital marketing, everything you need is available under one roof.",
  },
];

const steps = [
  {
    year: "2016",
    title: "The Beginning",
    text: "Rodez Web Technologies was founded by Aman Singh with a passion for technology, creativity, and helping businesses establish a strong digital presence. What began as a vision to make technology more accessible and meaningful has grown into a digital solutions company focused on innovation, quality, and delivering real business value.",
  },
  {
    year: "2018",
    title: "Building Trust",
    text: "Through consistent dedication, exceptional quality, and strong client relationships, the company steadily expanded its presence in the digital marketplace. By focusing on delivering innovative solutions, maintaining high standards, and building long-term partnerships, we earned the trust of clients across various industries.",
  },
  {
    year: "2021",
    title: "Expanding Services",
    text: "What began as a small venture focused primarily on web development gradually evolved into a full-service digital agency dedicated to helping businesses grow and succeed in the digital world. As technology and market demands continued to evolve, we expanded our expertise and services to provide complete digital solutions under one roof.",
  },
  {
    year: "Today",
    title: "Driving Digital Success",
    text: "Today, Rodez Web Technologies stands as a growing digital solutions partner, helping businesses of all sizes across the globe turn their ideas, goals, and visions into meaningful digital experiences. With a strong focus on innovation, creativity, and technology, we empower brands to establish a powerful online presence, connect with their target audiences, and achieve sustainable business growth.",
  },
];

/* ----------------------------- HELPERS ----------------------------- */

const ease = [0.22, 1, 0.36, 1];

// One shared fade-up, played once. Used sparingly so the timeline stays the star.
function Reveal({ children, className = "", delay = 0, reduced }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: reduced ? 0 : 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: reduced ? 0 : 0.7, ease, delay: reduced ? 0 : delay }}
    >
      {children}
    </motion.div>
  );
}

const rule = "border-[#4a4a4a] light:border-[#dedede]";
const muted = "text-[#d9d9d9] light:text-[#555555]";

/* ------------------------------- PAGE ------------------------------- */

export default function AboutUs() {
  const reduced = useReducedMotion();

  // Timeline line fills as the visitor scrolls through the journey.
  const timelineRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 65%", "end 70%"],
  });
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });

  return (
    <div
      data-nav-offset
      className="-mt-[var(--nav-h)] min-h-screen overflow-x-hidden bg-[#1e1e1e] font-['Plus_Jakarta_Sans',system-ui,sans-serif] text-[#fdfaf9] transition-colors duration-300 light:bg-[#fafafa] light:text-[#1c1c1c]"
    >
      {/* ============================ HERO ============================ */}
      <section className="relative overflow-hidden bg-[#1a1a1a] px-5 pb-14 pt-36 light:bg-white lg:pb-20 lg:pt-44">
        <HeroBackground glow="left-1/2" />

        <div className="relative z-10 mx-auto max-w-[1300px] text-center">
          <HeroBadge>About Us</HeroBadge>

          <h1
            className="rw-up mx-auto mt-7 max-w-[1100px] text-balance text-4xl font-extrabold leading-[1.08] sm:text-5xl lg:text-7xl"
            style={{ animationDelay: ".1s" }}
          >
            We Are a <span className="rw-grad-text">Digital Marketing Agency</span>{" "}
            For Visually Compelling Stories.
          </h1>

          <p
            className={`rw-up mx-auto mt-6 max-w-[56ch] text-lg leading-relaxed lg:mt-8 ${muted}`}
            style={{ animationDelay: ".25s" }}
          >
            Founded in 2016 by Aman Singh, we design, build, and market digital
            experiences that help businesses grow.
          </p>
        </div>
      </section>

      {/* ========================== HERO IMAGE ========================== */}
      <section className="px-5 lg:px-[4%]">
        <motion.div
          className="mx-auto max-w-[1620px] overflow-hidden rounded-[28px]"
          initial={reduced ? false : { opacity: 0, scale: 1.06 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: reduced ? 0 : 1.1, ease, delay: 0.3 }}
        >
          <img
            src="/images/digital-marketing.png"
            alt="Digital marketing agency team and services"
            width="1562"
            height="713"
            fetchPriority="high"
            className="block h-[260px] w-full object-cover sm:h-[380px] lg:h-auto"
          />
        </motion.div>
      </section>

      {/* ============================ INTRO ============================ */}
      <section className="px-6 pb-20 pt-20 lg:px-[7%] lg:pt-28">
        <div className={`mx-auto grid max-w-[1620px] gap-8 border-t pt-8 lg:grid-cols-[1fr_2fr] lg:gap-[50px] ${rule}`}>
          <Reveal reduced={reduced}>
            <h2 className="rw-subheading">Welcome to rodezweb</h2>
          </Reveal>

          <div>
            <Reveal reduced={reduced}>
              <h2 className="rw-heading mb-8 max-w-[18ch] lg:mb-10">
                We don’t just build websites. We build growth engines.
              </h2>
            </Reveal>

            <Reveal delay={0.1} reduced={reduced}>
              <p className={`rw-lead max-w-[62ch] ${muted}`}>
                At Rodezweb, we’re passionate about the digital landscape and
                dedicated to helping businesses thrive in the online realm. With
                a team of seasoned experts and a commitment to innovation, we
                offer a comprehensive suite of digital marketing services
                tailored to elevate your brand and maximize your online
                presence.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ========================= WHY CHOOSE US ========================= */}
      <section className="px-6 pb-20 lg:px-[7%] lg:pb-28">
        <div className={`mx-auto grid max-w-[1620px] gap-8 border-t pt-8 lg:grid-cols-[1fr_2fr] lg:gap-[50px] ${rule}`}>
          <Reveal reduced={reduced}>
            <h2 className="rw-subheading">Why choose us</h2>
          </Reveal>

          {/* Not a sequence, so no numbering: plain rows that light up on hover/focus */}
          <ul>
            {reasons.map((r, i) => (
              <motion.li
                key={r.title}
                initial={{ opacity: 0, y: reduced ? 0 : 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: reduced ? 0 : 0.6, ease, delay: reduced ? 0 : i * 0.06 }}
                className={`group grid gap-3 border-b py-8 first:pt-0 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:gap-10 ${rule}`}
              >
                <h3 className="rw-card-title transition-colors duration-300 group-hover:text-[#ef5d39]">
                  {r.title}
                </h3>
                <p className={`rw-text max-w-[56ch] ${muted}`}>{r.text}</p>
              </motion.li>
            ))}
          </ul>
        </div>
      </section>

      {/* ============================ JOURNEY ============================ */}
      <section className="px-6 pb-24 lg:px-[7%] lg:pb-32">
        <div className={`mx-auto max-w-[1620px] border-t pt-8 ${rule}`}>
          <Reveal reduced={reduced}>
            <h2 className="rw-subheading">Our journey</h2>
          </Reveal>

          <Reveal delay={0.08} reduced={reduced}>
            <h2 className="rw-heading mt-8 max-w-[20ch] lg:mt-10">
              From one vision to a growing digital agency
            </h2>
          </Reveal>

          <ol ref={timelineRef} className="relative mt-14 lg:mt-20">
            {/* track + scroll-filled line */}
            <span
              aria-hidden="true"
              className="absolute bottom-0 left-[7px] top-0 w-px bg-[#4a4a4a] light:bg-[#dedede] lg:left-[275px]"
            />
            <motion.span
              aria-hidden="true"
              style={{ scaleY: reduced ? 1 : fill }}
              className="absolute bottom-0 left-[7px] top-0 w-px origin-top bg-[#ef5d39] lg:left-[275px]"
            />

            {steps.map((s) => (
              <li
                key={s.year}
                className="relative grid gap-x-12 pb-14 last:pb-0 lg:grid-cols-[220px_1fr] lg:pb-20"
              >
                {/* node */}
                <motion.span
                  aria-hidden="true"
                  initial={{ backgroundColor: "rgba(239,93,57,0)" }}
                  whileInView={{ backgroundColor: "rgba(239,93,57,1)" }}
                  viewport={{ once: true, amount: 1, margin: "0px 0px -35% 0px" }}
                  transition={{ duration: reduced ? 0 : 0.4 }}
                  className="absolute left-0 top-3 z-10 h-[15px] w-[15px] rounded-full border-2 border-[#ef5d39] bg-[#1e1e1e] light:bg-[#fafafa] lg:left-[268px] lg:top-5"
                />

                <p className="mb-3 pl-10 text-4xl font-extrabold leading-none lg:sticky lg:top-28 lg:mb-0 lg:self-start lg:pl-0 lg:text-5xl">
                  {s.year}
                </p>

                <Reveal className="pl-10 lg:pl-12" reduced={reduced}>
                  <h3 className="rw-card-title mb-4">{s.title}</h3>
                  <p className={`rw-text max-w-[62ch] ${muted}`}>{s.text}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ============================== CTA ============================== */}
      <section className="px-6 pb-24 lg:px-[7%] lg:pb-32">
        <div className="relative mx-auto max-w-[1620px] overflow-hidden rounded-[28px] bg-[#272727]">
          <div aria-hidden="true" className="absolute inset-0">
            <div
              className="absolute inset-0 bg-cover bg-center bg-no-repeat"
              style={{ backgroundImage: "url('/images/about-background.png')" }}
            />
            <div className="absolute inset-0 bg-black/75" />
          </div>

          <div className="relative z-10 grid gap-10 p-8 sm:p-12 lg:grid-cols-[1fr_auto] lg:items-end lg:p-16">
            <Reveal reduced={reduced}>
              <h2 className="rw-heading mb-6 max-w-[18ch] !text-white">
                Ready to be part of our next chapter?
              </h2>
              <p className="rw-lead max-w-[60ch] !text-white/85">
                Over the years, Rodez Web Technologies has grown through
                innovation, dedication, and the trust of businesses that chose
                us as their digital partner. While we’ve come a long way since
                our founding in 2016, we believe the most exciting
                opportunities still lie ahead.
              </p>
            </Reveal>

            <motion.a
              href="/contact"
              whileHover={reduced ? {} : { y: -3 }}
              whileTap={reduced ? {} : { scale: 0.97 }}
              className="inline-flex w-full items-center justify-center rounded-full bg-[#ef5d39] px-9 py-4 text-lg font-semibold !text-white no-underline outline-none transition-colors hover:bg-[#d94e2c] focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black sm:w-auto"
            >
              Start your project
            </motion.a>
          </div>
        </div>
      </section>
    </div>
  );
}

import { useState } from "react";
import { motion } from "motion/react";

/* ---------- Approach Cards ---------- */

const approachCards = [
  {
    title: "Strategy & Vision",
    text: "We begin with a clear understanding of your business, goals, audience, and long-term vision to build a strong foundation for growth.",
    tags: ["Strategy", "Research", "Vision"],
    button: "Explore Strategy",
    image: "/images/homeimg1.png",
  },
  {
    title: "Creative & Design",
    text: "We transform ideas into meaningful visual experiences through creative design, thoughtful branding, and engaging digital interfaces.",
    tags: ["Branding", "UI/UX", "Creative"],
    button: "Explore Design",
    image: "/images/homeimg2.png",
  },
  {
    title: "Development & Growth",
    text: "We bring ideas to life with modern technology, scalable development, and digital experiences designed for long-term growth.",
    tags: ["Development", "Technology", "Growth"],
    button: "Explore Development",
    image: "/images/homeimg3.png",
  },
];


const avatars = [
  "/images/avtar1.png",
  "/images/avtar2.png",
  "/images/avtar3.png",
];

/* ---------- Section Label (static glowing circle) ---------- */

function Label({ children, variant = "corner" }) {
  return (
    <div className="flex items-center gap-2">
      {variant === "square" ? (
        // hollow ring version
        <span className="h-2.5 w-2.5 rounded-full border-[1.5px] border-[#f05a2d] shadow-[0_0_8px_2px_rgba(240,90,45,0.55)]" />
      ) : (
        // solid dot version
        <span className="h-2.5 w-2.5 rounded-full bg-[#f05a2d] shadow-[0_0_10px_3px_rgba(240,90,45,0.6)]" />
      )}

      <span className="rw-eyebrow text-[color:var(--dm-text-soft)]">
        {children}
      </span>
    </div>
  );
}

/* ---------- Icons ---------- */

const QuoteIcon = () => (
  <svg
    viewBox="0 0 24 24"
    className="h-7 w-7 text-[#f05a2d] lg:h-9 lg:w-9"
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M4.5 6.5C2.6 8 2 10 2 12.5V18h6.5v-6H5.2c0-1.7.6-2.9 1.9-3.8L4.5 6.5zm10.5 0c-1.9 1.5-2.5 3.5-2.5 6V18H19v-6h-3.3c0-1.7.6-2.9 1.9-3.8L15 6.5z" />
  </svg>
);

const TrophyIcon = () => (
  <svg
    viewBox="0 0 24 24"
    className="h-4 w-4 text-[#f05a2d] lg:h-5 lg:w-5"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0V4z" />
    <path d="M17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3" />
  </svg>
);

/* ---------- Main Component ---------- */

export default function DigitalMarketing() {
  const [active, setActive] = useState(0);

  return (
    <div className="dm-root min-h-screen w-full overflow-x-hidden bg-[color:var(--dm-bg)] pb-5 text-[color:var(--dm-text)] ">

      <style>{`
        .dm-root {
          --dm-bg: #1c1c1c;
          --dm-card: #242424;
          --dm-text: #ffffff;
          --dm-text-soft: rgba(255, 255, 255, 0.9);
          --dm-text-muted: rgba(255, 255, 255, 0.8);
          --dm-border: rgba(255, 255, 255, 0.9);
          --dm-panel: #ffffff;
          --dm-panel-text: #1c1c1c;
          --dm-panel-muted: #6b7280;
          --dm-chip: #f1f1f1;
          --dm-chip-text: #1c1c1c;
          --dm-img-bg: #f1f1f1;
        }

        html.light .dm-root {
          --dm-bg: #ffffff;
          --dm-card: #f1f1f1;
          --dm-text: #1c1c1c;
          --dm-text-soft: rgba(28, 28, 28, 0.85);
          --dm-text-muted: rgba(28, 28, 28, 0.75);
          --dm-border: rgba(28, 28, 28, 0.85);
          --dm-panel: #1c1c1c;
          --dm-panel-text: #ffffff;
          --dm-panel-muted: #a3a3a3;
          --dm-chip: #1c1c1c;
          --dm-chip-text: #ffffff;
          --dm-img-bg: #e4e4e4;
        }
      `}</style>

      {/* ===================== HERO ===================== */}

      <section className="mx-auto w-full max-w-[1300px] px-5 pt-10 sm:px-6 lg:pt-16">

        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <div >
              <Label>Full-Service Digital Agency</Label>
            </div>

            <h1 className="rw-heading mt-4">
              <span className="text-[#f05a2d]">Your Growth Starts</span> <br className="hidden sm:block" />
              With Better Digital <br className="hidden sm:block" />
              Marketing
            </h1>

            <p className="rw-lead mt-6 max-w-[440px] [html.light_&]:text-[#555555] text-[#fdfaf9]">
              From SEO and paid advertising to web development and branding,
              we help businesses{" "}
              <span className="text-[#f05a2d]">attract</span> more customers,
              generate qualified{" "}
              <span className="text-[#f05a2d]">leads</span>, and{" "}
              <span className="text-[#f05a2d]">scale faster</span> in today’s
              competitive digital landscape.
            </p>
          </div>

          <a
            href="/contact"
            className="inline-flex w-fit items-center rounded-full bg-[#f05a2d] px-7 py-3.5 text-[12px] font-bold text-white hover:brightness-110 sm:text-[15px] lg:mt-[150px]"
          >
            + Get a Free Consultation
          </a>
        </div>

        {/* ---------- Bento Grid ---------- */}

        <div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:h-[560px] lg:grid-cols-3 lg:gap-8">

          {/* Left Column */}

          <div className="flex flex-col gap-3 lg:gap-5">
            <div className="flex items-center gap-3 rounded-[10px] bg-[color:var(--dm-panel)] p-4 text-[color:var(--dm-panel-text)] lg:min-h-0 lg:flex-[40] lg:px-5">


              <div className="flex shrink-0">
                {avatars.map((image, n) => (
                  <img
                    key={n}
                    src={image}
                    alt={`Rodez Web client ${n + 1}`}
                    className="-ml-3 h-9 w-9 rounded-full border-2 border-[color:var(--dm-panel)] bg-gray-300 object-cover first:ml-0 lg:h-11 lg:w-11"
                  />
                ))}
              </div>

              <div>
                <p className="text-[14px] font-extrabold leading-tight lg:text-[16px]">
                  200+ Businesses
                  <br />
                  Empowered
                </p>

                <p className="mt-2 text-[10px] font-bold leading-snug text-[#555555] [html.light_&]:text-[#DCDCDC] lg:text-[13px]">
                  Helping brands across industries build a stronger digital
                  presence.
                </p>
              </div>
            </div>

            <div className="flex min-h-[230px] flex-col justify-between rounded-[10px] border border-[color:var(--dm-border)] p-4 lg:min-h-0 lg:flex-[128] lg:p-6">
              <div>
                <QuoteIcon />

                <p className="mt-3 text-[13px]  leading-snug [html.light_&]:text-[#555555] lg:text-[16px]">
                  Every strategy is backed by insights, analytics, and
                  measurable performance.
                </p>

                <p className="mt-3 text-[13px]  leading-snug [html.light_&]:text-[#555555] lg:text-[16px]">
                  Every strategy is backed by insights, analytics, and
                  measurable performance.
                </p>

                <p className="mt-3 text-[13px]  leading-snug [html.light_&]:text-[#555555] lg:text-[16px]">
                  Every strategy is backed by insights, analytics, and
                  measurable performance.
                </p>

              </div>

              <div>
                <p className="text-4xl font-bold lg:text-5xl">92%</p>
                <p className="mt-1 text-[11px] [html.light_&]:text-[#555555] lg:text-[14px]">
                  Client Satisfaction
                </p>
              </div>
            </div>
          </div>

          {/* Center Column */}

          <div className="flex flex-col gap-3 lg:gap-4">
            <div className="min-h-[340px] overflow-hidden rounded-[10px] bg-[color:var(--dm-img-bg)] lg:min-h-0 lg:flex-[138]">
              <img
                src="/images/redhelmet.webp"
                alt="Creative digital marketing campaign by Rodez Web Technologies"
                className="h-full min-h-[340px] w-full object-cover lg:min-h-0"
              />
            </div>

            <div className="flex items-center justify-between rounded-[10px] bg-[#f05a2d] px-4 py-4 text-white lg:min-h-0 lg:flex-[29] lg:px-5 lg:py-0">
              <div>
                <p className="text-xl font-bold leading-none lg:text-2xl">
                  20+
                </p>
                <p className="mt-1 text-[10px] font-semibold lg:text-[14px]">
                  Global Awards
                </p>
              </div>

              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white lg:h-10 lg:w-10">
                <TrophyIcon />
              </span>
            </div>
          </div>

          {/* Right Column */}

          <div className="flex flex-col gap-3 sm:col-span-2 lg:col-span-1 lg:my-1 lg:gap-4">
            <div className="flex min-h-[230px] flex-col justify-between rounded-[10px] border border-[color:var(--dm-border)] p-4 lg:min-h-0 lg:flex-[125] lg:p-6">
              <p className="text-[13px]  leading-snug [html.light_&]:text-[#555555] lg:text-[16px]">
                We create{" "}
                <span className="text-[#f05a2d]">
                  powerful digital experiences
                </span>{" "}
                through strategic marketing, creative design, and innovative
                technology that help businesses grow online.
              </p>

              <p className="text-[13px]  leading-snug [html.light_&]:text-[#555555] lg:text-[16px]">
                We create{" "}
                <span className="text-[#f05a2d]">
                  powerful digital experiences
                </span>{" "}
                through strategic marketing, creative design, and innovative
                technology that help businesses grow online.
              </p>

              <p className="text-[13px]  leading-snug [html.light_&]:text-[#555555] lg:text-[16px]">
                We create{" "}
                <span className="text-[#f05a2d]">
                  powerful digital experiences
                </span>{" "}
                through strategic marketing, creative design, and innovative
                technology that help businesses grow online.
              </p>

              <div>
                <p className="text-4xl  lg:text-5xl">5K+</p>
                <p className="mt-1 text-[11px] [html.light_&]:text-[rgb(85,85,85)] lg:text-[16px]">
                  Projects Delivered
                </p>
              </div>
            </div>

            <div className="flex items-center justify-center gap-3 rounded-[10px] bg-[color:var(--dm-panel)] px-4 py-4 text-[color:var(--dm-panel-text)] lg:min-h-0 lg:flex-[27] lg:py-0">
              <span className="flex h-3.5 w-3.5 items-center justify-center rounded-full border border-[#f05a2d]/40">
                <span className="h-1.5 w-1.5 rounded-full bg-[#f05a2d]" />
              </span>

              <span className="text-[12px] [html.light_&]:text-[white] text-[#555555] font-semibold lg:text-[14px]">
                Available For Work
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ===================== OUR APPROACH ===================== */}

      <section className="mx-auto mt-24 w-full max-w-[1300px] px-5 sm:px-6 lg:mt-20">

        <div>
          <Label>Our Approach</Label>
        </div>

        <h2 className="rw-heading mt-4">
          Every<span className="text-[#f05a2d]">great brand</span> begins with a clear{" "}
          <span className="inline-block rounded-md  px-3 leading-[1.08] text-[#f05a2d] sm:px-4">
            vision
          </span>{" "}
          and the{" "}
          <span className="inline-block rounded-md  px-3 leading-[1.08] text-[#f05a2d] sm:px-4">
            courage
          </span>{" "}
          to bring it to life.
        </h2>

        {/* ---------- Approach Cards ---------- */}

        <div className="relative mt-8 flex flex-col gap-2 lg:mt-10 lg:h-[500px] lg:flex-row lg:gap-3">
          {approachCards.map((card, i) => {
            const isActive = i === active;
         

            return (
              <motion.div
                key={card.title}
                layout
                transition={{
                  layout: {
                    type: "spring",
                    stiffness: 150,
                    damping: 50,
                  },
                }}
                className="relative min-w-0 overflow-hidden rounded-xl"
                style={{
                  flex: isActive ? "1 1 0%" : "0 0 12%",
                }}
              >
                {isActive ? (
                  <motion.article
                    layout
                    className="flex h-full min-h-[400px] flex-col overflow-hidden rounded-xl bg-[color:var(--dm-card)] lg:min-h-0 lg:flex-row"
                  >
                    <motion.div
                      layout
                      className="flex flex-col justify-center gap-4 p-6 sm:p-8 lg:w-[45%] lg:p-12"
                    >
                      <h3 className="rw-subheading">
                        {card.title}
                      </h3>

                      <p className="rw-text max-w-[440px] [html.light_&]:text-[#555555]">
                        {card.text}
                      </p>

                      <div className="flex flex-wrap gap-2">
                        {card.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full bg-[color:var(--dm-chip)] px-4 py-2 text-[14px] font-semibold text-[color:var(--dm-chip-text)]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <button
                        type="button"
                        className="mt-1 w-fit rounded-md bg-[#f05a2d] px-4 py-2 text-[12px] font-bold text-white transition hover:brightness-110 sm:text-[13px]"
                      >
                        {card.button}
                      </button>
                    </motion.div>

                    <motion.div
                      layout
                      className="h-64 overflow-hidden bg-[color:var(--dm-img-bg)] sm:h-80 lg:h-auto lg:w-[55%]"
                    >
                      <motion.img
                        initial={{ opacity: 0, scale: 1.06 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                        src={card.image}
                        alt={`${card.title} visual`}
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                    </motion.div>
                  </motion.article>
                ) : (
                  <motion.button
                    layout
                    type="button"
                    onClick={() => setActive(i)}
                    aria-label={`Show ${card.title}`}
                    className="theme-fixed group relative flex h-20 w-full shrink-0 overflow-hidden rounded-xl bg-[color:var(--dm-card)] transition-colors duration-300 hover:brightness-95 lg:h-full"
                  >
                    <motion.img
                      src={card.image}
                      alt={`${card.title} preview`}
                      loading="lazy"
                      className="absolute inset-0 h-full w-full object-cover"
                      animate={{ scale: 1 }}
                      whileHover={{ scale: 1.04 }}
                      transition={{ duration: 0.5 }}
                    />

                    <div className="absolute inset-0 bg-black/20 transition-colors duration-300 group-hover:bg-black/30" />

                    <span className="theme-fixed absolute inset-0 hidden rotate-180 items-center justify-center p-3 text-center text-sm font-bold text-white drop-shadow-lg lg:flex [writing-mode:vertical-rl]">
                      {card.title}
                    </span>

                    <span className="theme-fixed absolute inset-0 flex items-center justify-center px-4 text-sm font-bold text-white drop-shadow-lg lg:hidden">
                      {card.title}
                    </span>
                  </motion.button>
                )}
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* ===================== OUR SERVICES ===================== */}

      <section className="mx-auto mt-10 w-full max-w-[1300px] px-5 sm:px-6 lg:mt-20">

        <div>
          <Label>Our Services</Label>
        </div>

        <div className="mt-4 grid gap-6 lg:grid-cols-[1.15fr_1fr] lg:gap-10">

          <h2 className="rw-heading">
            Digital Solutions <br className="hidden sm:block" />
            That Drive <br className="hidden sm:block" />
            Business Growth
          </h2>

          <p className="rw-lead max-w-[500px] [html.light_&]:text-[#555555] text-[white] lg:mt-9 lg:self-center">
            From building high-performing websites to executing data-driven
            marketing campaigns, we help businesses establish a stronger
            online presence, attract more customers, and achieve measurable
            growth.
          </p>

        </div>
      </section>

    </div>
  );
}

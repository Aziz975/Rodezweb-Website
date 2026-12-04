import { useState, useRef } from "react";
import {
    motion,
    useInView,
    useReducedMotion,
} from "motion/react";
import {
    FaMoneyBillAlt,
    FaRegUser,
    FaUserAstronaut,
    FaCube,
} from "react-icons/fa";

// Same background image the App Development page uses
const STATS_BG_IMAGE = "/images/image-glasses.png";

// Same text styles the App Development benefit cards use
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
    ["+78%", "Websites powered by WordPress."],
    ["+160", "Businesses Empowered"],
    ["99%", "Client Satisfaction Rate"],
];

const benefits = [
    {
        Icon: FaMoneyBillAlt,
        title: "Generate More Leads",
        description: "Turn website visitors into inquiries and customers.",
        color: "bg-indigo-900/60 text-indigo-400",
        glow: "rgba(129,140,248,0.18)",
        borderGlow: "hover:border-indigo-400",
    },
    {
        Icon: FaRegUser,
        title: "Build Credibility",
        description: "Create a professional online presence that inspires confidence.",
        color: "bg-red-900/50 text-red-400",
        glow: "rgba(248,113,113,0.16)",
        borderGlow: "hover:border-red-400",
    },
    {
        Icon: FaUserAstronaut,
        title: "Improve User Experience",
        description: "Deliver seamless experiences across all devices.",
        color: "bg-teal-900/60 text-teal-300",
        glow: "rgba(94,234,212,0.16)",
        borderGlow: "hover:border-teal-300",
    },
    {
        Icon: FaCube,
        title: "Support Long-Term Growth",
        description: "Scale your website as your business evolves.",
        color: "bg-pink-900/50 text-pink-400",
        glow: "rgba(244,114,182,0.16)",
        borderGlow: "hover:border-pink-400",
    },
];

const performance = [
    {
        n: "01",
        title: "Fast Loading Speeds",
        desc: "Optimized for performance and user experience.",
        bg: "bg-neutral-500",
        pos: "lg:mt-8",
    },
    {
        n: "02",
        title: "Mobile Responsive",
        desc: "Looks and performs beautifully across all devices.",
        bg: "bg-neutral-400",
        pos: "lg:mt-4",
    },
    {
        n: "03",
        title: "Secure Foundation",
        desc: "Built using industry best practices and trusted technologies.",
        bg: "bg-neutral-300",
        pos: "lg:mt-0",
    },
    {
        n: "04",
        title: "Conversion Focused",
        desc: "Designed to encourage inquiries, sales, and engagement.",
        bg: "bg-slate-300",
        pos: "lg:mt-6",
    },
];

const ease = [0.22, 1, 0.36, 1];

/* ---------------- REUSABLE REVEAL ---------------- */

function Reveal({
    children,
    delay = 0,
    className = "",
    y = 35,
}) {
    const ref = useRef(null);
    const isInView = useInView(ref, {
        once: false,
        amount: 0.15,
    });
    const shouldReduceMotion = useReducedMotion();

    return (
        <motion.div
            ref={ref}
            className={className}
            initial={false}
            animate={
                isInView
                    ? { opacity: 1, y: 0 }
                    : {
                          opacity: 0,
                          y: shouldReduceMotion ? 0 : y,
                      }
            }
            transition={
                shouldReduceMotion
                    ? { duration: 0 }
                    : {
                          duration: 0.75,
                          delay,
                          ease,
                      }
            }
        >
            {children}
        </motion.div>
    );
}

/* ---------------- LETTER REVEAL ---------------- */

function LetterReveal({
    children,
    className = "",
    delay = 0,
}) {
    const ref = useRef(null);
    const isInView = useInView(ref, {
        once: false,
        amount: 0.25,
    });
    const shouldReduceMotion = useReducedMotion();

    const words = children.split(" ");

    return (
        <span
            ref={ref}
            className={`inline-block ${className}`}
            aria-label={children}
        >
            <span className="sr-only">{children}</span>

            <span
                aria-hidden="true"
                className="inline-flex flex-wrap"
            >
                {words.map((word, wordIndex) => (
                    <span
                        key={`${word}-${wordIndex}`}
                        className="inline-flex whitespace-nowrap mr-[0.25em]"
                    >
                        {word.split("").map((letter, letterIndex) => (
                            <motion.span
                                key={`${letter}-${letterIndex}`}
                                className="inline-block"
                                initial={false}
                                animate={
                                    isInView
                                        ? {
                                              opacity: 1,
                                              y: 0,
                                              rotateX: 0,
                                          }
                                        : {
                                              opacity: 0,
                                              y: shouldReduceMotion ? 0 : 22,
                                              rotateX: shouldReduceMotion ? 0 : -45,
                                          }
                                }
                                transition={
                                    shouldReduceMotion
                                        ? { duration: 0 }
                                        : {
                                              duration: 0.5,
                                              delay:
                                                  delay +
                                                  (wordIndex * 5 + letterIndex) *
                                                      0.025,
                                              ease,
                                          }
                                }
                            >
                                {letter}
                            </motion.span>
                        ))}
                    </span>
                ))}
            </span>
        </span>
    );
}

/* ---------------- STATS ---------------- */

function Stats() {
    const shouldReduceMotion = useReducedMotion();

    return (
        <section className="bg-[#1c1c1c] light:bg-[#fafafa] transition-colors duration-300">
            <div className="max-w-6xl mx-auto px-6 pb-24">
                {/* No background color or gradient: only the image is used */}
                <motion.div
                    initial={false}
                    whileHover={
                        shouldReduceMotion
                            ? {}
                            : { y: -4 }
                    }
                    transition={{ duration: 0.4, ease }}
                    className="relative overflow-hidden rounded-3xl px-6 py-10 grid grid-cols-2 md:grid-cols-4 gap-8 items-center text-white"
                >
                    {/* Background image (covers the full banner) */}
                    {STATS_BG_IMAGE && (
                        <img
                            src={STATS_BG_IMAGE}
                            alt=""
                            aria-hidden="true"
                            loading="lazy"
                            className="absolute inset-0 h-full w-full object-cover"
                        />
                    )}

                    {stats.map(([n, l], i) => (
                        <Reveal
                            key={l}
                            delay={i * 0.15}
                            className="relative z-10"
                        >
                            <motion.div
                                whileHover={
                                    shouldReduceMotion
                                        ? {}
                                        : { scale: 1.05, y: -4 }
                                }
                                transition={{ duration: 0.3 }}
                            >
                                <div className="text-5xl md:text-7xl font-semibold">
                                    {n}
                                </div>

                                <div className="text-sm mt-1">
                                    {l}
                                </div>
                            </motion.div>
                        </Reveal>
                    ))}

                    <Reveal delay={0.45} className="relative z-10 col-span-2 md:col-span-1">
                        <div className="text-xl font-bold text-left">
                            Why Businesses Choose WordPress
                        </div>
                    </Reveal>
                </motion.div>
            </div>
        </section>
    );
}

/* ---------------- BENEFITS ---------------- */

function Benefits() {
    return (
        <section className="bg-[#1c1c1c] text-white light:bg-[#fafafa] light:text-[#1c1c1c] transition-colors duration-300">
            <div className="max-w-6xl mx-auto px-6 pb-20 text-center">
                <h2 className="text-white light:text-[#1c1c1c] font-bold text-3xl sm:text-5xl leading-tight">
                    <LetterReveal>
                        What A Professional WordPress Website Can Do For Your Business
                    </LetterReveal>
                </h2>

                {/* Same card grid as the App Development page */}
                <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-8 lg:mt-16 xl:grid-cols-4 xl:gap-8">
                    {benefits.map(({ Icon, title, description, color, glow, borderGlow }, i) => (
                        // Reveal keeps the scroll-in animation; h-full keeps all cards the same height
                        <Reveal key={title} delay={i * 0.12} className="h-full">
                            <article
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
                                    <Icon className="h-6 w-6 lg:h-7 lg:w-7" />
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
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    );
}

/* ---------------- PERFORMANCE ---------------- */

// function Performance() {
//     const shouldReduceMotion = useReducedMotion();

//     return (
//         <section className="bg-[#1c1c1c] text-white light:bg-[#fafafa] light:text-[#1c1c1c] transition-colors duration-300">
//             <div className="max-w-7xl mx-auto px-6 pb-24 text-center">
//                 <h2 className="text-white light:text-[#1c1c1c] font-bold text-3xl sm:text-5xl">
//                     <LetterReveal>
//                         Built For Performance, Security &amp; Growth
//                     </LetterReveal>
//                 </h2>

//                 <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-6 text-left items-start">
//                     {performance.map((p, i) => (
//                         <Reveal
//                             key={p.n}
//                             delay={i * 0.12}
//                             y={45}
//                         >
//                             <motion.div
//                                 whileHover={
//                                     shouldReduceMotion
//                                         ? {}
//                                         : {
//                                               y: -10,
//                                               scale: 1.02,
//                                           }
//                                 }
//                                 transition={{
//                                     duration: 0.35,
//                                     ease,
//                                 }}
//                                 className={`${p.bg} ${p.pos} rounded-2xl p-8 min-h-[420px] text-neutral-900`}
//                             >
//                                 <motion.div
//                                     initial={false}
//                                     whileHover={
//                                         shouldReduceMotion
//                                             ? {}
//                                             : { x: 8 }
//                                     }
//                                     className="text-7xl font-light"
//                                 >
//                                     {p.n}
//                                 </motion.div>

//                                 <h3 className="text-xl font-semibold mt-6">
//                                     {p.title}
//                                 </h3>

//                                 <p className="mt-4 text-neutral-700">
//                                     {p.desc}
//                                 </p>
//                             </motion.div>
//                         </Reveal>
//                     ))}
//                 </div>
//             </div>
//         </section>
//     );
// }



function Performance() {
    const shouldReduceMotion = useReducedMotion();

    // which card is expanded (first one open by default)
    const [active, setActive] = useState(0);

    const transition = { duration: 0.8, ease };

    return (
        <section className="bg-[#1c1c1c] text-white light:bg-[#fafafa] light:text-[#1c1c1c] transition-colors duration-300">
            <div className="max-w-7xl mx-auto px-6 pb-24 text-center">
                <h2 className="text-white light:text-[#1c1c1c] font-bold text-3xl sm:text-5xl">
                    <LetterReveal>
                        Built For Performance, Security &amp; Growth
                    </LetterReveal>
                </h2>

                {/* Mobile/tablet: cards stacked, all open.
                    Desktop (lg+): one row, the hovered card grows and shows its text. */}
                <div className="mt-12 sm:mt-16 flex flex-col gap-4 text-left lg:h-[480px] lg:flex-row lg:gap-4">
                    {performance.map((p, i) => {
                        const isActive = active === i;

                        return (
                            <motion.article
                                key={p.n}
                                tabIndex={0}
                                data-active={isActive}
                                onMouseEnter={() => setActive(i)}
                                onFocus={() => setActive(i)}
                                onClick={() => setActive(i)}
                                initial={{
                                    opacity: 0,
                                    y: shouldReduceMotion ? 0 : 60,
                                }}
                                whileInView={{
                                    opacity: 1,
                                    y: 0,
                                }}
                                viewport={{
                                    once: true,
                                    amount: 0.2,
                                }}
                                transition={{
                                    ...transition,
                                    delay: shouldReduceMotion ? 0 : i * 0.12,
                                }}
                                className={`${p.bg} relative cursor-pointer overflow-hidden rounded-[28px] p-7 text-neutral-900 shadow-lg shadow-black/10 outline-none transition-[flex-grow,box-shadow,filter] duration-700 ease-out focus-visible:ring-2 focus-visible:ring-[#ef5d39] motion-reduce:transition-none lg:min-w-0 lg:basis-0 lg:p-8 xl:p-10 ${
                                    isActive
                                        ? "lg:grow-[2.2] xl:grow-[3.4] shadow-2xl shadow-black/30"
                                        : "lg:grow-[1] lg:brightness-90 lg:hover:brightness-100"
                                }`}
                            >
                                {/* Number */}
                                <p className="relative mb-5 text-6xl font-light leading-none sm:text-7xl">
                                    {p.n}
                                </p>

                                {/* Title */}
                                <h3 className="relative mb-4 break-words text-xl font-semibold sm:text-2xl">
                                    {p.title}
                                </h3>

                                {/* On desktop only the active card shows its text; on mobile every card stays open */}
                                <p
                                    className={`relative text-neutral-700 transition-opacity duration-500 lg:min-w-[260px] ${
                                        isActive
                                            ? "lg:opacity-100 lg:delay-300"
                                            : "lg:pointer-events-none lg:opacity-0"
                                    }`}
                                >
                                    {p.desc}
                                </p>
                            </motion.article>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}

/* ---------------- MAIN COMPONENT ---------------- */

export default function WordpressGrowthSection() {
    return (
        <>
            <Stats />
            <Benefits />
            <Performance />
        </>
    );
}
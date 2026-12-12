import { useState, useRef } from "react";
import {
    motion,
    AnimatePresence,
    useInView,
    useReducedMotion,
    useScroll,
    useSpring,
    useTransform,
} from "motion/react";
import { FaCheck, FaArrowRight } from "react-icons/fa";

const checklist = [
    "Generate more leads",
    "Improve customer trust",
    "Increase online visibility",
    "Support marketing efforts",
    "Create long-term growth opportunities",
];

const services = [
    {
        title: "Business Website Development",
        desc: "Professional websites designed to establish credibility and generate leads.",
        img: "/images/wp-business-website.png",
    },
    {
        title: "eCommerce Development",
        desc: "WooCommerce-powered online stores built for seamless shopping experiences.",
        img: "/images/wp-ecommerce.png",
    },
    {
        title: "Landing Page Development",
        desc: "High-converting pages designed for campaigns and lead generation.",
        img: "/images/wp-landing.png",
    },
    {
        title: "Website Redesign",
        desc: "Transform outdated websites into modern, conversion-focused platforms.",
        img: "/images/wp-redesign.png",
    },
    {
        title: "Custom WordPress Development",
        desc: "Advanced functionality tailored to your specific requirements.",
        img: "/images/wp-custom.png",
    },
    {
        title: "Maintenance & Support",
        desc: "Keeping your website secure, updated, and performing at its best.",
        img: "/images/wp-maintenance.png",
    },
];

const ease = [0.22, 1, 0.36, 1];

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

/* ---------------- SPACE SCENE (UFO + astronaut) ----------------
   - Stars twinkle in the background, a shooting star crosses now and then.
   - Scroll: the UFO flies in from the left and drifts towards the moon,
     tilting as it travels; its light beam switches on as it gets close.
   - Always: UFO hovers (bob + rock), astronaut floats and sways on the moon.
   Star positions are calculated (not random) so every render is the same.
*/
const STARS = Array.from({ length: 46 }, (_, i) => ({
    left: (i * 37.7 + 11) % 100,
    top: (i * 53.3 + 7) % 100,
    size: 1 + ((i * 7) % 3),
    delay: (i * 0.37) % 4,
    duration: 2.4 + ((i * 13) % 20) / 10,
}));

const SPACE_CSS = `
    @keyframes ws-twinkle { 0%, 100% { opacity: .15; transform: scale(.7); } 50% { opacity: 1; transform: scale(1); } }
    @keyframes ws-hover   { 0%, 100% { transform: translateY(0) rotate(-2deg); } 50% { transform: translateY(-14px) rotate(2deg); } }
    @keyframes ws-float   { 0%, 100% { transform: translateY(0) rotate(-4deg); } 50% { transform: translateY(-18px) rotate(5deg); } }
    @keyframes ws-beam    { 0%, 100% { opacity: .55; transform: scaleX(.92); } 50% { opacity: 1; transform: scaleX(1.05); } }
    @keyframes ws-glow    { 0%, 100% { opacity: .45; transform: scale(.95); } 50% { opacity: .8; transform: scale(1.08); } }
    @keyframes ws-shoot {
        0%   { transform: translate(0, 0) rotate(-18deg); opacity: 0; }
        4%   { opacity: 1; }
        14%  { transform: translate(-520px, 170px) rotate(-18deg); opacity: 0; }
        100% { transform: translate(-520px, 170px) rotate(-18deg); opacity: 0; }
    }
    .ws-star   { animation: ws-twinkle var(--d) ease-in-out var(--delay) infinite; }
    .ws-hover  { animation: ws-hover 5s ease-in-out infinite; }
    .ws-float  { animation: ws-float 6s ease-in-out infinite; }
    .ws-beam   { animation: ws-beam 1.8s ease-in-out infinite; transform-origin: top center; }
    .ws-glow   { animation: ws-glow 4s ease-in-out infinite; }
    .ws-shoot  { animation: ws-shoot 7s linear 1.5s infinite; }
    @media (prefers-reduced-motion: reduce) {
        .ws-star, .ws-hover, .ws-float, .ws-beam, .ws-glow, .ws-shoot { animation: none; }
        .ws-shoot { display: none; }
    }
`;

function SpaceScene() {
    const ref = useRef(null);
    const reduce = useReducedMotion();
    const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
    const p = useSpring(scrollYProgress, { stiffness: 90, damping: 22, mass: 0.5 });

    // UFO: flies in from the left, ends up closer to the moon
    const ufoX = useTransform(p, [0, 0.35, 0.75], ["-70%", "0%", "22%"]);
    const ufoY = useTransform(p, [0, 0.35, 0.75], [60, 0, -20]);
    const ufoRotate = useTransform(p, [0, 0.35, 0.75], [-14, 0, 6]);
    // Beam switches on as the UFO approaches the moon
    const beamOpacity = useTransform(p, [0.4, 0.6], [0, 1]);
    // Astronaut drifts up slightly, as if pulled by the beam
    const astroY = useTransform(p, [0.3, 0.8], [30, -25]);
    const astroScale = useTransform(p, [0, 0.4], [0.7, 1]);

    return (
        <div ref={ref} className="relative mt-16 overflow-hidden rounded-[32px] py-10">
            <style>{SPACE_CSS}</style>

            {/* Stars */}
            <div aria-hidden="true" className="pointer-events-none absolute inset-0">
                {STARS.map((s, i) => (
                    <span
                        key={i}
                        className="ws-star absolute rounded-full bg-white light:bg-[#f05a2d]/50"
                        style={{
                            left: `${s.left}%`,
                            top: `${s.top}%`,
                            width: s.size,
                            height: s.size,
                            "--d": `${s.duration}s`,
                            "--delay": `${s.delay}s`,
                        }}
                    />
                ))}
                {/* Shooting star */}
                <span className="ws-shoot absolute right-[8%] top-[6%] h-[2px] w-[120px] rounded-full bg-gradient-to-l from-white to-transparent light:from-[#f05a2d]" />
            </div>

            <div className="relative flex items-center justify-around gap-6">
                {/* UFO */}
                <motion.div
                    style={reduce ? undefined : { x: ufoX, y: ufoY, rotate: ufoRotate }}
                    className="relative w-1/2 max-w-[560px] will-change-transform"
                >
                    <div className="ws-hover relative">
                        {/* Glow under the hull */}
                        <span
                            aria-hidden="true"
                            className="ws-glow pointer-events-none absolute left-1/2 top-[55%] h-[45%] w-[70%] -translate-x-1/2 rounded-full blur-3xl"
                            style={{ background: "radial-gradient(closest-side, rgba(255,190,110,0.45), transparent)" }}
                        />
                        {/* Light beam */}
                        <motion.span
                            aria-hidden="true"
                            style={{ opacity: reduce ? 0.6 : beamOpacity }}
                            className="pointer-events-none absolute left-[22%] top-[78%] h-[120%] w-[56%]"
                        >
                            <span
                                className="ws-beam block h-full w-full"
                                style={{
                                    clipPath: "polygon(38% 0, 62% 0, 100% 100%, 0 100%)",
                                    background: "linear-gradient(to bottom, rgba(255,214,140,0.75), rgba(255,214,140,0.18) 55%, transparent)",
                                }}
                            />
                        </motion.span>
                        <img
                            src="/images/spaceship.png"
                            alt="Spaceship with WordPress logo"
                            loading="lazy"
                            className="relative w-full drop-shadow-[0_25px_35px_rgba(0,0,0,0.35)]"
                        />
                    </div>
                </motion.div>

                {/* Astronaut on the moon */}
                <motion.div
                    style={reduce ? undefined : { y: astroY, scale: astroScale }}
                    className="relative w-1/5 max-w-[150px] will-change-transform"
                >
                    <span
                        aria-hidden="true"
                        className="ws-glow pointer-events-none absolute inset-[-35%] rounded-full blur-2xl"
                        style={{ background: "radial-gradient(closest-side, rgba(255,236,200,0.5), transparent)" }}
                    />
                    <img
                        src="/images/astronaut.png"
                        alt="Astronaut on the moon"
                        loading="lazy"
                        className="ws-float relative w-full"
                    />
                </motion.div>
            </div>
        </div>
    );
}

/* ---------------- GROWING SECTION ---------------- */

function GrowingSection() {

    return (
        <section className="bg-[#1c1c1c] text-white light:bg-[#fafafa] light:text-[#1c1c1c] transition-colors duration-300">
            <div className="max-w-6xl mx-auto px-6 py-24 text-center">
                <h2 className="rw-heading text-white light:text-[#1c1c1c]">
                    <LetterReveal>
                        Your Website Should Be Growing Your Business—Not Holding It Back
                    </LetterReveal>
                </h2>

                <div className="text-white light:text-[#555555] mt-8 space-y-1">
                    <Reveal delay={0.2}>
                        <p>
                            Many businesses struggle with websites that are slow, difficult to manage, outdated, or simply ineffective at generating results.
                        </p>
                    </Reveal>

                    <Reveal delay={0.3}>
                        <p>
                            A modern WordPress website gives you the flexibility, performance, and control needed to compete in today’s digital landscape.
                        </p>
                    </Reveal>

                    <Reveal delay={0.4}>
                        <p>
                            Whether you’re launching a new business or upgrading an existing website, the right foundation can make all the difference.
                        </p>
                    </Reveal>
                </div>

                <SpaceScene />

            </div>
        </section>
    );
}

/* ---------------- DIGITAL ASSETS SECTION ---------------- */

function DigitalAssets() {
    const shouldReduceMotion = useReducedMotion();

    return (
        <section className="bg-[#1c1c1c] text-white light:bg-[#fafafa] light:text-[#1c1c1c] transition-colors duration-300">
            <div className="max-w-6xl mx-auto px-6 pb-20 text-center">
                <h2 className="rw-heading text-white light:text-[#1c1c1c]">
                    <LetterReveal>
                        We Don’t Just Build WordPress Websites. We Build Digital Assets That Deliver Results.
                    </LetterReveal>
                </h2>

                <Reveal delay={0.2}>
                    <p className="rw-lead text-white light:text-[#555555] mt-8">
                        Your website is often your most valuable digital asset.
                    </p>
                </Reveal>

                <Reveal delay={0.3}>
                    <p className="text-white light:text-[#555555]">
                        That’s why every WordPress project we build is designed to:
                    </p>
                </Reveal>

                <ul className="mt-6 flex flex-wrap justify-center gap-x-6 gap-y-2 text-white light:text-[#555555]">
                    {checklist.map((c, i) => (
                        <motion.li
                            key={c}
                            initial={false}
                            whileHover={
                                shouldReduceMotion
                                    ? {}
                                    : { y: -3, scale: 1.03 }
                            }
                            transition={{ duration: 0.25 }}
                            className="flex items-center gap-2"
                        >
                            <Reveal delay={0.15 + i * 0.1}>
                                <span className="flex items-center gap-2">
                                    <FaCheck className="text-[#f0603a] shrink-0" />
                                    {c}
                                </span>
                            </Reveal>
                        </motion.li>
                    ))}
                </ul>

                <Reveal delay={0.3}>
                    <p className="text-white light:text-[#555555] mt-8">
                        At Rodez Web Technologies, we focus on building websites that contribute to business growth—not just online presence.
                    </p>
                </Reveal>
            </div>
        </section>
    );
}

/* ---------------- SERVICES SECTION ---------------- */

function Services() {
    const [open, setOpen] = useState(0);
    const shouldReduceMotion = useReducedMotion();

    return (
        <section className="bg-[#1c1c1c] text-white light:bg-[#fafafa] light:text-[#1c1c1c] transition-colors duration-300">
            <div className="max-w-6xl mx-auto px-6 pb-20 text-center">
                <h2 className="rw-heading text-white light:text-[#1c1c1c]">
                    <LetterReveal>
                        Our WordPress Services
                    </LetterReveal>
                </h2>

                <div className="mt-14 space-y-4 text-left">
                    {services.map((s, i) => (
                        <Reveal key={s.title} delay={i * 0.08}>
                            <motion.div
                                whileHover={
                                    shouldReduceMotion
                                        ? {}
                                        : { y: -3 }
                                }
                                transition={{ duration: 0.3, ease }}
                                className="bg-[#262626] light:bg-white border border-transparent light:border-[#e5e5e5] rounded-lg px-6 py-6 transition-colors duration-300"
                            >
                                <button
                                    onClick={() =>
                                        setOpen(open === i ? -1 : i)
                                    }
                                    aria-expanded={open === i}
                                    className="w-full grid grid-cols-[1fr_auto] md:grid-cols-[320px_1fr_auto] items-center gap-4 text-left"
                                >
                                    <span className="flex items-center gap-4">
                                        <span className="text-white light:text-[#888888] font-bold">
                                            0{i + 1}
                                        </span>

                                        <span className="text-white light:text-[#1c1c1c] font-bold text-xl md:text-3xl">
                                            {s.title}
                                        </span>
                                    </span>

                                    <span className="text-neutral-400 light:text-[#666666] hidden md:block">
                                        {s.desc}
                                    </span>

                                    <motion.span
                                        animate={{
                                            rotate: open === i ? 0 : -45,
                                        }}
                                        transition={{
                                            duration: 0.35,
                                            ease,
                                        }}
                                    >
                                        <FaArrowRight className="text-[#f0603a] text-3xl" />
                                    </motion.span>
                                </button>

                                <AnimatePresence initial={false}>
                                    {open === i && (
                                        <motion.div
                                            key="service-image"
                                            initial={
                                                shouldReduceMotion
                                                    ? { opacity: 1 }
                                                    : {
                                                          height: 0,
                                                          opacity: 0,
                                                          y: 15,
                                                      }
                                            }
                                            animate={{
                                                height: "auto",
                                                opacity: 1,
                                                y: 0,
                                            }}
                                            exit={
                                                shouldReduceMotion
                                                    ? { opacity: 0 }
                                                    : {
                                                          height: 0,
                                                          opacity: 0,
                                                          y: 10,
                                                      }
                                            }
                                            transition={{
                                                duration: shouldReduceMotion
                                                    ? 0
                                                    : 0.45,
                                                ease,
                                            }}
                                            className="overflow-hidden"
                                        >
                                            <motion.img
                                                src={s.img}
                                                alt={s.title}
                                                loading="lazy"
                                                initial={false}
                                                whileHover={
                                                    shouldReduceMotion
                                                        ? {}
                                                        : { scale: 1.025 }
                                                }
                                                transition={{
                                                    duration: 0.5,
                                                    ease,
                                                }}
                                                className="mt-6 w-full max-h-[450px] object-cover rounded-md"
                                            />
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </motion.div>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    );
}

/* ---------------- MAIN COMPONENT ---------------- */

export default function WordpressBusinessImpact() {
    return (
        <>
            <GrowingSection />
            <DigitalAssets />
            <Services />
        </>
    );
}
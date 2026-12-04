import React, { useRef } from "react";
import { Link } from "react-router-dom";
import { FaWordpress, FaShopify, FaFigma } from "react-icons/fa";
import {
  motion,
  useInView,
  useReducedMotion,
} from "motion/react";

/* ---------- Reusable Scroll Reveal ---------- */
const Reveal = ({
  children,
  className = "",
  delay = 0,
  y = 35,
}) => {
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
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      variants={{
        hidden: {
          opacity: shouldReduceMotion ? 1 : 0,
          y: shouldReduceMotion ? 0 : y,
        },
        visible: {
          opacity: 1,
          y: 0,
          transition: shouldReduceMotion
            ? { duration: 0 }
            : {
              duration: 0.7,
              delay,
              ease: [0.22, 1, 0.36, 1],
            },
        },
      }}
    >
      {children}
    </motion.div>
  );
};

/* ---------- Banner title (letter by letter, wraps by word on small screens) ---------- */
const BANNER_TITLE = "WordPress Development";

/* ---------- Hero Component ---------- */
export default function Hero() {
  const shouldReduceMotion = useReducedMotion();

  const words = BANNER_TITLE.split(" ");
  let letterCount = 0; // keeps the animation delay running across words

  return (
    <>
      {/* ---------- Banner ---------- */}
      <section className="relative flex h-40 items-center justify-center overflow-hidden px-4 sm:h-52 md:h-[340px]">
        {/* Background image */}
        <motion.img
          src="/images/space-man.png"
          alt="WordPress Development Banner"
          className="absolute inset-0 h-full w-full object-cover"
          initial={{
            scale: shouldReduceMotion ? 1 : 1.12,
            opacity: shouldReduceMotion ? 1 : 0,
          }}
          animate={{
            scale: 1,
            opacity: 1,
          }}
          transition={{
            duration: shouldReduceMotion ? 0 : 1.3,
            ease: [0.22, 1, 0.36, 1],
          }}
        />

        {/* Fade into page background */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent from-60% to-[#1c1c1c] light:to-[#fafafa]" />

        {/* Hero heading */}
        <motion.h1
          className="relative z-10 text-center text-[clamp(1.9rem,7vw,4.5rem)] font-extrabold uppercase leading-[1.1] tracking-tight text-white"
          initial={{
            opacity: shouldReduceMotion ? 1 : 0,
            y: shouldReduceMotion ? 0 : 35,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: shouldReduceMotion ? 0 : 0.9,
            delay: shouldReduceMotion ? 0 : 0.2,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <span className="sr-only">{BANNER_TITLE}</span>

          {/* flex-wrap lets the two words go on separate lines on narrow phones */}
          <span
            aria-hidden="true"
            className="inline-flex flex-wrap justify-center gap-x-[0.3em]"
          >
            {words.map((word, wordIndex) => (
              <span key={`${word}-${wordIndex}`} className="inline-flex">
                {word.split("").map((letter, i) => {
                  const index = letterCount++;
                  return (
                    <motion.span
                      key={`${letter}-${i}`}
                      className="inline-block"
                      initial={{
                        opacity: shouldReduceMotion ? 1 : 0,
                        y: shouldReduceMotion ? 0 : 25,
                        rotateX: shouldReduceMotion ? 0 : -60,
                      }}
                      animate={{
                        opacity: 1,
                        y: 0,
                        rotateX: 0,
                      }}
                      transition={{
                        duration: shouldReduceMotion ? 0 : 0.45,
                        delay: shouldReduceMotion ? 0 : 0.35 + index * 0.035,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                    >
                      {letter}
                    </motion.span>
                  );
                })}
              </span>
            ))}
          </span>
        </motion.h1>
      </section>

      {/* ---------- Intro Section ---------- */}
      <section className="bg-[#1c1c1c] text-white light:bg-[#fafafa] light:text-[#1c1c1c]">
        <div className="mx-auto grid max-w-[1600px] items-center gap-8 px-5 py-12 sm:gap-10 sm:px-8 sm:py-16 md:py-20 lg:grid-cols-[1.4fr_1fr] lg:gap-[6%] lg:px-[7.2%] lg:py-24">
          {/* Intro heading */}
          <div>
            <h2 className="text-[clamp(2rem,4.4vw,4.25rem)] font-bold leading-[1.08] tracking-[-0.04em] text-[#fdfaf9] light:text-[#1c1c1c]">
              Powerful WordPress Websites Built For Business Growth
            </h2>
          </div>

          {/* Intro content */}
          <div className="md:max-w-[680px] lg:max-w-none">
            <Reveal delay={0.15}>
              <p className="text-left text-[clamp(0.95rem,1.15vw,1.25rem)] leading-[1.75] text-white light:text-[#555555]">
                From business websites to high-converting eCommerce stores,
                we build WordPress solutions that help brands attract
                customers, generate leads, and scale with confidence.
              </p>
            </Reveal>

            <div className="mt-6 flex flex-wrap items-center gap-3 sm:mt-8">
              {/* CTA button: full width on phones, auto width from sm up */}
              <Reveal delay={0.25} className="w-full sm:w-auto">
                <motion.div
                  whileHover={
                    shouldReduceMotion ? {} : { scale: 1.05, y: -3 }
                  }
                  whileTap={
                    shouldReduceMotion ? {} : { scale: 0.96 }
                  }
                  transition={{ duration: 0.3 }}
                >
                  <Link
                    to="/contact"
                    className="block rounded-full bg-neutral-800 px-8 py-3 text-center text-white transition-colors duration-300 hover:bg-[#f15a3a] hover:text-white sm:inline-block light:bg-[#eeeeee] light:text-[#1c1c1c]"
                  >
                    Book A Discovery Call
                  </Link>
                </motion.div>
              </Reveal>

              {/* Technology icons: always stay together in one row */}
              <div className="flex items-center gap-2 sm:ml-auto sm:gap-3">
                {[FaWordpress, FaShopify, FaFigma].map((Icon, i) => (
                  <Reveal key={i} delay={0.3 + i * 0.1}>
                    <motion.span
                      className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-neutral-800 text-white transition-colors duration-300 hover:bg-[#f15a3a] hover:text-white sm:h-12 sm:w-12 light:bg-[#eeeeee] light:text-[#1c1c1c]"
                      whileHover={
                        shouldReduceMotion
                          ? {}
                          : {
                            scale: 1.15,
                            rotate: 8,
                            y: -5,
                          }
                      }
                      whileTap={
                        shouldReduceMotion ? {} : { scale: 0.9 }
                      }
                      transition={{ duration: 0.3 }}
                    >
                      <Icon size={21} />
                    </motion.span>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Full-width WordPress Logo Strip ---------- */}
      <Reveal y={45}>
        <motion.div
          className="w-full overflow-hidden"
          whileHover={
            shouldReduceMotion ? {} : { scale: 1.01 }
          }
          transition={{ duration: 0.5 }}
        >
          <motion.img
            src="/images/wordpress-strip.png"
            alt="WordPress"
            loading="lazy"
            className="max-h-[710px] min-h-[160px] w-full object-cover"
            initial={{
              scale: shouldReduceMotion ? 1 : 1.06,
            }}
            whileInView={{
              scale: 1,
            }}
            viewport={{ once: false }}
            transition={{
              duration: shouldReduceMotion ? 0 : 1,
              ease: [0.22, 1, 0.36, 1],
            }}
          />
        </motion.div>
      </Reveal>
    </>
  );
}
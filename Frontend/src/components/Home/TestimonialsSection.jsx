import { useEffect, useRef, useState } from "react";
import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "framer-motion";

const testimonials = [
  {
    quote:
      "Working with Rodez Web Technologies was one of the best decisions for our business. Their team redesigned our website and improved our online presence, resulting in more inquiries and better customer engagement.",
    name: "Richard",
    role: "Founder",
    image: "/images/most_Master-Avatar-3.png",
    poster: "/images/testimonial1.png",
    video: "/team/clientvideo1.mp4",
  },
  {
    quote:
      "The team understood our vision from day one and delivered a website that exceeded our expectations. Their communication, professionalism, and attention to detail were outstanding.",
    name: "Jennifer",
    role: "Director",
    image: "/images/most_Master-Avatar-2.png",
    poster: "/images/testimonial2.png",
    video: "/team/clientvideo2.mp4",
  },
  {
    quote:
      "From design to launch, the process was smooth and transparent. Our new website loads faster and looks far more professional than before.",
    name: "Peterxpanos",
    role: "Business Owner",
    image: "/images/most_Master-Avatar-2.png",
    poster: "/images/testimonial4.png",
    video: "/team/clientvideo3.mp4",
  },
  {
    quote:
      "Their creative approach and digital expertise helped us strengthen our brand and reach more customers.",
    name: "Client Story 4",
    role: "Founder",
    image: "/images/most_Master-Avatar-3.png",
    poster: "/images/testimonial5.png",
    video: "/team/clientvideo4.mp4",
  },
];

/* Responsive cards */
function useItemsPerView() {
  const [n, setN] = useState(1);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");

    const update = () => setN(mq.matches ? 2 : 1);

    update();
    mq.addEventListener("change", update);

    return () => mq.removeEventListener("change", update);
  }, []);

  return n;
}

const Chevron = ({ dir }) => (
  <svg
    viewBox="0 0 24 24"
    className="h-5 w-5"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d={dir === "left" ? "M15 5l-7 7 7 7" : "M9 5l7 7-7 7"} />
  </svg>
);

const PlayIcon = () => (
  <svg
    viewBox="0 0 24 24"
    className="ml-0.5 h-6 w-6"
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M8 5.5v13a1 1 0 0 0 1.5.86l11-6.5a1 1 0 0 0 0-1.72l-11-6.5A1 1 0 0 0 8 5.5z" />
  </svg>
);

const QuoteMark = () => (
  <svg
    viewBox="0 0 24 24"
    className="mx-auto h-7 w-7 text-[#f05a2d]"
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M9.4 5C6.4 6.4 4 9.2 4 13.3V19h6.5v-6H7.2c.1-2.2 1.2-3.7 3.1-4.6L9.4 5zm9.6 0c-3 1.4-5.4 4.2-5.4 8.3V19H20v-6h-3.3c.1-2.2 1.2-3.7 3.1-4.6L19 5z" />
  </svg>
);

export default function TestimonialsSection() {
  const perView = useItemsPerView();

  const [page, setPage] = useState(0);
  const [animationKey, setAnimationKey] = useState(0);
  const [activeVideo, setActiveVideo] = useState(null);

  const touchX = useRef(null);
  const sectionRef = useRef(null);
  const videoRefs = useRef({});

  const shouldReduceMotion = useReducedMotion();

  /* Generate carousel pages automatically */
  const pages = [];

  for (let i = 0; i < testimonials.length; i += perView) {
    pages.push(testimonials.slice(i, i + perView));
  }

  /* Reset carousel on responsive layout change */
  useEffect(() => {
    setPage(0);
    setActiveVideo(null);
  }, [perView]);

  /* Section entrance animation */
  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setAnimationKey((prev) => prev + 1);
        }
      },
      { threshold: 0 }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  /* Stop all videos */
  const stopVideos = () => {
    Object.values(videoRefs.current).forEach((video) => {
      if (video) {
        video.pause();
        video.currentTime = 0;
      }
    });

    setActiveVideo(null);
  };

  /* Play selected video */
  const playVideo = (idx) => {
    const video = videoRefs.current[idx];

    if (!video) return;

    /* Stop any other video */
    Object.entries(videoRefs.current).forEach(([key, otherVideo]) => {
      if (Number(key) !== idx && otherVideo) {
        otherVideo.pause();
        otherVideo.currentTime = 0;
      }
    });

    setActiveVideo(idx);

    video.play().catch((error) => {
      console.error("Video playback error:", error);
    });
  };

  /* Change carousel slide */
  const go = (p) => {
    stopVideos();
    setPage((p + pages.length) % pages.length);
  };

  /* Swipe support */
  const onTouchEnd = (e) => {
    if (touchX.current === null) return;

    const diff = e.changedTouches[0].clientX - touchX.current;

    if (Math.abs(diff) > 50) {
      go(diff < 0 ? page + 1 : page - 1);
    }

    touchX.current = null;
  };

  /* Heading animation */
  const headingVariants = {
    hidden: {
      opacity: 0,
      y: shouldReduceMotion ? 0 : 40,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: shouldReduceMotion ? 0 : 0.75,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  /* Label animation */
  const labelVariants = {
    hidden: {
      opacity: 0,
      x: shouldReduceMotion ? 0 : -20,
    },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: shouldReduceMotion ? 0 : 0.6,
      },
    },
  };

  /* Card animation */
  const cardVariants = {
    hidden: {
      opacity: 0,
      y: shouldReduceMotion ? 0 : 55,
      scale: shouldReduceMotion ? 1 : 0.94,
    },
    visible: (index) => ({
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: shouldReduceMotion ? 0 : 0.7,
        delay: shouldReduceMotion ? 0 : index * 0.15,
        ease: [0.22, 1, 0.36, 1],
      },
    }),
  };

  return (
    <section
      ref={sectionRef}
      className="ts-root w-full overflow-x-clip bg-[color:var(--ts-bg)] py-16 font-['Manrope',sans-serif] text-[color:var(--ts-text)] sm:py-20 lg:py-28"
    >
      <style>{`
        .ts-root {
          --ts-bg: #1c1c1c;
          --ts-text: #ffffff;
          --ts-text-soft: rgba(255,255,255,.9);
          --ts-card: #ffffff;
          --ts-card-border: transparent;
          --ts-dot: #ffffff;
          transition: background-color .3s ease, color .3s ease;
        }

        html.light .ts-root {
          --ts-bg: #ffffff;
          --ts-text: #1c1c1c;
          --ts-text-soft: rgba(28,28,28,.85);
          --ts-card: #f1f1f1;
          --ts-card-border: rgba(0,0,0,.06);
          --ts-dot: rgba(28,28,28,.25);
        }

        .ts-testimonial-card {
          transition: box-shadow .35s ease, background-color .3s ease;
        }

        .ts-testimonial-card:hover {
          box-shadow: 0 18px 40px rgba(0,0,0,.13);
        }

        .ts-poster {
          transition: transform .6s cubic-bezier(.22,1,.36,1);
        }

        .ts-testimonial-card:hover .ts-poster {
          transform: scale(1.04);
        }

        .ts-avatar {
          transition: transform .35s ease;
        }

        .ts-testimonial-card:hover .ts-avatar {
          transform: scale(1.1);
        }

        /*
          Play button.
          The button is centered by a flex wrapper (.ts-play-wrap), NOT by
          translate transforms. The old hover rule re-applied translate(-50%,-50%)
          on top of Tailwind's translate, which pushed the button away from the
          cursor, un-hovered it, and made it jump back = shaking.
          Now hover only scales, so the hit area never moves.
        */
        .ts-play-wrap {
          pointer-events: none;
        }

        .ts-play {
          pointer-events: auto;
          transform: scale(1);
          transform-origin: center;
          will-change: transform;
          backface-visibility: hidden;
          transition: transform .25s ease, background-color .25s ease;
          animation: ts-pulse 2.2s ease-out infinite;
        }

        .ts-play:hover {
          transform: scale(1.1);
          background-color: #ff6b3d;
          animation-play-state: paused;
        }

        .ts-play:active {
          transform: scale(0.96);
        }

        .ts-play:focus-visible,
        .ts-arrow:focus-visible {
          outline: 2px solid #f05a2d;
          outline-offset: 3px;
        }

        @keyframes ts-pulse {
          0% { box-shadow: 0 0 0 0 rgba(240,90,45,.55); }
          100% { box-shadow: 0 0 0 18px rgba(240,90,45,0); }
        }

        .ts-arrow {
          transition: transform .3s ease, color .3s ease;
        }

        .ts-arrow:hover {
          transform: scale(1.15);
          color: #f05a2d;
        }

        @media (prefers-reduced-motion: reduce) {
          .ts-root,
          .ts-testimonial-card,
          .ts-poster,
          .ts-avatar,
          .ts-arrow,
          .ts-play {
            transition: none !important;
            animation: none !important;
          }

          .ts-testimonial-card:hover .ts-avatar,
          .ts-testimonial-card:hover .ts-poster,
          .ts-play:hover {
            transform: none !important;
          }
        }
      `}</style>

      <div className="mx-auto w-full max-w-[1300px] px-5 sm:px-6">

        {/* Heading */}
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <motion.div
              key={`label-${animationKey}`}
              variants={labelVariants}
              initial="hidden"
              animate="visible"
              className="flex items-center gap-2"
            >
              <span className="rw-dot" aria-hidden="true" />
              <span className="rw-eyebrow text-[color:var(--ts-text-soft)]">
                Client Testimonials
              </span>
            </motion.div>

            <motion.h2
              key={`heading-${animationKey}`}
              variants={headingVariants}
              initial="hidden"
              animate="visible"
              className="rw-heading mt-4"
            >
              Trusted by Companies Building Their Future
            </motion.h2>
          </div>

          {/* Client faces */}
          <motion.div
            key={`faces-${animationKey}`}
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: shouldReduceMotion ? 0 : 0.6,
              delay: shouldReduceMotion ? 0 : 0.35,
            }}
            className="flex shrink-0 items-center gap-3"
          ></motion.div>
        </div>

        {/* Carousel */}
        <div className="mt-8 flex items-center gap-1 sm:mt-10 sm:gap-3 lg:px-2">

          {/* Previous */}
          <button
            type="button"
            onClick={() => go(page - 1)}
            aria-label="Previous testimonials"
            className="ts-arrow shrink-0 p-1 text-[color:var(--ts-text-soft)]"
          >
            <Chevron dir="left" />
          </button>

          {/* Carousel viewport */}
          <div
            className="min-w-0 flex-1 overflow-hidden"
            onTouchStart={(e) => {
              touchX.current = e.touches[0].clientX;
            }}
            onTouchEnd={onTouchEnd}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={`${page}-${animationKey}`}
                initial={{
                  opacity: 0,
                  x: shouldReduceMotion ? 0 : 45,
                }}
                animate={{ opacity: 1, x: 0 }}
                exit={{
                  opacity: 0,
                  x: shouldReduceMotion ? 0 : -35,
                }}
                transition={{
                  duration: shouldReduceMotion ? 0 : 0.45,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="flex min-w-full gap-3 sm:gap-4"
              >
                {pages[page].map((t, i) => {
                  const idx = page * perView + i;
                  const isActive = activeVideo === idx;

                  return (
                    <motion.figure
                      key={`${t.name}-${idx}`}
                      custom={i}
                      variants={cardVariants}
                      initial="hidden"
                      animate="visible"
                      whileHover={
                        shouldReduceMotion
                          ? undefined
                          : {
                              y: -7,
                              transition: { duration: 0.25 },
                            }
                      }
                      className="ts-testimonial-card flex grow basis-0 flex-col overflow-hidden rounded-xl border border-[color:var(--ts-card-border)] bg-[color:var(--ts-card)] text-center text-[#1c1c1c]"
                    >

                      {/* Video and thumbnail */}
                      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#111]">

                        {t.video ? (
                          <>
                            {/* Keep video mounted */}
                            <video
                              ref={(el) => {
                                videoRefs.current[idx] = el;
                              }}
                              src={t.video}
                              poster={t.poster || t.image}
                              controls={isActive}
                              playsInline
                              preload="metadata"
                              onEnded={() => {
                                // Keep final video frame visible.
                              }}
                              onError={(e) => {
                                console.error(
                                  "Video loading failed:",
                                  t.video,
                                  e.currentTarget.error
                                );
                              }}
                              className={`absolute inset-0 h-full w-full bg-black object-cover ${
                                isActive
                                  ? "z-10 opacity-100"
                                  : "pointer-events-none opacity-0"
                              }`}
                            />

                            {!isActive && (
                              <>
                                <img
                                  src={t.poster || t.image}
                                  alt={`${t.name} testimonial thumbnail`}
                                  loading="lazy"
                                  className="ts-poster pointer-events-none absolute inset-0 h-full w-full object-cover"
                                  onError={(e) => {
                                    e.currentTarget.src = t.image;
                                  }}
                                />

                                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

                                {/* Flex wrapper centers the button (no translate needed) */}
                                <div className="ts-play-wrap absolute inset-0 z-20 flex items-center justify-center">
                                  <button
                                    type="button"
                                    onClick={() => playVideo(idx)}
                                    aria-label={`Play ${t.name} testimonial`}
                                    className="ts-play flex h-14 w-14 items-center justify-center rounded-full bg-[#f05a2d] text-white sm:h-16 sm:w-16"
                                  >
                                    <PlayIcon />
                                  </button>
                                </div>

                                <span className="pointer-events-none absolute bottom-3 left-3 z-20 rounded-full bg-black/60 px-3 py-1 text-[11px] font-semibold text-white">
                                  Watch their story
                                </span>
                              </>
                            )}
                          </>
                        ) : (
                          <img
                            src={t.poster || t.image}
                            alt={`${t.name} testimonial`}
                            loading="lazy"
                            className="absolute inset-0 h-full w-full object-cover"
                            onError={(e) => {
                              e.currentTarget.src = t.image;
                            }}
                          />
                        )}
                      </div>

                      {/* Quote and author */}
                      <div className="flex flex-1 flex-col justify-between px-5 pb-5 pt-5 sm:px-6">
                        <div>
                          <QuoteMark />

                          <blockquote className="mt-3 text-[13px] font-light italic leading-relaxed text-[#444] sm:text-[15px]">
                            “{t.quote}”
                          </blockquote>
                        </div>

                        <figcaption className="mt-5 flex items-center justify-center gap-3 text-left">
                          <img
                            src={t.image}
                            alt=""
                            loading="lazy"
                            className="ts-avatar h-9 w-9 shrink-0 rounded-full bg-gray-300 object-cover sm:h-10 sm:w-10"
                          />

                          <div className="leading-tight">
                            <p className="text-[11px] font-bold text-[#f05a2d] sm:text-[12px]">
                              {t.name}
                            </p>

                            <p className="mt-0.5 text-[11px] text-gray-600 sm:text-[12px]">
                              {t.role}
                            </p>
                          </div>
                        </figcaption>
                      </div>
                    </motion.figure>
                  );
                })}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Next */}
          <button
            type="button"
            onClick={() => go(page + 1)}
            aria-label="Next testimonials"
            className="ts-arrow shrink-0 p-1 text-[color:var(--ts-text-soft)]"
          >
            <Chevron dir="right" />
          </button>
        </div>

        {/* Navigation dots */}
        <motion.div
          key={`dots-${animationKey}`}
          initial={{
            opacity: 0,
            y: shouldReduceMotion ? 0 : 12,
          }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: shouldReduceMotion ? 0 : 0.5,
            delay: shouldReduceMotion ? 0 : 0.3,
          }}
          className="mt-4 flex items-center justify-center"
        >
          {pages.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => go(i)}
              aria-label={`Go to slide ${i + 1}`}
              aria-current={i === page}
              className="p-1.5"
            >
              <span
                className={`block h-1.5 w-1.5 rounded-full transition-colors ${
                  i === page
                    ? "bg-[#f05a2d]"
                    : "bg-[color:var(--ts-dot)]"
                }`}
              />
            </button>
          ))}
        </motion.div>

      </div>
    </section>
  );
}

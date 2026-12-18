import { useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

// Shown as a 2 x 2 grid. "name" is only used for screen readers.
// poster = picture shown before the video is played
const testimonials = [
  { name: "Richard", poster: "/images/testimonial1.png", video: "/team/clientvideo1.mp4" },
  { name: "Jennifer", poster: "/images/testimonial2.png", video: "/team/clientvideo2.mp4" },
  { name: "Peterxpanos", poster: "/images/testimonial4.png", video: "/team/clientvideo3.mp4" },
  { name: "Client 4", poster: "/images/testimonial5.png", video: "/team/clientvideo4.mp4" },
];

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

export default function TestimonialsSection() {
  const [activeVideo, setActiveVideo] = useState(null);
  const videoRefs = useRef([]);
  const shouldReduceMotion = useReducedMotion();

  /* Play selected video */
  const playVideo = (idx) => {
    const video = videoRefs.current[idx];

    if (!video) return;

    /* Stop any other video */
    videoRefs.current.forEach((otherVideo, i) => {
      if (i !== idx && otherVideo) {
        otherVideo.pause();
        otherVideo.currentTime = 0;
      }
    });

    setActiveVideo(idx);

    video.play().catch((error) => {
      console.error("Video playback error:", error);
    });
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
      className="ts-root w-full overflow-x-clip bg-[color:var(--ts-bg)] py-16 font-['Manrope',sans-serif] text-[color:var(--ts-text)] sm:py-20 lg:py-28"
    >
      <style>{`
        .ts-root {
          --ts-bg: #1c1c1c;
          --ts-text: #ffffff;
          --ts-text-soft: rgba(255,255,255,.9);
          transition: background-color .3s ease, color .3s ease;
        }

        html.light .ts-root {
          --ts-bg: #ffffff;
          --ts-text: #1c1c1c;
          --ts-text-soft: rgba(28,28,28,.85);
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

        .ts-play:focus-visible {
          outline: 2px solid #f05a2d;
          outline-offset: 3px;
        }

        @keyframes ts-pulse {
          0% { box-shadow: 0 0 0 0 rgba(240,90,45,.55); }
          100% { box-shadow: 0 0 0 18px rgba(240,90,45,0); }
        }

        @media (prefers-reduced-motion: reduce) {
          .ts-root,
          .ts-testimonial-card,
          .ts-poster,
          .ts-play {
            transition: none !important;
            animation: none !important;
          }

          .ts-testimonial-card:hover .ts-poster,
          .ts-play:hover {
            transform: none !important;
          }
        }
      `}</style>

      <div className="mx-auto w-full max-w-[1300px] px-5 sm:px-6">

        {/* Heading */}
        <motion.div
          variants={labelVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="flex items-center gap-2"
        >
          <span className="rw-dot" aria-hidden="true" />
          <span className="rw-eyebrow text-[color:var(--ts-text-soft)]">
            Client Testimonials
          </span>
        </motion.div>

        <motion.h2
          variants={headingVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="rw-heading mt-4"
        >
          Trusted by Companies Building Their Future
        </motion.h2>

        {/* Videos: 2 x 2 grid, one per row on phones */}
        <div className="mt-8 grid gap-4 sm:mt-10 sm:grid-cols-2 sm:gap-5 lg:gap-6">
          {testimonials.map((t, idx) => {
            const isActive = activeVideo === idx;

            return (
              <motion.div
                key={t.video}
                custom={idx % 2}
                variants={cardVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                className="ts-testimonial-card relative aspect-[16/10] overflow-hidden rounded-2xl bg-[#111]"
              >
                {/* Always mounted, so play() can start it straight from the click */}
                <video
                  ref={(el) => {
                    videoRefs.current[idx] = el;
                  }}
                  src={t.video}
                  poster={t.poster}
                  controls={isActive}
                  playsInline
                  preload="metadata"
                  aria-label={`${t.name} testimonial video`}
                  className={`absolute inset-0 h-full w-full bg-black object-cover ${
                    isActive ? "z-10 opacity-100" : "pointer-events-none opacity-0"
                  }`}
                />

                {!isActive && (
                  <>
                    <img
                      src={t.poster}
                      alt={`${t.name} testimonial`}
                      loading="lazy"
                      className="ts-poster pointer-events-none absolute inset-0 h-full w-full object-cover"
                    />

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
                  </>
                )}
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

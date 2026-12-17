
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { blogApi, uploadUrl } from "../../lib/api";

/*
  Shows the newest published posts from the admin panel (/admin/dashboard).
  The API returns published posts only, newest publication date first.
  The whole section is hidden when there are none or the server is down.
*/
const POST_COUNT = 4;

const MotionLink = motion.create(Link);

const formatDate = (value) => {
  const date = new Date(value || NaN);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
};

export default function BlogSection() {
  const shouldReduceMotion = useReducedMotion();
  const [posts, setPosts] = useState(null); // null = loading

  useEffect(() => {
    let active = true;
    blogApi
      .listPublished()
      .then((data) => active && setPosts((data.posts || []).slice(0, POST_COUNT)))
      .catch((err) => {
        console.error("Latest blogs could not be loaded:", err);
        if (active) setPosts([]);
      });
    return () => {
      active = false;
    };
  }, []);

  const headingVariants = {
    hidden: {
      opacity: 0,
      y: shouldReduceMotion ? 0 : 35,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: shouldReduceMotion ? 0 : 0.7,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  const cardVariants = {
    hidden: {
      opacity: 0,
      y: shouldReduceMotion ? 0 : 55,
      scale: shouldReduceMotion ? 1 : 0.96,
    },
    visible: (index) => ({
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: shouldReduceMotion ? 0 : 0.65,
        delay: shouldReduceMotion ? 0 : index * 0.13,
        ease: [0.22, 1, 0.36, 1],
      },
    }),
  };

  if (posts?.length === 0) return null;

  return (
    <section className="bl-root w-full overflow-x-clip bg-[color:var(--bl-bg)] py-16 font-['Manrope',sans-serif] text-[color:var(--bl-text)] sm:py-20 lg:py-28">
      <style>{`
        /* ---------- Dark mode (default) ---------- */
        .bl-root {
          --bl-bg: #1c1c1c;
          --bl-text: #ffffff;
          --bl-text-soft: rgba(255, 255, 255, 0.9);
          --bl-text-muted: rgba(255, 255, 255, 0.6);
          --bl-card: #171717;
          --bl-card-hover: #1f1f1f;
          --bl-card-border: transparent;
          --bl-img-bg: #2a2a2a;
          transition: background-color .3s ease, color .3s ease;
        }

        /* ---------- Bright mode ---------- */
        html.light .bl-root {
          --bl-bg: #ffffff;
          --bl-text: #1c1c1c;
          --bl-text-soft: rgba(28, 28, 28, 0.85);
          --bl-text-muted: rgba(28, 28, 28, 0.55);
          --bl-card: #f1f1f1;
          --bl-card-hover: #e8e8e8;
          --bl-card-border: rgba(0, 0, 0, 0.06);
          --bl-img-bg: #dcdcdc;
        }

        /* Orange accent underline */
        .bl-accent-line {
          display: block;
          width: 65px;
          height: 4px;
          margin-top: 18px;
          border-radius: 10px;
          background: #f05a2d;
          transform-origin: left;
        }

        /* Card hover polish */
        .bl-card {
          transition:
            transform .4s cubic-bezier(.22, 1, .36, 1),
            background-color .3s ease,
            box-shadow .4s ease;
        }

        .bl-card:hover {
          box-shadow: 0 18px 40px rgba(0, 0, 0, .16);
        }

        .bl-card-image {
          transition: transform .7s cubic-bezier(.22, 1, .36, 1);
        }

        .bl-card:hover .bl-card-image {
          transform: scale(1.08);
        }

        .bl-card-arrow {
          display: inline-block;
          transition: transform .3s ease;
        }

        .bl-card:hover .bl-card-arrow {
          transform: translateX(5px);
        }

        @media (prefers-reduced-motion: reduce) {
          .bl-root,
          .bl-card,
          .bl-card-image,
          .bl-card-arrow {
            transition: none !important;
          }

          .bl-card:hover {
            transform: none !important;
          }

          .bl-card:hover .bl-card-image {
            transform: none !important;
          }
        }
      `}</style>

      <div className="mx-auto w-full max-w-[1300px] px-5 sm:px-6">

        {/* Section heading */}
        <motion.div
          variants={headingVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
        >
          <p className="rw-eyebrow flex items-center gap-2 text-[color:var(--bl-text-soft)]">
            <span className="rw-dot" aria-hidden="true" />
            Blogs
          </p>

          <h2 className="rw-heading mt-3">
            Latest Articles <span className="text-[#f05a2d]">&amp; Insights</span>
          </h2>

          <motion.span
            className="bl-accent-line"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{
              duration: shouldReduceMotion ? 0 : 0.8,
              delay: shouldReduceMotion ? 0 : 0.3,
              ease: "easeOut",
            }}
          />
        </motion.div>

        {/* Blog cards */}
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">

          {/* Placeholders keep the layout steady while loading */}
          {!posts &&
            Array.from({ length: POST_COUNT }, (_, i) => (
              <div
                key={i}
                aria-hidden="true"
                className="h-[320px] animate-pulse rounded-lg bg-[color:var(--bl-card)] motion-reduce:animate-none"
              />
            ))}

          {posts?.map((post, index) => (
            <MotionLink
              key={post.id}
              to={`/blog/${post.slug}`}
              custom={index}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{
                once: true,
                amount: 0.15,
              }}
              whileHover={
                shouldReduceMotion
                  ? undefined
                  : {
                      y: -9,
                      transition: { duration: 0.3 },
                    }
              }
              className="bl-card group flex flex-col overflow-hidden rounded-lg border border-[color:var(--bl-card-border)] bg-[color:var(--bl-card)] motion-reduce:transform-none"
            >
              {/* Image */}
              <div className="aspect-[16/10] w-full overflow-hidden bg-[color:var(--bl-img-bg)]">
                {post.image && (
                  <img
                    src={uploadUrl(post.image)}
                    alt={post.title}
                    loading="lazy"
                    className="bl-card-image h-full w-full object-cover"
                  />
                )}
              </div>

              {/* Content */}
              <div className="flex flex-1 flex-col px-3.5 pb-4 pt-3.5">

                {post.categories?.[0] && (
                  <span className="w-fit rounded-[3px] bg-[#f05a2d] px-2.5 py-1 text-[9px] font-bold uppercase tracking-wide text-white">
                    {post.categories[0]}
                  </span>
                )}

                <h3 className="rw-card-title mt-3 text-[color:var(--bl-text)]">
                  {post.title}
                </h3>

                <div className="mt-auto flex items-center justify-between pt-5">
                  <p className="text-[11px] font-bold text-[color:var(--bl-text-muted)]">
                    {formatDate(post.publication_date)}
                  </p>

                  <span
                    aria-hidden="true"
                    className="bl-card-arrow text-lg font-semibold text-[#f05a2d]"
                  >
                    →
                  </span>
                </div>

              </div>
            </MotionLink>
          ))}

        </div>
      </div>
    </section>
  );
}

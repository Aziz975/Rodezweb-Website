
import { useState, useEffect, useMemo } from "react";
import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "motion/react";

// Admin avatar
const AVATAR =
  "https://secure.gravatar.com/avatar/75c38e32cdecce71f0633de6f67b4272b4a1d844a7781d382931765efffd06c5?s=112&d=mm&r=g";

// API configuration
const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const POSTS_PER_PAGE = 4;

const WHATSAPP_URL =
  "https://wa.me/91XXXXXXXXXX?text=Hi%2C%20I%20want%20a%20free%20consultation%20for%20my%20project";

const categoryHref = (category) =>
  `/category/${category.toLowerCase().replace(/\s+/g, "-")}`;

const createSlug = (value = "") =>
  value.toLowerCase().trim().replace(/\s+/g, "-");

// Handle JSON arrays returned by MySQL
const parseJsonArray = (value) => {
  if (Array.isArray(value)) return value;

  if (!value) return [];

  try {
    const parsed = JSON.parse(value);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

// Format publication date
const formatDate = (date) => {
  if (!date) return "";

  const parsedDate = new Date(
    String(date).replace(" ", "T")
  );

  if (Number.isNaN(parsedDate.getTime())) return "";

  return parsedDate.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
};


const API_ORIGIN = API_URL.replace(/\/api\/?$/, "");

const getImageUrl = (image) => {
  if (!image) return "/images/blog-placeholder.png";

  if (/^https?:\/\//i.test(image)) {
    return image;
  }

  return `${API_ORIGIN}/${image.replace(/^\/+/, "")}`;
};

// Animation settings
const fadeUp = {
  hidden: {
    opacity: 0,
    y: 45,
  },
  visible: {
    opacity: 1,
    y: 0,
  },
};

const fadeLeft = {
  hidden: {
    opacity: 0,
    x: 45,
  },
  visible: {
    opacity: 1,
    x: 0,
  },
};

const fadeRight = {
  hidden: {
    opacity: 0,
    x: -45,
  },
  visible: {
    opacity: 1,
    x: 0,
  },
};

const smoothTransition = {
  duration: 0.75,
  ease: [0.22, 1, 0.36, 1],
};

function Reveal({
  children,
  className = "",
  direction = "up",
  delay = 0,
  amount = 0.15,
  reducedMotion = false,
}) {
  const variants = {
    up: fadeUp,
    left: fadeLeft,
    right: fadeRight,
  };

  return (
    <motion.div
      className={className}
      variants={variants[direction]}
      initial="hidden"
      whileInView="visible"
      viewport={{
        once: false,
        amount,
        margin: "0px 0px -60px 0px",
      }}
      transition={
        reducedMotion
          ? { duration: 0 }
          : {
            ...smoothTransition,
            delay,
          }
      }
    >
      {children}
    </motion.div>
  );
}

export default function Blog() {
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);

  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const shouldReduceMotion = useReducedMotion();

  const transition = shouldReduceMotion
    ? { duration: 0 }
    : smoothTransition;

  // FETCH BLOG POSTS FROM DATABASE
  useEffect(() => {
    const controller = new AbortController();

    const fetchPosts = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          `${API_URL}/blogs`,
          {
            method: "GET",
            headers: {
              Accept: "application/json",
            },
            signal: controller.signal,
          }
        );

        if (!response.ok) {
          throw new Error(
            `Failed to fetch blogs (${response.status})`
          );
        }

        const result = await response.json();

        const blogData = Array.isArray(result)
          ? result
          : result.posts || [];

        const formattedPosts = blogData.map((post) => ({
          ...post,

          categories: parseJsonArray(post.categories),

          tags: parseJsonArray(post.tags),

          date: formatDate(post.publication_date),

          read: post.read_time || "5 min read",

          image: getImageUrl(
            post.image ||
            post.image_url ||
            post.featured_image
          ),

          excerpt:
            post.excerpt ||
            post.description ||
            "",

          author_name:
            post.author_name || "admin",
        }));

        setPosts(formattedPosts);
      } catch (err) {
        if (err.name !== "AbortError") {
          console.error("Blog API Error:", err);

          setError(
            "Unable to load blog posts. Please try again later."
          );
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchPosts();

    return () => controller.abort();
  }, []);

  // SEARCH POSTS
  const filtered = useMemo(() => {
    const search = query.trim().toLowerCase();

    if (!search) return posts;

    return posts.filter((post) =>
      [
        post.title,
        post.excerpt,
        post.description,
        ...post.categories,
        ...post.tags.map((tag) =>
          typeof tag === "string" ? tag : tag.name || ""
        ),
      ]
        .join(" ")
        .toLowerCase()
        .includes(search)
    );
  }, [posts, query]);

  // PAGINATION
  const totalPages = Math.max(
    1,
    Math.ceil(filtered.length / POSTS_PER_PAGE)
  );

  const paginatedPosts = filtered.slice(
    (page - 1) * POSTS_PER_PAGE,
    page * POSTS_PER_PAGE
  );

  const pages = Array.from(
    { length: totalPages },
    (_, index) => index + 1
  );

  // RECENT POSTS
  const recentPosts = posts.slice(0, 5);

  // DYNAMIC CATEGORIES
  const categories = [
    ...new Set(
      posts.flatMap((post) => post.categories)
    ),
  ].sort();

  // DYNAMIC TAGS
  const tags = [
    ...new Map(
      posts.flatMap((post) =>
        post.tags.map((tag) => {
          const name =
            typeof tag === "string"
              ? tag
              : tag.name || "";

          const slug =
            typeof tag === "string"
              ? createSlug(tag)
              : tag.slug || createSlug(name);

          return [slug, [name, slug]];
        })
      )
    ).values(),
  ];

  return (
    <div className="min-h-screen overflow-hidden bg-[#1e1e1e] font-['Plus_Jakarta_Sans',system-ui,sans-serif] text-[#fdfaf9] light:bg-[#fafafa] light:text-[#1c1c1c]">

      {/* HERO SECTION */}

      <section className="relative flex min-h-[446px] items-center overflow-hidden bg-[#262626] px-6 py-16 lg:px-[7.5%] light:bg-[#f0f0f0]">

        {/* Decorative background circles */}

        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 -top-40 h-[400px] w-[400px] rounded-full border border-[#ef5d39]/20"
          animate={
            shouldReduceMotion
              ? {}
              : {
                scale: [1, 1.15, 1],
                rotate: [0, 90, 180],
              }
          }
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: "linear",
          }}
        />

        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-40 right-[20%] h-[300px] w-[300px] rounded-full bg-[#ef5d39]/[0.06] blur-3xl"
          animate={
            shouldReduceMotion
              ? {}
              : {
                y: [0, -35, 0],
                scale: [1, 1.2, 1],
              }
          }
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        <div className="relative z-10 mx-auto w-full max-w-[1620px]">

          <motion.h2
            initial={
              shouldReduceMotion
                ? false
                : { opacity: 0, y: 25 }
            }
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...transition, delay: 0.15 }}
            className="mb-6 text-[clamp(1.5rem,1.7vw,2rem)] font-normal text-[#ef5d39]"
          >
            Our stories
          </motion.h2>

          <motion.h1
            initial={
              shouldReduceMotion
                ? false
                : { opacity: 0, y: 55, scale: 0.96 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ ...transition, delay: 0.3 }}
            className="text-[clamp(2.6rem,4.1vw,4.9rem)] font-bold uppercase leading-none"
          >
            We create
            <br />
            Awesome Blog
          </motion.h1>

          <motion.div
            initial={{ width: 0 }}
            animate={{ width: "100px" }}
            transition={{
              duration: shouldReduceMotion ? 0 : 1,
              delay: 0.65,
            }}
            className="mt-8 h-1 rounded-full bg-[#ef5d39]"
          />

        </div>
      </section>

      {/* BLOG POSTS + SIDEBAR */}

      <section className="px-6 py-16 lg:px-[7.5%] lg:py-[120px]">

        <div className="mx-auto grid max-w-[1620px] gap-16 lg:grid-cols-[1075fr_460fr] lg:gap-20">

          {/* POSTS */}

          <div>

            <AnimatePresence mode="popLayout">

              {/* LOADING */}

              {loading && (
                <motion.p
                  key="loading"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="mb-10 text-[1.3rem] text-[#d0d0d0]"
                >
                  Loading blog posts...
                </motion.p>
              )}

              {/* ERROR */}

              {!loading && error && (
                <motion.div
                  key="error"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mb-10"
                >
                  <p className="text-[1.3rem] text-red-400">
                    {error}
                  </p>

                  <button
                    onClick={() => window.location.reload()}
                    className="mt-4 text-[#ef5d39] underline"
                  >
                    Try Again
                  </button>
                </motion.div>
              )}

              {/* EMPTY POSTS */}

              {!loading &&
                !error &&
                filtered.length === 0 && (
                  <motion.p
                    key="empty"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="text-[1.3rem] text-[#d9d9d9] light:text-[#555555]"
                  >
                    {query
                      ? "No posts found."
                      : "No blog posts published yet."}
                  </motion.p>
                )}

              {/* BLOG CARDS */}

              {!loading &&
                !error &&
                paginatedPosts.map((p, index) => (

                  <motion.article
                    key={p.slug}
                    layout
                    initial={
                      shouldReduceMotion
                        ? false
                        : {
                          opacity: 0,
                          y: 65,
                        }
                    }
                    whileInView={{
                      opacity: 1,
                      y: 0,
                    }}
                    viewport={{
                      once: false,
                      amount: 0.12,
                      margin: "0px 0px -50px 0px",
                    }}
                    transition={{
                      ...transition,
                      delay: shouldReduceMotion
                        ? 0
                        : index * 0.12,
                    }}
                    className="mb-20"
                  >

                    {/* IMAGE */}

                    <motion.a
                      href={`/${p.slug}`}
                      className="group block overflow-hidden rounded-[45px]"
                      whileHover={
                        shouldReduceMotion
                          ? {}
                          : { scale: 0.985 }
                      }
                      transition={{ duration: 0.4 }}
                    >

                      <motion.img
                        src={p.image}
                        alt={p.title}
                        loading="lazy"
                        className="aspect-video w-full object-cover"
                        initial={
                          shouldReduceMotion
                            ? false
                            : { scale: 1.12 }
                        }
                        whileInView={{ scale: 1 }}
                        viewport={{
                          once: false,
                          amount: 0.15,
                        }}
                        whileHover={
                          shouldReduceMotion
                            ? {}
                            : { scale: 1.055 }
                        }
                        transition={{
                          duration: 1,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                      />

                    </motion.a>

                    {/* CATEGORIES */}

                    {p.categories.length > 0 && (
                      <motion.div
                        className="mt-8 flex flex-wrap gap-3"
                        initial="hidden"
                        whileInView="visible"
                        viewport={{
                          once: false,
                          amount: 0.3,
                        }}
                        variants={{
                          hidden: {},
                          visible: {
                            transition: {
                              staggerChildren: 0.1,
                            },
                          },
                        }}
                      >

                        {p.categories.map((c) => (

                          <motion.a
                            key={c}
                            href={categoryHref(c)}
                            variants={{
                              hidden: {
                                opacity: 0,
                                y: 15,
                              },
                              visible: {
                                opacity: 1,
                                y: 0,
                              },
                            }}
                            transition={transition}
                            whileHover={
                              shouldReduceMotion
                                ? {}
                                : { y: -4, scale: 1.04 }
                            }
                            className="rounded-full bg-[#2a2a2a] px-4 py-2 text-[1.1rem] hover:bg-[#383838] light:bg-[#eeeeee] light:text-[#333333] light:hover:bg-[#e2e2e2]"
                          >
                            {c}
                          </motion.a>

                        ))}

                      </motion.div>
                    )}

                    {/* TITLE */}

                    <Reveal
                      reducedMotion={shouldReduceMotion}
                      delay={0.05}
                    >

                      <a
                        href={`/${p.slug}`}
                        className="block"
                      >

                        <motion.h2
                          whileHover={
                            shouldReduceMotion
                              ? {}
                              : { x: 8 }
                          }
                          transition={{ duration: 0.3 }}
                          className="mt-6 text-[clamp(1.8rem,2.9vw,2.9rem)] font-bold leading-[1.2] hover:text-[#ef5d39]"
                        >
                          {p.title}
                        </motion.h2>

                      </a>

                    </Reveal>

                    {/* EXCERPT */}

                    <Reveal
                      reducedMotion={shouldReduceMotion}
                      delay={0.08}
                    >

                      <p className="mt-6 text-[1.3rem] font-light leading-[1.65] text-[#d0d0d0] light:text-[#555555]">
                        {p.excerpt}
                      </p>

                    </Reveal>

                    {/* AUTHOR AND DATE */}

                    <Reveal
                      reducedMotion={shouldReduceMotion}
                      delay={0.12}
                    >

                      <div className="mt-8 flex items-center justify-between border-t border-[#333] pt-7 light:border-[#dddddd]">

                        <div className="flex items-center gap-4">

                          <motion.a
                            href="/author/admin"
                            whileHover={
                              shouldReduceMotion
                                ? {}
                                : {
                                  scale: 1.12,
                                  rotate: 5,
                                }
                            }
                            transition={{ duration: 0.3 }}
                          >

                            <img
                              src={AVATAR}
                              alt={p.author_name}
                              loading="lazy"
                              className="h-14 w-14 rounded-full object-cover"
                            />

                          </motion.a>

                          <div>

                            <a
                              href="/author/admin"
                              className="text-[1.15rem] font-semibold leading-tight"
                            >
                              {p.author_name}
                            </a>

                            <p className="text-[1.1rem] text-[#9a9a9a] light:text-[#777777]">
                              {p.date}

                              <span className="mx-1.5">
                                •
                              </span>

                              {p.read}
                            </p>

                          </div>

                        </div>

                        <motion.a
                          href={`/${p.slug}`}
                          whileHover={
                            shouldReduceMotion
                              ? {}
                              : { x: 7 }
                          }
                          transition={{ duration: 0.25 }}
                          className="text-[1.15rem] text-[#ef5d39] hover:underline"
                        >
                          Read More →
                        </motion.a>

                      </div>

                    </Reveal>

                  </motion.article>

                ))}

            </AnimatePresence>

            {/* PAGINATION */}

            {!loading &&
              !error &&
              filtered.length > POSTS_PER_PAGE && (

                <Reveal reducedMotion={shouldReduceMotion}>

                  <nav
                    aria-label="Pagination"
                    className="flex flex-wrap items-center justify-center gap-1 pt-4 text-[1.3rem]"
                  >

                    <motion.button
                      disabled={page === 1}
                      onClick={() =>
                        setPage((current) =>
                          Math.max(1, current - 1)
                        )
                      }
                      whileHover={
                        shouldReduceMotion
                          ? {}
                          : { x: -5 }
                      }
                      className="mr-3 px-2 text-[#9a9a9a] hover:text-white disabled:opacity-30 light:hover:text-[#1c1c1c]"
                    >
                      ← Previous
                    </motion.button>

                    {pages.map((n) => (

                      <motion.button
                        key={n}
                        onClick={() => setPage(n)}
                        aria-current={
                          page === n ? "page" : undefined
                        }
                        whileHover={
                          shouldReduceMotion
                            ? {}
                            : { scale: 1.12, y: -3 }
                        }
                        whileTap={
                          shouldReduceMotion
                            ? {}
                            : { scale: 0.9 }
                        }
                        transition={{ duration: 0.2 }}
                        className={`flex h-[46px] min-w-[46px] items-center justify-center rounded-full px-2 transition-colors ${page === n
                            ? "bg-[#444] text-white light:bg-[#1c1c1c] light:text-white"
                            : "hover:bg-[#2a2a2a] light:hover:bg-[#e8e8e8]"
                          }`}
                      >
                        {n}
                      </motion.button>

                    ))}

                    <motion.button
                      disabled={page >= totalPages}
                      onClick={() =>
                        setPage((current) =>
                          Math.min(totalPages, current + 1)
                        )
                      }
                      whileHover={
                        shouldReduceMotion
                          ? {}
                          : { x: 5 }
                      }
                      className="ml-3 px-2 text-[#9a9a9a] hover:text-white disabled:opacity-30 light:hover:text-[#1c1c1c]"
                    >
                      Next →
                    </motion.button>

                  </nav>

                </Reveal>
              )}

          </div>

          {/* SIDEBAR */}

          <aside className="space-y-16">

            {/* SEARCH */}

            <Reveal
              direction="left"
              reducedMotion={shouldReduceMotion}
            >

              <div>

                <h3 className="mb-8 text-[2.2rem] font-bold leading-tight">
                  Search
                </h3>

                <label className="relative block max-w-[300px]">

                  <span className="sr-only">
                    Search posts
                  </span>

                  <svg
                    viewBox="0 0 24 24"
                    width="24"
                    height="24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#bbb]"
                    aria-hidden="true"
                  >
                    <circle cx="11" cy="11" r="7" />
                    <path d="m20 20-4-4" />
                  </svg>

                  <input
                    type="search"
                    value={query}
                    onChange={(e) => {
                      setQuery(e.target.value);
                      setPage(1);
                    }}
                    placeholder="Search posts..."
                    className="h-14 w-full rounded-lg border border-[#444] bg-transparent pl-12 pr-4 text-[1.1rem] text-[#fdfaf9] outline-none transition-colors focus:border-[#ef5d39] light:border-[#cccccc] light:text-[#1c1c1c] light:placeholder:text-[#888888]"
                  />

                </label>

              </div>

            </Reveal>

            {/* RECENT POSTS */}

            <Reveal
              direction="left"
              delay={0.08}
              reducedMotion={shouldReduceMotion}
            >

              <div>

                <h3 className="mb-8 text-[2.2rem] font-bold leading-tight">
                  Recent Posts
                </h3>

                {recentPosts.length > 0 ? (

                  <ul className="list-disc space-y-4 pl-5 marker:text-[#777]">

                    {recentPosts.map((r, index) => (

                      <motion.li
                        key={r.id || r.slug}
                        initial={
                          shouldReduceMotion
                            ? false
                            : { opacity: 0, x: 20 }
                        }
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{
                          once: false,
                          amount: 0.2,
                        }}
                        transition={{
                          ...transition,
                          delay: index * 0.08,
                        }}
                        className="text-[1.3rem] leading-[1.15]"
                      >

                        <a
                          href={`/${r.slug}`}
                          className="transition-colors hover:text-[#ef5d39]"
                        >
                          {r.title}
                        </a>

                      </motion.li>

                    ))}

                  </ul>

                ) : (
                  <p className="text-[1.3rem] text-[#d0d0d0] light:text-[#555555]">
                    No recent posts.
                  </p>
                )}

              </div>

            </Reveal>

            {/* RECENT COMMENTS */}

            <Reveal
              direction="left"
              delay={0.12}
              reducedMotion={shouldReduceMotion}
            >

              <div>

                <h3 className="mb-8 text-[2.2rem] font-bold leading-tight">
                  Recent Comments
                </h3>

                <p className="text-[1.3rem] text-[#d0d0d0] light:text-[#555555]">
                  No comments to show.
                </p>

              </div>

            </Reveal>

            {/* CATEGORIES */}

            <Reveal
              direction="left"
              delay={0.08}
              reducedMotion={shouldReduceMotion}
            >

              <div>

                <h3 className="mb-8 text-[2.2rem] font-bold leading-tight">
                  Categories
                </h3>

                {categories.length > 0 ? (

                  <ul className="list-disc space-y-3.5 pl-5 marker:text-[#777]">

                    {categories.map((c, index) => (

                      <motion.li
                        key={c}
                        initial={
                          shouldReduceMotion
                            ? false
                            : { opacity: 0, x: 20 }
                        }
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{
                          once: false,
                          amount: 0.2,
                        }}
                        transition={{
                          ...transition,
                          delay: index * 0.045,
                        }}
                        className="text-[1.3rem]"
                      >

                        <a
                          href={categoryHref(c)}
                          className="transition-colors hover:text-[#ef5d39]"
                        >
                          {c}
                        </a>

                      </motion.li>

                    ))}

                  </ul>

                ) : (
                  <p className="text-[1.3rem] text-[#d0d0d0] light:text-[#555555]">
                    No categories available.
                  </p>
                )}

              </div>

            </Reveal>

            {/* TAGS */}

            <Reveal
              direction="left"
              delay={0.1}
              reducedMotion={shouldReduceMotion}
            >

              <div>

                <h3 className="mb-8 text-[2.2rem] font-bold leading-tight">
                  Tags
                </h3>

                {tags.length > 0 ? (

                  <div className="flex flex-wrap gap-x-2 gap-y-2.5">

                    {tags.map(([name, slug], index) => (

                      <motion.a
                        key={slug}
                        href={`/tag/${slug}`}
                        initial={
                          shouldReduceMotion
                            ? false
                            : {
                              opacity: 0,
                              scale: 0.85,
                            }
                        }
                        whileInView={{
                          opacity: 1,
                          scale: 1,
                        }}
                        viewport={{
                          once: false,
                          amount: 0.2,
                        }}
                        transition={{
                          ...transition,
                          delay: index * 0.025,
                        }}
                        whileHover={
                          shouldReduceMotion
                            ? {}
                            : { y: -4, scale: 1.05 }
                        }
                        className="rounded-full bg-[#2a2a2a] px-4 py-2 text-[1.1rem] transition-colors hover:bg-[#383838] light:bg-[#eeeeee] light:text-[#333333] light:hover:bg-[#e2e2e2]"
                      >
                        #{name}
                      </motion.a>

                    ))}

                  </div>

                ) : (
                  <p className="text-[1.3rem] text-[#d0d0d0] light:text-[#555555]">
                    No tags available.
                  </p>
                )}

              </div>

            </Reveal>

          </aside>

        </div>

      </section>

      {/* WHATSAPP FLOATING BUTTON */}

      {/* <motion.a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Get free consultation on WhatsApp"
        initial={
          shouldReduceMotion
            ? false
            : { opacity: 0, scale: 0.5, y: 30 }
        }
        animate={{
          opacity: 1,
          scale: 1,
          y: 0,
        }}
        transition={{
          ...transition,
          delay: 1,
        }}
        whileHover={
          shouldReduceMotion
            ? {}
            : { scale: 1.06, y: -5 }
        }
        whileTap={
          shouldReduceMotion
            ? {}
            : { scale: 0.94 }
        }
        className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-3 rounded-full bg-[#25d366] p-3.5 font-[Arial,Helvetica,sans-serif] text-lg text-white shadow-xl shadow-black/20 no-underline focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-[3px] focus-visible:outline-white md:py-3 md:pl-5 md:pr-7"
      >

        <motion.svg
          viewBox="0 0 24 24"
          width="30"
          height="30"
          aria-hidden="true"
          animate={
            shouldReduceMotion
              ? {}
              : { rotate: [0, -8, 8, -5, 0] }
          }
          transition={{
            duration: 2.5,
            repeat: Infinity,
            repeatDelay: 4,
          }}
        >

          <path
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            d="M12 3a9 9 0 0 0-7.7 13.6L3 21l4.5-1.2A9 9 0 1 0 12 3Z"
          />

          <path
            fill="currentColor"
            d="M16.4 14.3c-.2-.1-1.3-.6-1.5-.7-.2-.1-.4-.1-.5.1l-.7.9c-.1.2-.3.2-.5.1a6 6 0 0 1-3-2.6c-.2-.3.2-.3.6-1 .1-.1 0-.3 0-.4l-.7-1.6c-.2-.4-.3-.4-.5-.4h-.4a.8.8 0 0 0-.6.3 2.5 2.5 0 0 0-.8 1.9c0 1.1.8 2.2.9 2.3.1.2 1.6 2.5 3.9 3.5 1.5.6 2 .6 2.7.5.4-.1 1.3-.5 1.5-1.1.2-.5.2-1 .1-1.1l-.5-.3Z"
          />

        </motion.svg>

        <span className="hidden md:inline">
          Get Free Consultation for the Project !
        </span>

      </motion.a> */}

    </div>
  );
}

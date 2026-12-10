import { useState, useEffect, useMemo, useRef } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import DOMPurify from "dompurify";

// Admin avatar
const AVATAR =
  "https://secure.gravatar.com/avatar/75c38e32cdecce71f0633de6f67b4272b4a1d844a7781d382931765efffd06c5?s=112&d=mm&r=g";

// API configuration
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";
const API_ORIGIN = API_URL.replace(/\/api\/?$/, "");

const POSTS_PER_PAGE = 4;

const WHATSAPP_URL =
  "https://wa.me/91XXXXXXXXXX?text=Hi%2C%20I%20want%20a%20free%20consultation%20for%20my%20project";

const categoryHref = (category) =>
  `/category/${category.toLowerCase().replace(/\s+/g, "-")}`;

const createSlug = (value = "") => value.toLowerCase().trim().replace(/\s+/g, "-");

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
  const parsedDate = new Date(String(date).replace(" ", "T"));
  if (Number.isNaN(parsedDate.getTime())) return "";
  return parsedDate.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
};

const getImageUrl = (image) => {
  if (!image) return "/images/blog-placeholder.png";
  if (/^https?:\/\//i.test(image)) return image;
  return `${API_ORIGIN}/${image.replace(/^\/+/, "")}`;
};

// Prepare article HTML: sanitize, fix relative image paths, wrap plain text in <p>
const buildContentHtml = (raw = "") => {
  const hasTags = /<\/?[a-z][\s\S]*>/i.test(raw);

  const html = hasTags
    ? raw
    : raw
        .split(/\n{2,}/)
        .map(
          (p) =>
            `<p>${p
              .replace(/&/g, "&amp;")
              .replace(/</g, "&lt;")
              .replace(/\n/g, "<br/>")}</p>`
        )
        .join("");

  // To allow YouTube / iframe embeds use:
  // DOMPurify.sanitize(html, { ADD_TAGS: ["iframe"], ADD_ATTR: ["allow", "allowfullscreen", "frameborder"] })
  const clean = DOMPurify.sanitize(html);
  const doc = new DOMParser().parseFromString(clean, "text/html");

  doc.querySelectorAll("img").forEach((img) => {
    const src = img.getAttribute("src");
    if (src && !/^(https?:|data:)/i.test(src)) {
      img.setAttribute("src", `${API_ORIGIN}/${src.replace(/^\/+/, "")}`);
    }
    img.setAttribute("loading", "lazy");
  });

  doc.querySelectorAll("a[href]").forEach((a) => {
    if (/^https?:\/\//i.test(a.getAttribute("href"))) {
      a.setAttribute("target", "_blank");
      a.setAttribute("rel", "noopener noreferrer");
    }
  });

  return doc.body.innerHTML;
};

// Animation settings
const fadeUp = { hidden: { opacity: 0, y: 45 }, visible: { opacity: 1, y: 0 } };
const fadeLeft = { hidden: { opacity: 0, x: 45 }, visible: { opacity: 1, x: 0 } };
const fadeRight = { hidden: { opacity: 0, x: -45 }, visible: { opacity: 1, x: 0 } };

const smoothTransition = { duration: 0.75, ease: [0.22, 1, 0.36, 1] };

function Reveal({
  children,
  className = "",
  direction = "up",
  delay = 0,
  amount = 0.15,
  reducedMotion = false,
}) {
  const variants = { up: fadeUp, left: fadeLeft, right: fadeRight };

  return (
    <motion.div
      className={className}
      variants={variants[direction]}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: false, amount, margin: "0px 0px -60px 0px" }}
      transition={
        reducedMotion ? { duration: 0 } : { ...smoothTransition, delay }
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

  // Popup article state
  const [selectedPost, setSelectedPost] = useState(null);
  const [postLoading, setPostLoading] = useState(false);
  const [postError, setPostError] = useState("");
  const postRequestRef = useRef(null);

  const shouldReduceMotion = useReducedMotion();
  const transition = shouldReduceMotion ? { duration: 0 } : smoothTransition;

  // Lock background scrolling and support Escape when an article is open.
  useEffect(() => {
    if (!selectedPost) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event) => {
      if (event.key === "Escape") closePost();
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedPost]);

  // Cancel any in-flight article request on unmount
  useEffect(() => () => postRequestRef.current?.abort(), []);

  const closePost = () => {
    postRequestRef.current?.abort();
    setSelectedPost(null);
    setPostLoading(false);
    setPostError("");
  };

  // Open popup instantly with list data, then load the FULL article (with content)
  const openPost = async (post) => {
    postRequestRef.current?.abort();
    const controller = new AbortController();
    postRequestRef.current = controller;

    setSelectedPost(post);
    setPostError("");
    setPostLoading(true);

    try {
      const res = await fetch(`${API_URL}/blogs/${encodeURIComponent(post.slug)}`, {
        headers: { Accept: "application/json" },
        signal: controller.signal,
      });

      if (!res.ok) throw new Error(`Failed to fetch article (${res.status})`);

      const result = await res.json();
      const full = result.post || result;

      // Merge the full article into the selected post
      setSelectedPost((prev) =>
        prev && prev.slug === post.slug
          ? {
              ...prev,
              ...full,
              categories: parseJsonArray(full.categories),
              tags: parseJsonArray(full.tags),
              image: prev.image, // keep already formatted image URL
              date: prev.date,
              read: prev.read,
              author_name: full.author_name || prev.author_name || "admin",
            }
          : prev
      );
    } catch (err) {
      if (err.name !== "AbortError") {
        console.error("Open post error:", err);
        setPostError("Unable to load the full article. Please try again.");
      }
    } finally {
      if (!controller.signal.aborted) setPostLoading(false);
    }
  };

  // FETCH BLOG POSTS FROM DATABASE
  useEffect(() => {
    const controller = new AbortController();

    const fetchPosts = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(`${API_URL}/blogs`, {
          method: "GET",
          headers: { Accept: "application/json" },
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(`Failed to fetch blogs (${response.status})`);
        }

        const result = await response.json();
        const blogData = Array.isArray(result) ? result : result.posts || [];

        const formattedPosts = blogData.map((post) => ({
          ...post,
          categories: parseJsonArray(post.categories),
          tags: parseJsonArray(post.tags),
          date: formatDate(post.publication_date),
          read: post.read_time || "5 min read",
          image: getImageUrl(post.image || post.image_url || post.featured_image),
          excerpt: post.excerpt || post.description || "",
          author_name: post.author_name || "admin",
        }));

        setPosts(formattedPosts);
      } catch (err) {
        if (err.name !== "AbortError") {
          console.error("Blog API Error:", err);
          setError("Unable to load blog posts. Please try again later.");
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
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
        ...post.tags.map((tag) => (typeof tag === "string" ? tag : tag.name || "")),
      ]
        .join(" ")
        .toLowerCase()
        .includes(search)
    );
  }, [posts, query]);

  // PAGINATION
  const totalPages = Math.max(1, Math.ceil(filtered.length / POSTS_PER_PAGE));

  const paginatedPosts = filtered.slice(
    (page - 1) * POSTS_PER_PAGE,
    page * POSTS_PER_PAGE
  );

  const pages = Array.from({ length: totalPages }, (_, index) => index + 1);

  // RECENT POSTS
  const recentPosts = posts.slice(0, 5);

  // DYNAMIC CATEGORIES
  const categories = [...new Set(posts.flatMap((post) => post.categories))].sort();

  // DYNAMIC TAGS
  const tags = [
    ...new Map(
      posts.flatMap((post) =>
        post.tags.map((tag) => {
          const name = typeof tag === "string" ? tag : tag.name || "";
          const slug =
            typeof tag === "string" ? createSlug(tag) : tag.slug || createSlug(name);
          return [slug, [name, slug]];
        })
      )
    ).values(),
  ];

  // Article HTML for the popup (only recomputed when the post changes)
  const articleHtml = useMemo(() => {
    if (!selectedPost) return "";
    return buildContentHtml(
      selectedPost.content ||
        selectedPost.description ||
        selectedPost.excerpt ||
        "<p>Article content is not available.</p>"
    );
  }, [selectedPost]);

  return (
    <div className="min-h-screen overflow-hidden bg-[#1e1e1e] font-['Plus_Jakarta_Sans',system-ui,sans-serif] text-[#fdfaf9] light:bg-[#fafafa] light:text-[#1c1c1c]">
      {/* HERO SECTION */}

      <section className="relative flex min-h-[446px] items-center overflow-hidden bg-[#262626] px-6 py-16 lg:px-[7.5%] light:bg-[#f0f0f0]">
        {/* Decorative background circles */}

        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 -top-40 h-[400px] w-[400px] rounded-full border border-[#ef5d39]/20"
          animate={
            shouldReduceMotion ? {} : { scale: [1, 1.15, 1], rotate: [0, 90, 180] }
          }
          transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
        />

        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-40 right-[20%] h-[300px] w-[300px] rounded-full bg-[#ef5d39]/[0.06] blur-3xl"
          animate={shouldReduceMotion ? {} : { y: [0, -35, 0], scale: [1, 1.2, 1] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />

        <div className="relative z-10 mx-auto w-full max-w-[1620px]">
          <motion.p
            initial={shouldReduceMotion ? false : { opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...transition, delay: 0.15 }}
            className="rw-eyebrow mb-6 flex items-center gap-2"
          >
            <span className="rw-dot" aria-hidden="true" />
            Our stories
          </motion.p>

          <motion.h1
            initial={shouldReduceMotion ? false : { opacity: 0, y: 55, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ ...transition, delay: 0.3 }}
            className="rw-heading"
          >
            We create
            <br />
            Awesome Blog
          </motion.h1>

          <motion.div
            initial={{ width: 0 }}
            animate={{ width: "100px" }}
            transition={{ duration: shouldReduceMotion ? 0 : 1, delay: 0.65 }}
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
                  <p className="text-[1.3rem] text-red-400">{error}</p>

                  <button
                    onClick={() => window.location.reload()}
                    className="mt-4 text-[#ef5d39] underline"
                  >
                    Try Again
                  </button>
                </motion.div>
              )}

              {/* EMPTY POSTS */}

              {!loading && !error && filtered.length === 0 && (
                <motion.p
                  key="empty"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="text-[1.3rem] text-[#d9d9d9] light:text-[#555555]"
                >
                  {query ? "No posts found." : "No blog posts published yet."}
                </motion.p>
              )}

              {/* BLOG CARDS */}

              {!loading &&
                !error &&
                paginatedPosts.map((p, index) => (
                  <motion.article
                    key={p.slug}
                    layout
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 65 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{
                      once: false,
                      amount: 0.12,
                      margin: "0px 0px -50px 0px",
                    }}
                    transition={{
                      ...transition,
                      delay: shouldReduceMotion ? 0 : index * 0.12,
                    }}
                    className="mb-20"
                  >
                    {/* IMAGE */}

                    <button
                      type="button"
                      onClick={() => openPost(p)}
                      aria-label={`Read ${p.title}`}
                      className="group block w-full overflow-hidden rounded-[45px] text-left"
                    >
                      <img
                        src={p.image}
                        alt={p.title}
                        loading="lazy"
                        className="aspect-video w-full object-cover"
                      />
                    </button>

                    {/* CATEGORIES */}

                    {p.categories.length > 0 && (
                      <motion.div
                        className="mt-8 flex flex-wrap gap-3"
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: false, amount: 0.3 }}
                        variants={{
                          hidden: {},
                          visible: { transition: { staggerChildren: 0.1 } },
                        }}
                      >
                        {p.categories.map((c) => (
                          <motion.a
                            key={c}
                            href={categoryHref(c)}
                            variants={{
                              hidden: { opacity: 0, y: 15 },
                              visible: { opacity: 1, y: 0 },
                            }}
                            transition={transition}
                            whileHover={shouldReduceMotion ? {} : { y: -4, scale: 1.04 }}
                            className="rounded-full bg-[#2a2a2a] px-4 py-2 text-[1.1rem] hover:bg-[#383838] light:bg-[#eeeeee] light:text-[#333333] light:hover:bg-[#e2e2e2]"
                          >
                            {c}
                          </motion.a>
                        ))}
                      </motion.div>
                    )}

                    {/* TITLE */}

                    <Reveal reducedMotion={shouldReduceMotion} delay={0.05}>
                      <button
                        type="button"
                        onClick={() => openPost(p)}
                        className="block text-left"
                      >
                        <h2 className="rw-subheading mt-6 hover:text-[#ef5d39]">
                          {p.title}
                        </h2>
                      </button>
                    </Reveal>

                    {/* EXCERPT */}

                    <Reveal reducedMotion={shouldReduceMotion} delay={0.08}>
                      <p className="rw-lead mt-6 text-[#d0d0d0] light:text-[#555555]">
                        {p.excerpt}
                      </p>
                    </Reveal>

                    {/* AUTHOR AND DATE */}

                    <Reveal reducedMotion={shouldReduceMotion} delay={0.12}>
                      <div className="mt-8 flex items-center justify-between border-t border-[#333] pt-7 light:border-[#dddddd]">
                        <div className="flex items-center gap-4">
                          <motion.a
                            href="/author/admin"
                            whileHover={
                              shouldReduceMotion ? {} : { scale: 1.12, rotate: 5 }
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
                              <span className="mx-1.5">•</span>
                              {p.read}
                            </p>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => openPost(p)}
                          className="text-[1.15rem] text-[#ef5d39] hover:underline"
                        >
                          Read More →
                        </button>
                      </div>
                    </Reveal>
                  </motion.article>
                ))}
            </AnimatePresence>

            {/* PAGINATION */}

            {!loading && !error && filtered.length > POSTS_PER_PAGE && (
              <Reveal reducedMotion={shouldReduceMotion}>
                <nav
                  aria-label="Pagination"
                  className="flex flex-wrap items-center justify-center gap-1 pt-4 text-[1.3rem]"
                >
                  <motion.button
                    disabled={page === 1}
                    onClick={() => setPage((current) => Math.max(1, current - 1))}
                    whileHover={shouldReduceMotion ? {} : { x: -5 }}
                    className="mr-3 px-2 text-[#9a9a9a] hover:text-white disabled:opacity-30 light:hover:text-[#1c1c1c]"
                  >
                    ← Previous
                  </motion.button>

                  {pages.map((n) => (
                    <motion.button
                      key={n}
                      onClick={() => setPage(n)}
                      aria-current={page === n ? "page" : undefined}
                      whileHover={shouldReduceMotion ? {} : { scale: 1.12, y: -3 }}
                      whileTap={shouldReduceMotion ? {} : { scale: 0.9 }}
                      transition={{ duration: 0.2 }}
                      className={`flex h-[46px] min-w-[46px] items-center justify-center rounded-full px-2 transition-colors ${
                        page === n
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
                      setPage((current) => Math.min(totalPages, current + 1))
                    }
                    whileHover={shouldReduceMotion ? {} : { x: 5 }}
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

            <Reveal direction="left" reducedMotion={shouldReduceMotion}>
              <div>
                <h3 className="rw-subheading mb-8">Search</h3>

                <label className="relative block max-w-[300px]">
                  <span className="sr-only">Search posts</span>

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

            <Reveal direction="left" delay={0.08} reducedMotion={shouldReduceMotion}>
              <div>
                <h3 className="rw-subheading mb-8">
                  Recent Posts
                </h3>

                {recentPosts.length > 0 ? (
                  <ul className="list-disc space-y-4 pl-5 marker:text-[#777]">
                    {recentPosts.map((r, index) => (
                      <motion.li
                        key={r.id || r.slug}
                        initial={shouldReduceMotion ? false : { opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: false, amount: 0.2 }}
                        transition={{ ...transition, delay: index * 0.08 }}
                        className="text-[1.3rem] leading-[1.15]"
                      >
                        <button
                          type="button"
                          onClick={() => openPost(r)}
                          className="text-left transition-colors hover:text-[#ef5d39]"
                        >
                          {r.title}
                        </button>
                      </motion.li>
                    ))}
                  </ul>
                ) : (
                  <p className="rw-text text-[#d0d0d0] light:text-[#555555]">
                    No recent posts.
                  </p>
                )}
              </div>
            </Reveal>

            {/* RECENT COMMENTS */}

            <Reveal direction="left" delay={0.12} reducedMotion={shouldReduceMotion}>
              <div>
                <h3 className="rw-subheading mb-8">
                  Recent Comments
                </h3>

                <p className="rw-text text-[#d0d0d0] light:text-[#555555]">
                  No comments to show.
                </p>
              </div>
            </Reveal>

            {/* CATEGORIES */}

            <Reveal direction="left" delay={0.08} reducedMotion={shouldReduceMotion}>
              <div>
                <h3 className="rw-subheading mb-8">
                  Categories
                </h3>

                {categories.length > 0 ? (
                  <ul className="list-disc space-y-3.5 pl-5 marker:text-[#777]">
                    {categories.map((c, index) => (
                      <motion.li
                        key={c}
                        initial={shouldReduceMotion ? false : { opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: false, amount: 0.2 }}
                        transition={{ ...transition, delay: index * 0.045 }}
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
                  <p className="rw-text text-[#d0d0d0] light:text-[#555555]">
                    No categories available.
                  </p>
                )}
              </div>
            </Reveal>

            {/* TAGS */}

            <Reveal direction="left" delay={0.1} reducedMotion={shouldReduceMotion}>
              <div>
                <h3 className="rw-subheading mb-8">Tags</h3>

                {tags.length > 0 ? (
                  <div className="flex flex-wrap gap-x-2 gap-y-2.5">
                    {tags.map(([name, slug], index) => (
                      <motion.a
                        key={slug}
                        href={`/tag/${slug}`}
                        initial={
                          shouldReduceMotion ? false : { opacity: 0, scale: 0.85 }
                        }
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: false, amount: 0.2 }}
                        transition={{ ...transition, delay: index * 0.025 }}
                        whileHover={shouldReduceMotion ? {} : { y: -4, scale: 1.05 }}
                        className="rounded-full bg-[#2a2a2a] px-4 py-2 text-[1.1rem] transition-colors hover:bg-[#383838] light:bg-[#eeeeee] light:text-[#333333] light:hover:bg-[#e2e2e2]"
                      >
                        #{name}
                      </motion.a>
                    ))}
                  </div>
                ) : (
                  <p className="rw-text text-[#d0d0d0] light:text-[#555555]">
                    No tags available.
                  </p>
                )}
              </div>
            </Reveal>
          </aside>
        </div>
      </section>

      {/* FULL-SCREEN BLOG ARTICLE POPUP */}
      <AnimatePresence>
        {selectedPost && (
          <motion.div
            className="fixed inset-0 z-[100] overflow-y-auto bg-[#111111]/95"
            role="dialog"
            aria-modal="true"
            aria-label={selectedPost.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) closePost();
            }}
          >
            <div className="min-h-screen bg-[#1e1e1e] text-[#fdfaf9] light:bg-[#fafafa] light:text-[#1c1c1c]">
              {/* Popup header */}
              <div className="sticky top-0 z-20 flex items-center justify-between border-b border-white/10 bg-[#1e1e1e]/95 px-5 py-4 backdrop-blur-md light:border-black/10 light:bg-white/95 sm:px-8 lg:px-[7.5%]">
                <p className="text-sm font-semibold tracking-wide text-[#ef5d39]">
                  CIRCULOGY · ARTICLE
                </p>

                <button
                  type="button"
                  onClick={closePost}
                  aria-label="Close article"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-2xl text-white hover:border-[#ef5d39] hover:text-[#ef5d39] light:border-black/20 light:text-[#1c1c1c]"
                >
                  ×
                </button>
              </div>

              <article className="mx-auto w-full max-w-[1100px] px-5 pb-20 pt-8 sm:px-8 sm:pt-12">
                {/* Featured image at the top */}
                {selectedPost.image && (
                  <img
                    src={selectedPost.image}
                    alt={selectedPost.title}
                    className="mb-8 aspect-video w-full rounded-2xl object-cover sm:mb-10 sm:rounded-[28px]"
                  />
                )}

                {/* Article heading and details */}
                <div className="mx-auto max-w-[850px]">
                  {selectedPost.categories?.length > 0 && (
                    <div className="mb-5 flex flex-wrap gap-2">
                      {selectedPost.categories.map((category) => (
                        <span
                          key={category}
                          className="rounded-full bg-[#ef5d39]/15 px-4 py-2 text-xs font-semibold text-[#ef5d39]"
                        >
                          {category}
                        </span>
                      ))}
                    </div>
                  )}

                  <h1 className="rw-heading">
                    {selectedPost.title}
                  </h1>

                  <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-white/15 pb-7 text-sm text-[#a9a9a9] light:border-black/15 light:text-[#777777]">
                    <span>{selectedPost.author_name || "admin"}</span>
                    {selectedPost.date && <span>· {selectedPost.date}</span>}
                    {selectedPost.read && <span>· {selectedPost.read}</span>}
                  </div>

                  {/* Full article body (loaded from /api/blogs/:slug) */}
                  {postLoading && !selectedPost.content ? (
                    <p className="rw-lead mt-9 text-[#a9a9a9] sm:mt-12">
                      Loading full article...
                    </p>
                  ) : postError ? (
                    <div className="mt-9 sm:mt-12">
                      <p className="text-red-400">{postError}</p>
                      <button
                        type="button"
                        onClick={() => openPost(selectedPost)}
                        className="mt-3 text-[#ef5d39] underline"
                      >
                        Try Again
                      </button>
                    </div>
                  ) : (
                    <div
                      className="blog-article-content mt-9 text-[16px] leading-[1.85] text-[#dedede] light:text-[#333333] sm:mt-12 sm:text-[18px]"
                      dangerouslySetInnerHTML={{ __html: articleHtml }}
                    />
                  )}

                  <div className="mt-14 border-t border-white/15 pt-8 light:border-black/15">
                    <button
                      type="button"
                      onClick={closePost}
                      className="rounded-full bg-[#ef5d39] px-7 py-3 text-sm font-bold text-white hover:bg-[#df4e2d]"
                    >
                      Back to all articles
                    </button>
                  </div>
                </div>
              </article>
            </div>

            <style>{`
              .blog-article-content > * + * {
                margin-top: 1.35em;
              }
              .blog-article-content h1,
              .blog-article-content h2,
              .blog-article-content h3,
              .blog-article-content h4 {
                color: inherit;
                font-weight: 700;
                line-height: 1.25;
                margin-top: 1.8em;
                margin-bottom: 0.65em;
              }
              .blog-article-content h2 { font-size: clamp(1.5rem, 3vw, 2.2rem); }
              .blog-article-content h3 { font-size: clamp(1.25rem, 2.5vw, 1.7rem); }
              .blog-article-content p { margin: 1.2em 0; }
              .blog-article-content img {
                display: block;
                width: 100%;
                height: auto;
                max-height: 720px;
                object-fit: contain;
                margin: 2em auto;
                border-radius: 16px;
              }
              .blog-article-content figure { margin: 2em 0; }
              .blog-article-content figcaption {
                margin-top: 0.6em;
                color: #999;
                font-size: 0.85em;
                text-align: center;
              }
              .blog-article-content ul,
              .blog-article-content ol {
                margin: 1.2em 0;
                padding-left: 1.5em;
              }
              .blog-article-content ul { list-style: disc; }
              .blog-article-content ol { list-style: decimal; }
              .blog-article-content a {
                color: #ef5d39;
                text-decoration: underline;
              }
              .blog-article-content blockquote {
                margin: 1.8em 0;
                border-left: 4px solid #ef5d39;
                padding: 0.5em 0 0.5em 1.2em;
                color: inherit;
                opacity: 0.9;
              }
              .blog-article-content pre {
                overflow-x: auto;
                border-radius: 12px;
                background: #111;
                padding: 1em;
                font-size: 0.9em;
              }
              .blog-article-content iframe,
              .blog-article-content video {
                width: 100%;
                max-width: 100%;
                border-radius: 14px;
              }
              .blog-article-content table {
                display: block;
                width: 100%;
                overflow-x: auto;
                border-collapse: collapse;
              }
              .blog-article-content th,
              .blog-article-content td {
                border: 1px solid rgba(150,150,150,.35);
                padding: 0.65em 0.8em;
                text-align: left;
              }
            `}</style>
          </motion.div>
        )}
      </AnimatePresence>

      {/* WHATSAPP FLOATING BUTTON */}

      <motion.a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Get free consultation on WhatsApp"
        initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.5, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ ...transition, delay: 1 }}
        whileHover={shouldReduceMotion ? {} : { scale: 1.06, y: -5 }}
        whileTap={shouldReduceMotion ? {} : { scale: 0.94 }}
        className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-3 rounded-full bg-[#25d366] p-3.5 font-[Arial,Helvetica,sans-serif] text-lg text-white shadow-xl shadow-black/20 no-underline focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-[3px] focus-visible:outline-white md:py-3 md:pl-5 md:pr-7"
      >
        <motion.svg
          viewBox="0 0 24 24"
          width="30"
          height="30"
          aria-hidden="true"
          animate={shouldReduceMotion ? {} : { rotate: [0, -8, 8, -5, 0] }}
          transition={{ duration: 2.5, repeat: Infinity, repeatDelay: 4 }}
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

        <span className="hidden md:inline">Get Free Consultation for the Project !</span>
      </motion.a>
    </div>
  );
}

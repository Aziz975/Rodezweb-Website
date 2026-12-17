import { useEffect, useState, useMemo } from "react";
import { Link, useParams } from "react-router-dom";
import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import DOMPurify from "dompurify";

const AVATAR =
  "https://secure.gravatar.com/avatar/75c38e32cdecce71f0633de6f67b4272b4a1d844a7781d382931765efffd06c5?s=112&d=mm&r=g";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";
const API_ORIGIN = API_URL.replace(/\/api\/?$/, "");

const createSlug = (value = "") => value.toLowerCase().trim().replace(/\s+/g, "-");
const categoryHref = (c) => `/category/${createSlug(c)}`;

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

const formatDate = (date) => {
  if (!date) return "";
  const d = new Date(String(date).replace(" ", "T"));
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });
};

const getImageUrl = (image) => {
  if (!image) return "";
  if (/^https?:\/\//i.test(image) || image.startsWith("data:")) return image;
  return `${API_ORIGIN}/${image.replace(/^\/+/, "")}`;
};

const escapeHtml = (s) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

// Turn stored content into safe HTML:
// - plain text (no tags) -> paragraphs
// - HTML -> sanitized, relative image paths fixed to point to the API server
const buildContentHtml = (raw = "") => {
  const hasTags = /<\/?[a-z][\s\S]*>/i.test(raw);
  const html = hasTags
    ? raw
    : raw
        .split(/\n{2,}/)
        .map((p) => `<p>${escapeHtml(p).replace(/\n/g, "<br/>")}</p>`)
        .join("");

  const clean = DOMPurify.sanitize(html, {
    ADD_ATTR: ["target", "loading"],
  });

  const doc = new DOMParser().parseFromString(clean, "text/html");

  doc.querySelectorAll("img").forEach((img) => {
    const src = img.getAttribute("src");
    if (src) img.setAttribute("src", getImageUrl(src));
    img.setAttribute("loading", "lazy");
    img.removeAttribute("width");
    img.removeAttribute("height");
  });

  doc.querySelectorAll("a[href]").forEach((a) => {
    if (/^https?:\/\//i.test(a.getAttribute("href"))) {
      a.setAttribute("target", "_blank");
      a.setAttribute("rel", "noopener noreferrer");
    }
  });

  return doc.body.innerHTML;
};

// Styles applied to the article body (headings, paragraphs, images, lists, code...)
const ARTICLE_STYLES = [
  "text-[1.25rem] font-light leading-[1.8] text-[#d0d0d0] light:text-[#444444]",
  "[&_p]:mb-6",
  "[&_h2]:mb-5 [&_h2]:mt-12 [&_h2]:text-[clamp(1.7rem,2.4vw,2.3rem)] [&_h2]:font-bold [&_h2]:leading-tight [&_h2]:text-[#fdfaf9] light:[&_h2]:text-[#1c1c1c]",
  "[&_h3]:mb-4 [&_h3]:mt-10 [&_h3]:text-[clamp(1.4rem,1.9vw,1.8rem)] [&_h3]:font-bold [&_h3]:text-[#fdfaf9] light:[&_h3]:text-[#1c1c1c]",
  "[&_h4]:mb-3 [&_h4]:mt-8 [&_h4]:text-[1.25rem] [&_h4]:font-semibold",
  "[&_a]:text-[#ef5d39] [&_a]:underline [&_a]:underline-offset-4 hover:[&_a]:opacity-80",
  "[&_strong]:font-semibold [&_strong]:text-[#fdfaf9] light:[&_strong]:text-[#1c1c1c]",
  "[&_ul]:mb-6 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6 [&_ol]:mb-6 [&_ol]:list-decimal [&_ol]:space-y-2 [&_ol]:pl-6",
  "[&_li::marker]:text-[#ef5d39]",
  "[&_blockquote]:my-8 [&_blockquote]:border-l-4 [&_blockquote]:border-[#ef5d39] [&_blockquote]:pl-6 [&_blockquote]:italic",
  "[&_img]:my-10 [&_img]:h-auto [&_img]:w-full [&_img]:rounded-[28px] [&_img]:object-cover",
  "[&_figure]:my-10 [&_figcaption]:mt-3 [&_figcaption]:text-center [&_figcaption]:text-base [&_figcaption]:text-[#9a9a9a]",
  "[&_pre]:my-8 [&_pre]:overflow-x-auto [&_pre]:rounded-2xl [&_pre]:bg-[#111] [&_pre]:p-5 [&_pre]:text-base [&_pre]:text-[#eee]",
  "[&_code]:rounded [&_code]:bg-[#2a2a2a] [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:text-[0.95em] light:[&_code]:bg-[#eeeeee]",
  "[&_pre_code]:bg-transparent [&_pre_code]:p-0",
  "[&_table]:my-8 [&_table]:block [&_table]:w-full [&_table]:overflow-x-auto",
  "[&_table]:border-collapse [&_th]:border [&_td]:border [&_th]:border-[#3a3a3a] [&_td]:border-[#3a3a3a] light:[&_th]:border-[#dddddd] light:[&_td]:border-[#dddddd] [&_th]:px-4 [&_td]:px-4 [&_th]:py-3 [&_td]:py-3 [&_th]:text-left",
  "[&_iframe]:my-8 [&_iframe]:aspect-video [&_iframe]:w-full [&_iframe]:rounded-2xl",
  "[&_hr]:my-12 [&_hr]:border-[#333] light:[&_hr]:border-[#dddddd]",
].join(" ");

export default function BlogPost() {
  const { slug } = useParams();
  const shouldReduceMotion = useReducedMotion();

  const [post, setPost] = useState(null);
  const [related, setRelated] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Reading progress bar
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  useEffect(() => {
    window.scrollTo({ top: 0 });
    const controller = new AbortController();

    const load = async () => {
      try {
        setLoading(true);
        setError("");
        setPost(null);

        const res = await fetch(`${API_URL}/blogs/${encodeURIComponent(slug)}`, {
          headers: { Accept: "application/json" },
          signal: controller.signal,
        });

        if (res.status === 404) {
          setError("not-found");
          return;
        }
        if (!res.ok) throw new Error(`Failed to fetch blog (${res.status})`);

        const result = await res.json();
        const data = result.post || result.blog || result;

        setPost({
          ...data,
          categories: parseJsonArray(data.categories),
          tags: parseJsonArray(data.tags),
          gallery: parseJsonArray(data.images || data.gallery),
          date: formatDate(data.publication_date),
          read: data.read_time || "5 min read",
          image: getImageUrl(data.image || data.image_url || data.featured_image),
          author_name: data.author_name || "admin",
          content: data.content || data.body || data.description || "",
        });

        // Related / recent posts for the bottom section (non-blocking)
        fetch(`${API_URL}/blogs`, { signal: controller.signal })
          .then((r) => (r.ok ? r.json() : []))
          .then((list) => {
            const arr = Array.isArray(list) ? list : list.posts || [];
            setRelated(
              arr
                .filter((p) => p.slug !== slug)
                .slice(0, 3)
                .map((p) => ({
                  ...p,
                  image: getImageUrl(p.image || p.image_url || p.featured_image),
                  date: formatDate(p.publication_date),
                }))
            );
          })
          .catch(() => {});
      } catch (err) {
        if (err.name !== "AbortError") {
          console.error("Blog post error:", err);
          setError("Unable to load this post. Please try again later.");
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    };

    load();
    return () => controller.abort();
  }, [slug]);

  // Page title + search snippet for this article
  useEffect(() => {
    if (!post?.title) return;
    document.title = `${post.title} | Rodez Web Technologies Blog`;
    const description = String(post.excerpt || "")
      .replace(/<[^>]*>/g, "")
      .trim()
      .slice(0, 160);
    if (description) {
      document.head
        .querySelectorAll('meta[name="description"], meta[property="og:description"], meta[name="twitter:description"]')
        .forEach((el) => el.setAttribute("content", description));
    }
    document.head
      .querySelectorAll('meta[property="og:title"], meta[name="twitter:title"]')
      .forEach((el) => el.setAttribute("content", post.title));
    document.head.querySelector('meta[property="og:type"]')?.setAttribute("content", "article");
  }, [post]);

  const contentHtml = useMemo(
    () => (post ? buildContentHtml(post.content) : ""),
    [post]
  );

  const fade = shouldReduceMotion
    ? {}
    : {
        initial: { opacity: 0, y: 30 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
      };

  return (
    <div className="min-h-screen bg-[#1e1e1e] font-['Plus_Jakarta_Sans',system-ui,sans-serif] text-[#fdfaf9] light:bg-[#fafafa] light:text-[#1c1c1c]">
      {/* Reading progress */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: progress }}
        className="fixed left-0 right-0 top-0 z-50 h-1 origin-left bg-[#ef5d39]"
      />

      {/* LOADING */}
      {loading && (
        <div className="px-6 py-40 text-center text-[1.3rem] text-[#d0d0d0] light:text-[#555555]">
          Loading blog post...
        </div>
      )}

      {/* NOT FOUND / ERROR */}
      {!loading && error && (
        <div className="px-6 py-40 text-center">
          <h1 className="rw-heading">
            {error === "not-found" ? "Post not found" : "Something went wrong"}
          </h1>
          <p className="rw-lead mt-4 text-[#d0d0d0] light:text-[#555555]">
            {error === "not-found"
              ? "This post may have been moved or deleted."
              : error}
          </p>
          <Link
            to="/blog"
            className="mt-8 inline-block rounded-full bg-[#ef5d39] px-8 py-3 text-lg font-semibold text-white hover:opacity-90"
          >
            Back to all posts
          </Link>
        </div>
      )}

      {/* POST */}
      {!loading && !error && post && (
        <>
          {/* HEADER */}
          <header className="relative overflow-hidden bg-[#262626] px-6 pb-16 pt-28 lg:px-[7.5%] light:bg-[#f0f0f0]">
            <div className="mx-auto max-w-[1000px]">
              <motion.div {...fade}>
                <Link
                  to="/blog"
                  className="mb-8 inline-block text-[1.1rem] text-[#ef5d39] hover:underline"
                >
                  ← Back to blog
                </Link>

                {post.categories.length > 0 && (
                  <div className="mb-6 flex flex-wrap gap-3">
                    {post.categories.map((c) => (
                      <a
                        key={c}
                        href={categoryHref(c)}
                        className="rounded-full bg-[#2a2a2a] px-4 py-2 text-[1.05rem] hover:bg-[#383838] light:bg-[#e4e4e4] light:text-[#333333] light:hover:bg-[#d8d8d8]"
                      >
                        {c}
                      </a>
                    ))}
                  </div>
                )}

                <h1 className="rw-heading">
                  {post.title}
                </h1>

                <div className="mt-8 flex items-center gap-4">
                  <img
                    src={AVATAR}
                    alt={post.author_name}
                    className="h-14 w-14 rounded-full object-cover"
                  />
                  <div>
                    <p className="text-[1.15rem] font-semibold leading-tight">
                      {post.author_name}
                    </p>
                    <p className="text-[1.05rem] text-[#9a9a9a] light:text-[#777777]">
                      {post.date}
                      {post.date && <span className="mx-1.5">•</span>}
                      {post.read}
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </header>

          {/* FEATURED IMAGE */}
          {post.image && (
            <motion.div
              {...fade}
              className="mx-auto -mt-2 max-w-[1200px] px-6 pt-10 lg:px-0"
            >
              <img
                src={post.image}
                alt={post.title}
                className="aspect-video w-full rounded-[32px] object-cover lg:rounded-[45px]"
              />
            </motion.div>
          )}

          {/* ARTICLE BODY */}
          <main className="px-6 py-16 lg:px-[7.5%]">
            <article className="mx-auto max-w-[820px]">
              {post.excerpt && (
                <p className="mb-10 text-[1.5rem] font-normal leading-[1.6] text-[#fdfaf9] light:text-[#1c1c1c]">
                  {post.excerpt}
                </p>
              )}

              <div
                className={ARTICLE_STYLES}
                dangerouslySetInnerHTML={{ __html: contentHtml }}
              />

              {/* Extra gallery images (optional "images" column) */}
              {post.gallery.length > 0 && (
                <div className="mt-12 grid gap-6 sm:grid-cols-2">
                  {post.gallery.map((img, i) => {
                    const src = getImageUrl(typeof img === "string" ? img : img.url);
                    return (
                      <img
                        key={`${src}-${i}`}
                        src={src}
                        alt={`${post.title} ${i + 1}`}
                        loading="lazy"
                        className="aspect-[4/3] w-full rounded-[24px] object-cover"
                      />
                    );
                  })}
                </div>
              )}

              {/* TAGS */}
              {post.tags.length > 0 && (
                <div className="mt-14 flex flex-wrap items-center gap-2.5 border-t border-[#333] pt-8 light:border-[#dddddd]">
                  <span className="mr-2 text-[1.1rem] font-semibold">Tags:</span>
                  {post.tags.map((tag) => {
                    const name = typeof tag === "string" ? tag : tag.name || "";
                    const tagSlug =
                      typeof tag === "string" ? createSlug(tag) : tag.slug || createSlug(name);
                    return (
                      <a
                        key={tagSlug}
                        href={`/tag/${tagSlug}`}
                        className="rounded-full bg-[#2a2a2a] px-4 py-2 text-[1.05rem] hover:bg-[#383838] light:bg-[#eeeeee] light:text-[#333333] light:hover:bg-[#e2e2e2]"
                      >
                        #{name}
                      </a>
                    );
                  })}
                </div>
              )}
            </article>
          </main>

          {/* MORE POSTS */}
          {related.length > 0 && (
            <section className="border-t border-[#333] px-6 py-16 lg:px-[7.5%] light:border-[#dddddd]">
              <div className="mx-auto max-w-[1620px]">
                <h2 className="rw-heading mb-10">
                  More from the blog
                </h2>

                <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
                  {related.map((r) => (
                    <Link key={r.slug} to={`/blog/${r.slug}`} className="group block">
                      <div className="overflow-hidden rounded-[28px]">
                        <img
                          src={r.image}
                          alt={r.title}
                          loading="lazy"
                          className="aspect-video w-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                      </div>
                      <h3 className="rw-card-title mt-5 transition-colors group-hover:text-[#ef5d39]">
                        {r.title}
                      </h3>
                      <p className="rw-text mt-2 text-[#9a9a9a] light:text-[#777777]">
                        {r.date}
                      </p>
                    </Link>
                  ))}
                </div>
              </div>
            </section>
          )}
        </>
      )}
    </div>
  );
}

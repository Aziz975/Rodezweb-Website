import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useNavigate } from "react-router-dom";
import { blogApi, careersApi } from "../../lib/api";

/*
  Site search, opened from the navbar search icon (or Ctrl/⌘ + K, or "/").
  Searches:
  - the site's pages and services (instant, from PAGES below)
  - published blog posts (API: GET /blogs?search=...)
  - open job vacancies (API: GET /careers, filtered here)
  Keyboard: ↑ ↓ to move, Enter to open, Esc to close.
*/

// Add a page here to make it searchable. "keywords" are extra words people might type.
const PAGES = [
  { title: "Home", href: "/", text: "Rodez Web Technologies home page", keywords: "start main" },
  { title: "About Us", href: "/about", text: "Who we are, our story and our team", keywords: "company team story mission" },
  { title: "All Services", href: "/services", text: "Everything we offer for your business", keywords: "services offer solutions" },
  { title: "Web Development", href: "/services/web-development", text: "Fast, modern, responsive websites", keywords: "website site react design build" },
  { title: "App Development", href: "/services/app-development", text: "Android and iOS mobile apps", keywords: "mobile app android ios application" },
  { title: "Digital Marketing", href: "/services/digital-marketing", text: "SEO, social media and ads that bring customers", keywords: "seo marketing social media ads google facebook instagram" },
  { title: "WordPress Website Development", href: "/services/wordpress-development", text: "Custom WordPress sites, themes and maintenance", keywords: "wordpress wp cms theme plugin" },
  { title: "Shopify Website Development", href: "/services/shopify-development", text: "Shopify stores that sell", keywords: "shopify ecommerce e-commerce store shop online" },
  { title: "Blog", href: "/blog", text: "Articles, tips and insights", keywords: "articles news posts insights" },
  { title: "Careers", href: "/careers", text: "Open positions at Rodez Web", keywords: "jobs hiring work vacancy career" },
  { title: "Contact", href: "/contact", text: "Get in touch or request a quote", keywords: "contact quote email phone call address office" },
];

const NO_POSTS = [];
const SUGGESTIONS = ["Web Development", "SEO", "Shopify", "Careers", "Contact"];

const norm = (v) => String(v || "").toLowerCase();

// Every word typed must appear somewhere in the item's fields
const matches = (query, ...fields) => {
  const hay = fields.map(norm).join(" ");
  return norm(query).split(/\s+/).filter(Boolean).every((w) => hay.includes(w));
};

const Icon = ({ d, className = "h-5 w-5" }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {d}
  </svg>
);

const ICONS = {
  search: <><circle cx="11" cy="11" r="7.5" /><path d="M21 21l-4.5-4.5" /></>,
  page: <><path d="M14 3H6a2 2 0 00-2 2v14a2 2 0 002 2h12a2 2 0 002-2V9z" /><path d="M14 3v6h6" /></>,
  blog: <><path d="M4 5h16M4 10h16M4 15h10M4 20h7" /></>,
  job: <><rect x="3" y="7" width="18" height="13" rx="2" /><path d="M8 7V5a2 2 0 012-2h4a2 2 0 012 2v2" /></>,
  arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
};

export default function SearchModal({ open, onClose }) {
  const navigate = useNavigate();
  const inputRef = useRef(null);
  const listRef = useRef(null);

  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  // Blog results are stored with the query they belong to, so stale
  // results are never shown and "loading" can be worked out from it.
  const [blogResult, setBlogResult] = useState({ q: "", posts: [] });
  const [jobs, setJobs] = useState(null); // null = not loaded yet

  // Focus input, lock page scroll while open
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const t = setTimeout(() => inputRef.current?.focus(), 30);
    return () => {
      document.body.style.overflow = prev;
      clearTimeout(t);
    };
  }, [open]);

  // Load open jobs once, the first time search is opened
  useEffect(() => {
    if (!open || jobs !== null) return;
    careersApi
      .listOpen()
      .then((data) => setJobs(data.jobs || []))
      .catch(() => setJobs([]));
  }, [open, jobs]);

  // Blog search (debounced)
  const q = query.trim();
  const wantsBlog = open && q.length >= 2;
  const posts = wantsBlog && blogResult.q === q ? blogResult.posts : NO_POSTS;
  const postsLoading = wantsBlog && blogResult.q !== q;

  useEffect(() => {
    if (!wantsBlog) return;
    let cancelled = false;
    const t = setTimeout(() => {
      blogApi
        .listPublished({ search: q, limit: 5 })
        .then((data) => !cancelled && setBlogResult({ q, posts: data.posts || data.data || [] }))
        .catch(() => !cancelled && setBlogResult({ q, posts: [] }));
    }, 250);
    return () => {
      cancelled = true;
      clearTimeout(t);
    };
  }, [q, wantsBlog]);

  const groups = useMemo(() => {
    if (!q) return [{ label: "Popular pages", items: PAGES.slice(2, 8).map((p) => ({ ...p, type: "page" })) }];

    const pageHits = PAGES.filter((p) => matches(q, p.title, p.text, p.keywords)).map((p) => ({ ...p, type: "page" }));
    const jobHits = (jobs || [])
      .filter((j) => matches(q, j.title, j.department, j.location, j.summary))
      .slice(0, 5)
      .map((j) => ({
        type: "job",
        title: j.title,
        text: [j.department, j.location, j.employment_type].filter(Boolean).join(" · "),
        href: `/careers/${j.slug}`,
      }));
    const postHits = posts.map((p) => ({
      type: "blog",
      title: p.title,
      text: p.excerpt || p.description || "",
      href: `/blog/${p.slug}`,
    }));

    return [
      { label: "Pages & Services", items: pageHits },
      { label: "Blog Posts", items: postHits },
      { label: "Open Jobs", items: jobHits },
    ].filter((g) => g.items.length);
  }, [q, posts, jobs]);

  const flat = useMemo(() => groups.flatMap((g) => g.items), [groups]);

  // Highlighted row (kept inside the list when results change)
  const current = flat.length ? Math.min(active, flat.length - 1) : -1;

  // Keep highlighted row in view
  useEffect(() => {
    listRef.current?.querySelector(`[data-index="${current}"]`)?.scrollIntoView({ block: "nearest" });
  }, [current]);

  const go = (item) => {
    if (!item) return;
    onClose();
    setQuery("");
    navigate(item.href);
  };

  const onKeyDown = (e) => {
    if (e.key === "Escape") {
      e.preventDefault();
      onClose();
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive(flat.length ? (current + 1) % flat.length : 0);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive(flat.length ? (current - 1 + flat.length) % flat.length : 0);
    } else if (e.key === "Enter") {
      e.preventDefault();
      go(flat[current]);
    }
  };

  if (!open) return null;

  let index = -1;

  return createPortal(
    // theme-fixed: stays dark like the navbar in both themes
    <div
      className="theme-fixed fixed inset-0 z-[200] flex items-start justify-center bg-black/60 px-3 pt-[10vh] backdrop-blur-sm font-['Manrope',sans-serif]"
      onMouseDown={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Search the website"
        onMouseDown={(e) => e.stopPropagation()}
        onKeyDown={onKeyDown}
        className="w-full max-w-[640px] overflow-hidden rounded-2xl bg-[#141414] text-white shadow-[0_30px_80px_rgba(0,0,0,0.6)] ring-1 ring-white/10"
      >
        {/* Input */}
        <div className="flex items-center gap-3 border-b border-white/10 px-5">
          <Icon d={ICONS.search} className="h-5 w-5 shrink-0 text-[#f05a2d]" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActive(0);
            }}
            placeholder="Search pages, services, blog, jobs…"
            aria-label="Search"
            aria-controls="site-search-results"
            aria-activedescendant={current >= 0 ? `search-opt-${current}` : undefined}
            className="h-[60px] w-full bg-transparent text-[16px] text-white outline-none placeholder:text-white/40"
          />
          <button
            type="button"
            onClick={onClose}
            className="shrink-0 rounded-md border border-white/15 px-2 py-1 text-[11px] font-semibold text-white/60 transition hover:text-white"
          >
            ESC
          </button>
        </div>

        {/* Results */}
        <div ref={listRef} id="site-search-results" role="listbox" className="max-h-[60vh] overflow-y-auto p-2">
          {groups.map((group) => (
            <div key={group.label} className="py-1">
              <p className="px-3 pb-1 pt-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-white/40">
                {group.label}
              </p>
              {group.items.map((item) => {
                index += 1;
                const i = index;
                const selected = i === current;
                return (
                  <button
                    key={`${item.type}-${item.href}`}
                    id={`search-opt-${i}`}
                    data-index={i}
                    role="option"
                    aria-selected={selected}
                    type="button"
                    onMouseEnter={() => setActive(i)}
                    onClick={() => go(item)}
                    className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition ${
                      selected ? "bg-[#f05a2d]/15" : ""
                    }`}
                  >
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
                        selected ? "bg-[#f05a2d] text-white" : "bg-white/5 text-white/60"
                      }`}
                    >
                      <Icon d={ICONS[item.type]} className="h-[18px] w-[18px]" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className={`block truncate text-[14.5px] font-semibold ${selected ? "text-[#ff8a65]" : "text-white"}`}>
                        {item.title}
                      </span>
                      {item.text && <span className="block truncate text-[12.5px] text-white/50">{item.text}</span>}
                    </span>
                    {selected && <Icon d={ICONS.arrow} className="h-4 w-4 shrink-0 text-[#ff8a65]" />}
                  </button>
                );
              })}
            </div>
          ))}

          {q && postsLoading && (
            <p className="px-3 py-2 text-[13px] text-white/40">Searching blog posts…</p>
          )}

          {q && !postsLoading && flat.length === 0 && (
            <div className="px-4 py-10 text-center">
              <p className="text-[15px] font-semibold text-white">No results for “{q}”</p>
              <p className="mt-1 text-[13px] text-white/50">Try one of these:</p>
              <div className="mt-4 flex flex-wrap justify-center gap-2">
                {SUGGESTIONS.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setQuery(s)}
                    className="rounded-full border border-white/15 px-3.5 py-1.5 text-[13px] text-white/75 transition hover:border-[#f05a2d] hover:text-white"
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer hints */}
        <div className="hidden items-center gap-4 border-t border-white/10 px-5 py-2.5 text-[11.5px] text-white/40 sm:flex">
          <span><kbd className="rounded bg-white/10 px-1.5 py-0.5 text-white/70">↑</kbd> <kbd className="rounded bg-white/10 px-1.5 py-0.5 text-white/70">↓</kbd> to move</span>
          <span><kbd className="rounded bg-white/10 px-1.5 py-0.5 text-white/70">Enter</kbd> to open</span>
          <span><kbd className="rounded bg-white/10 px-1.5 py-0.5 text-white/70">Esc</kbd> to close</span>
        </div>
      </div>
    </div>,
    document.body
  );
}

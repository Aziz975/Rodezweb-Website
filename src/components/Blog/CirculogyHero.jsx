import React, { useEffect, useRef, useState } from "react";
import { ArrowRight, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";


/*
  Blog hero: "Read What Shapes Public Opinion"
  Uses the same fadeUp keyframes as your other hero sections.
  Fill the `image` fields with your own paths (e.g. "/images/blog-1.jpg").
*/

const trending = [
  {
    number: "01",
    slug: "how-narratives-win-elections",
    title: "How Narratives Win Elections Before the First Vote",
    category: "Political Intelligence",
    readTime: "6 min read",
    image: "",
  },
  {
    number: "02",
    slug: "moment-marketing-riding-culture",
    title: "Moment Marketing: Riding Culture Without Crashing",
    category: "Meme & Moment",
    readTime: "5 min read",
    image: "",
  },
  {
    number: "03",
    slug: "brand-film-point-of-view",
    title: "Why Every Brand Film Needs a Point of View",
    category: "Video Production",
    readTime: "4 min read",
    image: "",
  },
];

const stats = [
  { value: "120+", label: "Articles" },
  { value: "6", label: "Topics" },
  { value: "Weekly", label: "New insights" },
];

// gradient shown behind each thumbnail until an image is set
const THUMB_BG = {
  backgroundColor: "#1a1f20",
  backgroundImage:
    "radial-gradient(circle at 20% 20%, #ff6969 0, transparent 55%), radial-gradient(circle at 90% 90%, #ffd21c 0, transparent 50%)",
};

export default function BlogHero() {
 
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { threshold: 0.15 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const reveal = visible
    ? "animate-[fadeUp_0.8s_cubic-bezier(0.22,1,0.36,1)_forwards]"
    : "translate-y-12 opacity-0";

  return (
    <section
      ref={sectionRef}
      className="relative w-full overflow-hidden bg-[#0b0f10] text-white"
    >
      <div className="mx-auto grid min-h-[720px] w-full max-w-[1440px] grid-cols-1 items-center gap-12 px-5 pb-28 pt-14 sm:px-8 sm:pt-16 md:px-10 lg:grid-cols-[640fr_610fr] lg:gap-[70px] lg:px-[60px] lg:pb-16 lg:pt-16">

        {/* ================= LEFT ================= */}
        <div>
          <div
            className={`text-[34px] font-normal leading-none tracking-[-0.02em] sm:text-[38px] lg:text-[42px] ${reveal}`}
            style={{ fontFamily: "'Caveat', cursive" , animationDelay: "0s" }}
          >
            Latest from the desk
          </div>

          <h1
            className={`mt-4 max-w-[640px] text-[44px] font-bold leading-[0.96] tracking-[-0.045em] min-[400px]:text-[50px] sm:text-[64px] md:text-[72px] lg:text-[length:min(5.4vw,78px)] ${reveal}`}
            style={{ animationDelay: "0.12s" }}
          >
            Read What <span className="text-[#ffd21c]">Shapes</span> Public{" "}
            <span className="text-[#ff6969]">Opinion</span>
          </h1>

          <p
            className={`mt-6 max-w-[540px] text-[17px] leading-[1.5] tracking-[-0.01em] text-[#f1f3f3] sm:text-[18px] lg:text-[19px] ${reveal}`}
            style={{ animationDelay: "0.25s" }}
          >
            Articles, case insights and playbooks from Konsole Group, written for
            brands, leaders and institutions.
          </p>

          <div
            className={`mt-8 flex flex-wrap items-center gap-x-[30px] gap-y-5 sm:mt-9 ${reveal}`}
            style={{ animationDelay: "0.38s" }}
          >
            <Link
              to="/blog/latest"
              className="group inline-flex h-[56px] items-center gap-[26px] rounded-full bg-white px-7 text-[16px] font-semibold text-[#111516] transition-all duration-300 hover:gap-8 hover:bg-[#f5f5f5] sm:h-[58px] sm:px-[34px] sm:text-[17px]"
            >
              <span>Read Latest Article</span>
              <ArrowRight
                className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1"
                strokeWidth={2.2}
              />
            </Link>

            <Link
              to="/blog/topics"
              className="border-b border-white pb-1 text-[16px] font-medium transition-opacity duration-300 hover:opacity-70"
            >
              Browse all topics
            </Link>
          </div>

          <div
            className={`mt-10 flex flex-wrap gap-x-9 gap-y-5 sm:gap-x-11 lg:mt-12 ${reveal}`}
            style={{ animationDelay: "0.5s" }}
          >
            {stats.map((s) => (
              <div key={s.label}>
                <div className="text-[30px] font-bold leading-none tracking-[-0.03em] sm:text-[34px]">
                  {s.value}
                </div>
                <div className="mt-1.5 text-[14px] text-[#b8babb]">{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* ================= RIGHT: TRENDING ================= */}
        <div className="grid gap-4">
          <div
            className={`text-[14px] uppercase tracking-[0.08em] text-[#b8babb] sm:text-[15px] ${reveal}`}
            style={{ animationDelay: "0.3s" }}
          >
            Trending now
          </div>

          {trending.map((item, index) => (
            <Link
              key={item.slug}
              to={`/blog/${item.slug}`}
              style={{ animationDelay: `${0.4 + index * 0.12}s` }}
              className={`group flex items-center gap-4 rounded-[12px] border border-white/10 bg-[#12181a] p-4 transition-all duration-300 hover:border-white/25 sm:gap-5 sm:px-[22px] sm:py-[18px] ${
                visible
                  ? "animate-[fadeUp_0.85s_cubic-bezier(0.22,1,0.36,1)_forwards]"
                  : "translate-y-16 opacity-0"
              }`}
            >
              <div className="w-9 shrink-0 text-[26px] font-bold leading-none tracking-[-0.04em] text-[#ffd21c] sm:w-[52px] sm:text-[34px]">
                {item.number}
              </div>

              <div className="min-w-0 flex-1">
                <span className="inline-block rounded-full bg-[#ff6969]/15 px-3 py-1.5 text-[12px] font-semibold uppercase tracking-[0.06em] text-[#ff6969] sm:text-[13px]">
                  {item.category}
                </span>
                <h3 className="mt-2 text-[17px] font-bold leading-[1.15] tracking-[-0.025em] sm:text-[20px]">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-[14px] text-[#b8babb]">{item.readTime}</p>
              </div>

              <div
                className="relative h-[72px] w-[72px] shrink-0 overflow-hidden rounded-[10px] sm:h-[96px] sm:w-[96px]"
                style={THUMB_BG}
              >
                <img
                  src={item.image}
                  alt=""
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.06]"
                />
              </div>
            </Link>
          ))}
        </div>
      </div>

     
    </section>
  );
}

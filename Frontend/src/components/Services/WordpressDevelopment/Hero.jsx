



const grad = "bg-gradient-to-r from-[#ff6b3d] to-[#f15a38]";

const Btn = ({ children, ghost, href = "/contact" }) => (
  <a
    href={href}
    className={`group relative inline-flex items-center overflow-hidden rounded-full border px-7 py-3.5 text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5 ${
      ghost
        ? "border-[color:var(--wp-line)] bg-[color:var(--wp-chip)] text-[color:var(--wp-text)] hover:border-[#ff6b3d] hover:text-white"
        : `border-transparent ${grad} text-white hover:border-[color:var(--wp-text)]`
    }`}
  >
    <span
      className={`absolute inset-0 translate-y-full transition-transform duration-300 ease-out group-hover:translate-y-0 ${
        ghost ? grad : "bg-black"
      }`}
    />
    <span className="relative z-10 flex items-center gap-2 transition-colors duration-300">
      {children}
    </span>
  </a>
);

const stats = [["100+", "WordPress Sites Launched"], ["95+", "Average Speed Score"], ["24/7", "Care & Support"]];

const menu = ["Dashboard", "Posts", "Pages", "Media", "Plugins", "Appearance"];

const chips = [
  { t: "Elementor", s: "Drag & drop pages", ic: "E", bg: "bg-pink-500", pos: "-left-8 top-14", d: "0s" },
  { t: "WooCommerce", s: "Online store", ic: "Wc", bg: "bg-violet-500", pos: "-right-6 top-4", d: "1.2s" },
  { t: "98 / 100", s: "Speed score", ic: "⚡", bg: "bg-green-500", pos: "-left-10 bottom-16", d: "2.2s" },
  { t: "SEO Ready", s: "Optimised for Google", ic: "✓", bg: "bg-sky-500", pos: "-right-8 bottom-8", d: "3s" },
];

const gridStyle = {
  backgroundImage:
    "linear-gradient(var(--wp-grid-line, rgba(255,255,255,0.06)) 1px, transparent 1px), linear-gradient(90deg, var(--wp-grid-line, rgba(255,255,255,0.06)) 1px, transparent 1px)",
  backgroundSize: "70px 70px",
  WebkitMaskImage: "radial-gradient(ellipse 85% 75% at 50% 30%, #000 30%, transparent 100%)",
  maskImage: "radial-gradient(ellipse 85% 75% at 50% 30%, #000 30%, transparent 100%)",
};

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-[color:var(--wp-bg)] px-6 pb-24 pt-36 text-[color:var(--wp-text)]">
      <style>{`
        @keyframes wpUp{from{opacity:0;transform:translateY(26px)}to{opacity:1;transform:translateY(0)}}
        @keyframes wpFloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-10px)}}
        .wp-up{animation:wpUp .8s ease-out both}
        .wp-float{animation:wpFloat 5s ease-in-out infinite}
        .wp-tilt{transform:perspective(1600px) rotateY(-9deg) rotateX(4deg);transition:transform .7s ease}
        .wp-tilt:hover{transform:perspective(1600px) rotateY(0deg) rotateX(0deg)}
      `}</style>

      <div className="pointer-events-none absolute inset-0" style={gridStyle} />
      <div className="pointer-events-none absolute left-1/3 top-0 h-[480px] w-[900px] -translate-x-1/2 rounded-full bg-[#ff6b3d]/20 blur-[130px]" />

      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-[1fr_1.1fr]">
        {/* LEFT: message */}
        <div>
          <span className="wp-up inline-flex items-center gap-2 rounded-full border border-[#ff6b3d]/40 bg-[#ff6b3d]/10 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#ff6b3d]">
            <i className="h-1.5 w-1.5 rounded-full bg-[#ff6b3d]" /> WordPress Development
          </span>
          <h1 className="wp-up mt-6 text-5xl font-extrabold leading-[1.05] text-[color:var(--wp-text)] md:text-6xl" style={{ animationDelay: ".1s" }}>
            Custom WordPress Websites That{" "}
            <span className="bg-gradient-to-r from-[#ff6b3d] to-[#f15a38] bg-clip-text text-transparent">Grow Your Business</span>
          </h1>
          <p className="wp-up mt-6 max-w-lg text-lg text-[color:var(--wp-soft)]" style={{ animationDelay: ".2s" }}>
            Fast, secure and easy-to-manage websites, from business sites to WooCommerce stores, built to rank on Google and turn visitors into customers.
          </p>
          <div className="wp-up mt-8 flex flex-wrap gap-3" style={{ animationDelay: ".3s" }}>
            <Btn>Start Your Website →</Btn>
            <Btn ghost href="#wordpress-work">▶ View Our Work</Btn>
          </div>
          <div className="wp-up mt-12 flex flex-wrap gap-x-10 gap-y-4" style={{ animationDelay: ".4s" }}>
            {stats.map(([n, l]) => (
              <div key={l}>
                <p className="text-3xl font-extrabold text-[color:var(--wp-text)]">{n}</p>
                <p className="text-xs text-[color:var(--wp-mute)]">{l}</p>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT: WordPress editor mockup */}
       
<div
  className="wp-up relative mx-auto w-full max-w-2xl"
  style={{ animationDelay: ".3s" }}
>
  {chips.map((c) => (
    <div
      key={c.t}
      className={`wp-float absolute z-20 hidden items-center gap-3 rounded-2xl border border-[color:var(--wp-line)] bg-[color:var(--wp-card)] px-4 py-3 shadow-2xl backdrop-blur md:flex ${c.pos}`}
      style={{ animationDelay: c.d }}
    >
      <span className={`flex h-9 w-9 items-center justify-center rounded-xl text-xs font-extrabold text-white ${c.bg}`}>
        {c.ic}
      </span>

      <div>
        <p className="text-xs font-bold text-[color:var(--wp-text)]">
          {c.t}
        </p>
        <p className="text-[10px] text-[color:var(--wp-mute)]">
          {c.s}
        </p>
      </div>
    </div>
  ))}

  {/* WordPress Image */}
  <div className="relative overflow-hidden rounded-3xl border border-[color:var(--wp-line)] bg-white shadow-[0_40px_80px_-30px_rgba(0,0,0,.65)]">

    <img
      src="https://www.booknetic.com/storage/photos/December/wordpress%20%281%29.png"
      alt="WordPress website dashboard displayed on laptop and mobile"
      className="block h-auto w-full object-contain transition-transform duration-700 hover:scale-105"
      loading="lazy"
    />

    {/* WordPress label */}
    <div className="absolute bottom-4 left-4 rounded-xl border border-white/20 bg-black/75 px-4 py-2 text-white shadow-lg backdrop-blur-md">
      <p className="text-sm font-bold">WordPress Development</p>
      <p className="text-xs text-white/70">Beautiful. Responsive. Powerful.</p>
    </div>

  </div>
</div>

      </div>
    </section>
  );
}
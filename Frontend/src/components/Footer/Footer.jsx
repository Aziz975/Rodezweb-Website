import { useState } from "react";
/*
  SEO-friendly footer.
  Original structure, layout, colors, and styling preserved.
  Font (if not already added in index.html):
  <link href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
*/

const offices = [
  {
    title: "Head Office:",
    city: "Greater Noida",
    lines: ["Plot no -7, Sector Techzone 4,", "Patwari,", "Greater Noida,", "Uttar Pradesh 201308"],
  },
  {
    title: "Branch Office 1:",
    city: "Raebareli",
    lines: ["OPP LIC Building , Canal Rd,", "Nirala Nagar,", "Raebareli,", "Uttar pradesh, 229001"],
  },
  {
    title: "Branch Office 2:",
    city: "Dehradun",
    lines: ["Street no. 1, opposite brothers", "hostel, Suddhowala,", "Dehradun,", "Uttarakhand , 248007"],
  },
  {
    title: "Branch Office 3:",
    city: "Bengaluru",
    lines: ["The Pavilion, 62/63, Church St,", "Shanthala Nagar, Ashok Nagar", "Bengaluru,", "Karnataka, 560001"],
  },
  {
    title: "Branch Office 4:",
    city: "Lucknow",
    lines: ["Kathauta chauraha Rd, Vibhuti", "Khand, Gomti nagar ,", "Lucknow ,", "Uttar pradesh, 226010"],
  },
];

const links = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Services +", href: "/services", caret: true },
  { label: "Blog", href: "/blog" },
  { label: "Careers", href: "/careers" },
  { label: "Contact", href: "/contact" },
];

// Service pages shown in the footer's Services dropdown
const serviceLinks = [
  { label: "All Services", href: "/services" },
  { label: "Web Development", href: "/services/web-development" },
  { label: "App Development", href: "/services/app-development" },
  { label: "Digital Marketing", href: "/services/digital-marketing" },
  { label: "WordPress Website Development", href: "/services/wordpress-development" },
  { label: "Shopify Website Development", href: "/services/shopify-development" },
];

const socials = [
  {
    name: "Facebook",
    img: "/images/social/facebook.png",
    handle: "@rodezweb",
    href: "https://www.facebook.com/p/Rodez-Web-Technologies-100063709671838/",
    icon: <path d="M12 3a9 9 0 100 18 9 9 0 000-18zm-3 5c2 .5 3.500 2 4 4m-6 0c3-1 6 0 8 2m-7 4c1-3 3-4 6-4" />,
  },
  {
    name: "X (Twitter)",
    img: "/images/social/x.png",
    handle: "@rodezweb",
    href: "#",
    icon: <path d="M21 6.500a7 7 0 01-2 .6 3.500 3.500 0 001.500-2 7 7 0 01-2.200.9 3.500 3.500 0 00-6 3.200A10 10 0 014 5.500a3.500 3.500 0 001.100 4.700 3.500 3.500 0 01-1.600-.4 3.500 3.500 0 002.800 3.500 3.500 3.500 0 01-1.600.1 3.500 3.500 0 003.300 2.400A7 7 0 013 17.200 10 10 0 008.400 19c6.600 0 10.200-5.500 10.200-10.200v-.5A7 7 0 0121 6.500z" />,
  },
  {
    name: "Instagram",
    img: "/images/social/instagram.png",
    handle: "@rodezweb",
    href: "https://www.instagram.com/rodezweb/",
    icon: (
      <>
        <rect x="5" y="5" width="14" height="14" rx="4" />
        <circle cx="12" cy="12" r="3.200" />
        <circle cx="16.200" cy="7.800" r=".6" />
      </>
    ),
  },
  {
    name: "LinkedIn",
    img: "/images/social/linkedin.png",
    handle: "@rodez-web-technologies",
    href: "https://www.linkedin.com/company/rodez-web-technologies/posts/?feedView=all",
    icon: <path d="M7 10v7M7 7v.01M11 17v-7m0 3c0-2 1.500-3 3-3s3 1 3 3v4" />,
  },
];

const Caret = () => (
  <svg
    viewBox="0 0 10 6"
    className="ml-1.5 inline-block h-2 w-2 fill-current"
    aria-hidden="true"
  >
    <path d="M0 0h10L5 6z" />
  </svg>
);

// ── Helpers for the new layout ──
const ColumnTitle = ({ children }) => (
  <h3 className="text-[18px] font-semibold text-#172554">{children}</h3>
);

const Office = ({ title, city, lines, itemRegionIndex = 3 }) => (
  <div itemScope itemType="https://schema.org/PostalAddress">
    <p className="text-[15px] font-semibold uppercase tracking-[0.08em] text-[#e8552d]">
      {title}
    </p>
    <p className="mt-1 text-[15px] font-semibold text-white" itemProp="addressLocality">
      {city}
    </p>
    <address className="mt-1 text-[15px] not-italic leading-relaxed text-slate-400">
      {lines.map((l, i) => (
        <span
          key={`${title}-${i}`}
          className="block"
          itemProp={i === 0 ? "streetAddress" : i === itemRegionIndex ? "addressRegion" : undefined}
        >
          {l}
        </span>
      ))}
    </address>
  </div>
);

const international = {
  title: "International Branch Office",
  city: "Dubai, U.A.E.",
  lines: ["T-06 ,R-Floor", "Sheikha building", "Al Ras , Dubai", "UAE"],
};

export default function Footer() {
  // Footer "Services" dropdown (closed by default)
  const [servicesOpen, setServicesOpen] = useState(false);


  return (
    <footer
      className="theme-fixed relative w-full overflow-x-clip px-3 pb-3 font-['Manrope',sans-serif] text-white sm:px-5 sm:pb-5"
      itemScope
      itemType="https://schema.org/Organization"
    >
      {/* Organization information for search engines */}
      <meta itemProp="name" content="Rodez Web Technologies" />
      <meta itemProp="email" content="info@rodezweb.com" />
      <meta itemProp="telephone" content="+91-81498 45323" />

      <div className="mx-auto w-full max-w-[1640px] overflow-hidden rounded-[28px] bg-[#071A31] ring-1 ring-white/10">
        <div className="mx-auto w-full max-w-[1250px] px-6 pb-8 pt-14 sm:px-10 lg:pt-20">

          {/* Top: heading + logo (left) | columns (right) */}
          <div className="grid gap-12 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] lg:gap-16">

            {/* Left */}
            <div className="flex flex-col justify-between gap-10">
              <div>
                <h2 className="text-[clamp(2.2rem,4vw,3.4rem)] font-medium leading-[1.12] tracking-tight">
                  Got a <span className="font-extrabold">PROJECT</span>
                  <br />
                  <span className="font-extrabold">IN MIND?</span>
                </h2>
                <a
                  href="/contact"
                  aria-label="Contact Rodez Web Technologies about your project"
                  className="mt-7 inline-flex rounded-full border border-white/70 px-7 py-3 text-[15px] font-medium text-white transition hover:bg-white hover:text-black"
                >
                  Let&apos;s Talk
                </a>
              </div>

              {/* under the Let's Talk button */}
              <div className="mt-10 max-w-sm">
                <p className="text-15px leading-relaxed text-slate-400">
                  We design, build and grow digital products that help businesses
                  stand out and scale.
                </p>

                <div className="mt-6 grid grid-cols-3 gap-4">
                  {[
                    ["100+", "Projects"],   // replace with your real numbers
                    ["50+", "Clients"],
                    ["10+", "Years"],
                  ].map(([n, l]) => (
                    <div key={l} className="border-l border-[#e8552d] pl-3">
                      <p className="text-2xl font-semibold text-white">{n}</p>
                      <p className="text-xs text-slate-400">{l}</p>
                    </div>
                  ))}
                </div>

                <p className="mt-6 flex items-center gap-2 text-sm text-slate-400">
                  <span className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
                  Mon–Fri · 10 AM – 7 PM IST
                </p>
              </div>

              <a
                href="/"
                aria-label="Rodez Web Technologies home"
                className="inline-flex items-center gap-3"
              >
                <img
                  src="/images/rodezlogo.png"
                  alt="Rodez Web Technologies"
                  className="h-11 w-auto object-contain"
                />
                <span className="text-lg font-semibold tracking-wide text-white">
                  Rodezweb <span className="text-[#e8552d]">Technologies</span>
                </span>
              </a>
            </div>

            {/* Right: three columns */}
            <div className="grid grid-cols-1 gap-10 sm:grid-cols-3 sm:gap-8">

              {/* Column 1: Quick links */}
              <div className="flex flex-col gap-10">
                <nav aria-label="Quick footer navigation">
                  <ColumnTitle>Quick link</ColumnTitle>
                  <ul className="mt-4 flex flex-col gap-2.5 text-[15px] text-slate-400">
                    {links.map((l) =>
                      l.caret ? (
                        // Services: link + toggle that opens the list of service pages
                        <li key={l.label}>
                          <div className="flex items-center gap-1">
                            <a href={l.href} className="transition hover:text-white">
                              {l.label.replace(" +", "")}
                            </a>
                            <button
                              type="button"
                              onClick={() => setServicesOpen((v) => !v)}
                              aria-expanded={servicesOpen}
                              aria-controls="footer-services"
                              aria-label={servicesOpen ? "Hide service pages" : "Show service pages"}
                              className="rounded p-1 transition hover:text-white"
                            >
                              <span className={`block transition-transform duration-300 ${servicesOpen ? "rotate-180" : ""}`}>
                                <Caret />
                              </span>
                            </button>
                          </div>

                          {/* Always in the page (good for SEO); collapsed until opened */}
                          <div
                            id="footer-services"
                            inert={!servicesOpen}
                            className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                              servicesOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                            }`}
                          >
                            <ul className="flex flex-col gap-2 overflow-hidden">
                              {serviceLinks.map((s, i) => (
                                <li key={s.href} className={i === 0 ? "mt-3" : ""}>
                                  <a
                                    href={s.href}
                                    className="flex items-center gap-2 border-l border-white/15 pl-3 text-[14px] transition hover:border-[#f5431f] hover:text-white"
                                  >
                                    {s.label}
                                  </a>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </li>
                      ) : (
                        <li key={l.label}>
                          <a href={l.href} className="transition hover:text-white">
                            {l.label}
                          </a>
                        </li>
                      )
                    )}
                  </ul>
                </nav>
              </div>

              {/* Columns 2 + 3: offices */}
              <section
                aria-label="Rodez Web Technologies office locations"
                className="contents"
              >
                <div className="flex flex-col gap-7">
                  <ColumnTitle>Our Offices</ColumnTitle>
                  {offices.slice(0, 3).map((o) => (
                    <Office key={o.title} {...o} />
                  ))}
                </div>
                <div className="flex flex-col gap-7 sm:pt-[46px]">
                  {offices.slice(3).map((o) => (
                    <Office key={o.title} {...o} />
                  ))}
                  <Office {...international} itemRegionIndex={-1} />
                </div>
              </section>
            </div>
          </div>

          {/* Divider */}
          <div className="mt-14 h-px w-full bg-white/10" />

          {/* Middle: contact (left) | socials (right) */}
          <div className="mt-8 flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[18px] font-semibold">Contact Us</p>
              <div className="mt-3 flex flex-wrap gap-2">
                <a
                  href="mailto:info@rodezweb.com"
                  className="rounded-lg border border-white/15 px-3.5 py-2 text-[14px] text-slate-400 transition hover:border-[white] hover:bg-[rgba(247,247,247,.1)] hover:text-white"
                >
                  <span className="font-bold">Email:</span> info@rodezweb.com
                </a>
                <a
                  href="tel:+918149845323"
                  className="rounded-lg border border-white/15 px-3.5 py-2 text-[13px] text-slate-400 transition hover:border-[white] hover:bg-[rgba(247,247,247,.1)] hover:text-white"
                >
                  <span className="font-bold">Phone No.:</span> +91-81498 45323
                </a>
              </div>
            </div>

            <div className="sm:text-right">
              <p className="text-[14px] font-semibold">Join us on social</p>
              <ul
                className="mt-3 flex gap-2 sm:justify-end"
                aria-label="Follow Rodez Web Technologies on social media"
              >
                {socials.map((s) => (
                  <li key={s.name}>
                    <a
                      href={s.href}
                      aria-label={`Visit Rodez Web Technologies on ${s.name} (${s.handle})`}
                      title={`${s.name} ${s.handle}`}
                      rel={s.href.startsWith("http") ? "noopener noreferrer" : undefined}
                      target={s.href.startsWith("http") ? "_blank" : undefined}
                      className="group flex h-12 w-12 items-center justify-center rounded-xl border border-white/15 transition hover:-translate-y-0.5 hover:border-[white] hover:bg-[rgba(247,247,247,.1)]"
                    >
                      <img
                        src={s.img}
                        alt=""
                        aria-hidden="true"
                        width="24"
                        height="24"
                        className="h-6 w-6 object-contain opacity-85 transition group-hover:opacity-100"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Big brand wordmark across the bottom (decorative; the name is
            already in the logo and the page data above). SVG text with
            textLength always fits the full width exactly. Cut off a little
            by the panel's bottom edge. Glows orange where the mouse is. */}
        <div
          aria-hidden="true"
          className="footer-wordmark relative mt-6 select-none px-4 sm:px-8"
          onMouseMove={(e) => {
            const r = e.currentTarget.getBoundingClientRect();
            e.currentTarget.style.setProperty("--fx", `${((e.clientX - r.left) / r.width) * 100}%`);
          }}
        >
          <svg viewBox="0 0 1000 92" className="block w-full translate-y-[14%]">
            <defs>
              <linearGradient id="fw-fade" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#ffffff" stopOpacity="0.22" />
                <stop offset="100%" stopColor="#ffffff" stopOpacity="0.02" />
              </linearGradient>
            </defs>
            <text
              x="500"
              y="65"
              textAnchor="middle"
              textLength="992"
              lengthAdjust="spacingAndGlyphs"
              fontSize="88"
              fontWeight="800"
              letterSpacing="-2"
              fill="url(#fw-fade)"
              style={{ fontFamily: "Manrope, sans-serif" }}
            >
              Rodezweb Technologies
            </text>
          </svg>
          {/* Orange glow that follows the mouse, masked to the letters */}
          <span
            className=" footer-wordmark-glow pointer-events-none absolute inset-0 px-4 opacity-0 transition-opacity duration-500 sm:px-8"
          >
            <svg viewBox="0 0 1000 92" className="block w-full translate-y-[14%]">
              <text
                x="500"
                y="65"
                textAnchor="middle"
                textLength="992"
                lengthAdjust="spacingAndGlyphs"
                fontSize="88"
                fontWeight="800"
                letterSpacing="-2"
                fill="#f5431f"
                style={{ fontFamily: "Manrope, sans-serif" }}
              >
                Rodezweb Technologies
              </text>
            </svg>
          </span>
          <style>{`
            .footer-wordmark-glow {
              -webkit-mask-image: radial-gradient(220px circle at var(--fx, 50%) 45%, #000, transparent 70%);
                      mask-image: radial-gradient(220px circle at var(--fx, 50%) 45%, #000, transparent 70%);
            }
            .footer-wordmark:hover .footer-wordmark-glow { opacity: 1; }
          `}</style>
        </div>
      </div>
    </footer>
  );
}

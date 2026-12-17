
// import { useState } from "react";

// /*
//   Responsive SEO-friendly footer
//   Rodez Web Technologies
//   Responsive: Mobile, Tablet, Laptop and Desktop
// */

// const offices = [
//   {
//     title: "Head Office:",
//     city: "Greater Noida",
//     lines: [
//       "Plot no -7, Sector Techzone 4,",
//       "Patwari,",
//       "Greater Noida,",
//       "Uttar Pradesh 201308",
//     ],
//   },
//   {
//     title: "Branch Office 1:",
//     city: "Raebareli",
//     lines: [
//       "OPP LIC Building , Canal Rd,",
//       "Nirala Nagar,",
//       "Raebareli,",
//       "Uttar pradesh, 229001",
//     ],
//   },
//   {
//     title: "Branch Office 2:",
//     city: "Dehradun",
//     lines: [
//       "Street no. 1, opposite brothers",
//       "hostel, Suddhowala,",
//       "Dehradun,",
//       "Uttarakhand , 248007",
//     ],
//   },
//   {
//     title: "Branch Office 3:",
//     city: "Bengaluru",
//     lines: [
//       "The Pavilion, 62/63, Church St,",
//       "Shanthala Nagar, Ashok Nagar",
//       "Bengaluru,",
//       "Karnataka, 560001",
//     ],
//   },
//   {
//     title: "Branch Office 4:",
//     city: "Lucknow",
//     lines: [
//       "Kathauta chauraha Rd, Vibhuti",
//       "Khand, Gomti nagar ,",
//       "Lucknow ,",
//       "Uttar pradesh, 226010",
//     ],
//   },
// ];

// const links = [
//   { label: "Home", href: "/" },
//   { label: "About Us", href: "/about" },
//   { label: "Services +", href: "/services", caret: true },
//   { label: "Blog", href: "/blog" },
//   { label: "Careers", href: "/careers" },
//   { label: "Contact", href: "/contact" },
// ];

// const serviceLinks = [
//   { label: "All Services", href: "/services" },
//   { label: "Web Development", href: "/services/web-development" },
//   { label: "App Development", href: "/services/app-development" },
//   { label: "Digital Marketing", href: "/services/digital-marketing" },
//   {
//     label: "WordPress Website Development",
//     href: "/services/wordpress-development",
//   },
//   {
//     label: "Shopify Website Development",
//     href: "/services/shopify-development",
//   },
// ];

// /* NEW: Landing Pages */
// const landingPages = [
//   {
//     label: "Website Development",
//     href: "/landing-pages/website-development",
//   },
//   {
//     label: "Website Design",
//     href: "/landing-pages/website-design",
//   },
//   {
//     label: "SEO Services",
//     href: "/landing-pages/seo-services",
//   },
//   {
//     label: "E-commerce Development",
//     href: "/landing-pages/ecommerce-development",
//   },
//   {
//     label: "Digital Marketing",
//     href: "/landing-pages/digital-marketing",
//   },
// ];

// const socials = [
//   {
//     name: "Facebook",
//     img: "/images/social/facebook.png",
//     handle: "@rodezweb",
//     href: "https://www.facebook.com/p/Rodez-Web-Technologies-100063709671838/",
//   },
//   {
//     name: "X (Twitter)",
//     img: "/images/social/x.png",
//     handle: "@rodezweb",
//     href: "#",
//   },
//   {
//     name: "Instagram",
//     img: "/images/social/instagram.png",
//     handle: "@rodezweb",
//     href: "https://www.instagram.com/rodezweb/",
//   },
//   {
//     name: "LinkedIn",
//     img: "/images/social/linkedin.png",
//     handle: "@rodez-web-technologies",
//     href: "https://www.linkedin.com/company/rodez-web-technologies/posts/?feedView=all",
//   },
// ];

// const international = {
//   title: "International Branch Office",
//   city: "Dubai, U.A.E.",
//   lines: [
//     "T-06 ,R-Floor",
//     "Sheikha building",
//     "Al Ras , Dubai",
//     "UAE",
//   ],
// };

// const Caret = () => (
//   <svg
//     viewBox="0 0 10 6"
//     className="h-2 w-2 fill-current"
//     aria-hidden="true"
//   >
//     <path d="M0 0h10L5 6z" />
//   </svg>
// );

// const ColumnTitle = ({ children }) => (
//   <h3 className="text-base font-semibold text-white sm:text-lg">
//     {children}
//   </h3>
// );

// const Office = ({ title, city, lines }) => (
//   <div
//     className="min-w-0 break-words"
//     itemScope
//     itemType="https://schema.org/PostalAddress"
//   >
//     <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#e8552d] sm:text-sm">
//       {title}
//     </p>

//     <p
//       className="mt-1 text-sm font-semibold text-white sm:text-base"
//       itemProp="addressLocality"
//     >
//       {city}
//     </p>

//     <address className="mt-1 break-words text-xs not-italic leading-relaxed text-slate-400 sm:text-sm">
//       {lines.map((line, i) => (
//         <span
//           key={`${title}-${i}`}
//           className="block"
//           itemProp={i === 0 ? "streetAddress" : undefined}
//         >
//           {line}
//         </span>
//       ))}
//     </address>
//   </div>
// );

// export default function Footer() {
//   const [servicesOpen, setServicesOpen] = useState(false);

//   return (
//     <footer
//       className="theme-fixed relative mt-[30px] w-full overflow-x-clip px-2 pb-2 font-['Manrope',sans-serif] text-white sm:px-4 sm:pb-4 lg:px-6 lg:pb-6"
//       itemScope
//       itemType="https://schema.org/Organization"
//     >
//       <meta itemProp="name" content="Rodez Web Technologies" />
//       <meta itemProp="email" content="info@rodezweb.com" />
//       <meta itemProp="telephone" content="+91-81498 45323" />

//       <div className="mx-auto w-full max-w-[1640px] overflow-hidden rounded-2xl bg-[#071A31] ring-1 ring-white/10 sm:rounded-3xl">

//         {/* Main footer content */}
//         <div className="mx-auto w-full max-w-[1400px] px-4 py-10 sm:px-6 sm:py-12 md:px-8 lg:px-10 lg:py-16 xl:px-12">

//           {/* Top section */}
//           <div className="grid min-w-0 grid-cols-1 gap-10 sm:gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.5fr)] lg:gap-12 xl:gap-16">

//             {/* Left section */}
//             <div className="flex min-w-0 flex-col justify-between gap-10">

//               {/* Heading */}
//               <div>
//                 <h2 className="text-[clamp(2rem,6vw,3.4rem)] font-medium leading-[1.12] tracking-tight">
//                   Got a{" "}
//                   <span className="font-extrabold">PROJECT</span>
//                   <br />
//                   <span className="font-extrabold">IN MIND?</span>
//                 </h2>

//                 <a
//                   href="/contact"
//                   aria-label="Contact Rodez Web Technologies about your project"
//                   className="mt-7 inline-flex rounded-full border border-white/70 px-7 py-3 text-sm font-medium text-white transition duration-300 hover:bg-white hover:text-black sm:text-base"
//                 >
//                   Let's Talk
//                 </a>
//               </div>

//               {/* Company details */}
//               <div className="mt-2 w-full max-w-sm">
//                 <p className="text-sm leading-relaxed text-slate-400 sm:text-base">
//                   We design, build and grow digital products that help
//                   businesses stand out and scale.
//                 </p>

//                 <div className="mt-6 grid grid-cols-3 gap-3 sm:gap-4">
//                   {[
//                     ["300+", "Projects"],
//                     ["100+", "Clients"],
//                     ["10+", "Years"],
//                   ].map(([n, l]) => (
//                     <div
//                       key={l}
//                       className="border-l border-[#e8552d] pl-2 sm:pl-3"
//                     >
//                       <p className="text-xl font-semibold text-white sm:text-2xl">
//                         {n}
//                       </p>
//                       <p className="text-[11px] text-slate-400 sm:text-xs">
//                         {l}
//                       </p>
//                     </div>
//                   ))}
//                 </div>

//                 <p className="mt-6 flex items-center gap-2 text-xs text-slate-400 sm:text-sm">
//                   <span className="h-2 w-2 shrink-0 animate-pulse rounded-full bg-green-500" />
//                   Mon–Fri · 10 AM – 7 PM IST
//                 </p>
//               </div>

//               {/* Logo */}
//               <a
//                 href="/"
//                 aria-label="Rodez Web Technologies home"
//                 className="inline-flex w-fit max-w-full items-center gap-2 sm:gap-3"
//               >
//                 <img
//                   src="/images/rodezlogo.png"
//                   alt="Rodez Web Technologies"
//                   className="h-9 w-auto object-contain sm:h-11"
//                 />

//                 <span className="text-sm font-semibold tracking-wide text-white sm:text-lg">
//                   Rodezweb{" "}
//                   <span className="text-[#e8552d]">Technologies</span>
//                 </span>
//               </a>
//             </div>

//             {/* Right section */}
//             <div className="grid min-w-0 grid-cols-1 gap-9 sm:grid-cols-2 sm:gap-8 lg:grid-cols-3 lg:gap-7">

//               {/* Quick links + Landing Pages */}
//               <div className="min-w-0">
//                 <nav aria-label="Quick footer navigation">
//                   <ColumnTitle>Quick link</ColumnTitle>

//                   <ul className="mt-4 flex flex-col gap-3 text-sm text-slate-400 sm:text-[15px]">
//                     {links.map((l) =>
//                       l.caret ? (
//                         <li key={l.label}>
//                           <div className="flex items-center gap-1">
//                             <a
//                               href={l.href}
//                               className="transition hover:text-white"
//                             >
//                               {l.label.replace(" +", "")}
//                             </a>

//                             <button
//                               type="button"
//                               onClick={() =>
//                                 setServicesOpen((v) => !v)
//                               }
//                               aria-expanded={servicesOpen}
//                               aria-controls="footer-services"
//                               aria-label={
//                                 servicesOpen
//                                   ? "Hide service pages"
//                                   : "Show service pages"
//                               }
//                               className="rounded p-1 transition hover:text-white"
//                             >
//                               <span
//                                 className={`block transition-transform duration-300 ${
//                                   servicesOpen ? "rotate-180" : ""
//                                 }`}
//                               >
//                                 <Caret />
//                               </span>
//                             </button>
//                           </div>

//                           <div
//                             id="footer-services"
//                             inert={!servicesOpen}
//                             className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
//                               servicesOpen
//                                 ? "grid-rows-[1fr] opacity-100"
//                                 : "grid-rows-[0fr] opacity-0"
//                             }`}
//                           >
//                             <ul className="flex flex-col gap-2 overflow-hidden pt-2">
//                               {serviceLinks.map((s) => (
//                                 <li key={s.href}>
//                                   <a
//                                     href={s.href}
//                                     className="flex items-start border-l border-white/15 py-1 pl-3 text-xs leading-relaxed transition hover:border-[#f5431f] hover:text-white sm:text-sm"
//                                   >
//                                     {s.label}
//                                   </a>
//                                 </li>
//                               ))}
//                             </ul>
//                           </div>
//                         </li>
//                       ) : (
//                         <li key={l.label}>
//                           <a
//                             href={l.href}
//                             className="transition hover:text-white"
//                           >
//                             {l.label}
//                           </a>
//                         </li>
//                       )
//                     )}
//                   </ul>
//                 </nav>

//                 {/* NEW: Landing Pages below Quick Links */}
//                 <nav
//                   aria-label="Landing pages navigation"
//                   className="mt-9 border-t border-white/10 pt-6"
//                 >
//                   <ColumnTitle>Landing Pages</ColumnTitle>

//                   <ul className="mt-4 flex flex-col gap-3 text-sm text-slate-400 sm:text-[15px]">
//                     {landingPages.map((item) => (
//                       <li key={item.href}>
//                         <a
//                           href={item.href}
//                           className="transition duration-300 hover:text-[#f05a2d]"
//                         >
//                           {item.label}
//                         </a>
//                       </li>
//                     ))}
//                   </ul>
//                 </nav>
//               </div>

//               {/* Office columns */}
//               <section
//                 aria-label="Rodez Web Technologies office locations"
//                 className="contents"
//               >
//                 <div className="flex min-w-0 flex-col gap-7">
//                   <ColumnTitle>Our Offices</ColumnTitle>

//                   {offices.slice(0, 3).map((o) => (
//                     <Office key={o.title} {...o} />
//                   ))}
//                 </div>

//                 <div className="flex min-w-0 flex-col gap-7 lg:pt-[46px]">
//                   {offices.slice(3).map((o) => (
//                     <Office key={o.title} {...o} />
//                   ))}

//                   <Office {...international} />
//                 </div>
//               </section>
//             </div>
//           </div>

//           {/* Divider */}
//           <div className="mt-10 h-px w-full bg-white/10 sm:mt-14" />

//           {/* Contact and social section */}
//           <div className="mt-8 flex min-w-0 flex-col gap-7 md:flex-row md:items-end md:justify-between lg:gap-10">

//             {/* Contact */}
//             <div className="min-w-0">
//               <p className="text-base font-semibold sm:text-lg">
//                 Contact Us
//               </p>

//               <div className="mt-3 flex min-w-0 flex-col gap-2 sm:flex-row sm:flex-wrap">
//                 <a
//                   href="mailto:info@rodezweb.com"
//                   className="w-full max-w-full break-all rounded-lg border border-white/15 px-3 py-3 text-xs text-slate-400 transition hover:border-white hover:bg-white/10 hover:text-white sm:w-auto sm:break-normal sm:text-sm"
//                 >
//                   <span className="font-bold">Email:</span>{" "}
//                   info@rodezweb.com
//                 </a>

//                 <a
//                   href="tel:+918149845323"
//                   className="w-full max-w-full rounded-lg border border-white/15 px-3 py-3 text-xs text-slate-400 transition hover:border-white hover:bg-white/10 hover:text-white sm:w-auto sm:text-sm"
//                 >
//                   <span className="font-bold">Phone No.:</span>{" "}
//                   +91-81498 45323
//                 </a>
//               </div>
//             </div>

//             {/* Social media */}
//             <div className="w-full min-w-0 md:w-auto md:text-right">
//               <p className="text-sm font-semibold">
//                 Join us on social
//               </p>

//               <ul
//                 className="mt-3 flex flex-wrap gap-2 md:justify-end"
//                 aria-label="Follow Rodez Web Technologies on social media"
//               >
//                 {socials.map((s) => (
//                   <li key={s.name}>
//                     <a
//                       href={s.href}
//                       aria-label={`Visit Rodez Web Technologies on ${s.name} (${s.handle})`}
//                       title={`${s.name} ${s.handle}`}
//                       rel={
//                         s.href.startsWith("http")
//                           ? "noopener noreferrer"
//                           : undefined
//                       }
//                       target={
//                         s.href.startsWith("http")
//                           ? "_blank"
//                           : undefined
//                       }
//                       className="group flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 transition duration-300 hover:-translate-y-1 hover:border-white hover:bg-white/10 sm:h-12 sm:w-12"
//                     >
//                       <img
//                         src={s.img}
//                         alt=""
//                         aria-hidden="true"
//                         width="24"
//                         height="24"
//                         className="h-5 w-5 object-contain opacity-85 transition group-hover:opacity-100 sm:h-6 sm:w-6"
//                       />
//                     </a>
//                   </li>
//                 ))}
//               </ul>
//             </div>
//           </div>
//         </div>

//         {/* Bottom animated brand wordmark */}
//         <div
//           aria-hidden="true"
//           className="footer-wordmark relative mt-2 w-full select-none overflow-hidden sm:mt-3"
//           onMouseMove={(e) => {
//             const r = e.currentTarget.getBoundingClientRect();

//             if (r.width > 0) {
//               e.currentTarget.style.setProperty(
//                 "--fx",
//                 `${((e.clientX - r.left) / r.width) * 100}%`
//               );
//             }
//           }}
//         >
//           <svg
//             viewBox="0 0 1000 190"
//             preserveAspectRatio="none"
//             className="block h-auto w-full translate-y-[10%]"
//           >
//             <defs>
//               <linearGradient
//                 id="fw-fade"
//                 x1="0"
//                 y1="0"
//                 x2="0"
//                 y2="1"
//               >
//                 <stop
//                   offset="0%"
//                   stopColor="#ffffff"
//                   stopOpacity="0.22"
//                 />
//                 <stop
//                   offset="100%"
//                   stopColor="#ffffff"
//                   stopOpacity="0.02"
//                 />
//               </linearGradient>
//             </defs>

//             <text
//               x="500"
//               y="148"
//               textAnchor="middle"
//               textLength="1000"
//               lengthAdjust="spacingAndGlyphs"
//               fontSize="215"
//               fontWeight="800"
//               letterSpacing="-4"
//               fill="url(#fw-fade)"
//               style={{ fontFamily: "Manrope, sans-serif" }}
//             >
//               Rodezweb
//             </text>
//           </svg>

//           {/* Orange mouse-follow glow */}
//           <span className="footer-wordmark-glow pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500">
//             <svg
//               viewBox="0 0 1000 190"
//               preserveAspectRatio="none"
//               className="block h-auto w-full translate-y-[10%]"
//             >
//               <text
//                 x="500"
//                 y="148"
//                 textAnchor="middle"
//                 textLength="1000"
//                 lengthAdjust="spacingAndGlyphs"
//                 fontSize="215"
//                 fontWeight="800"
//                 letterSpacing="-4"
//                 fill="#f5431f"
//                 style={{ fontFamily: "Manrope, sans-serif" }}
//               >
//                 Rodezweb
//               </text>
//             </svg>
//           </span>

//           <style>{`
//             .footer-wordmark-glow {
//               -webkit-mask-image: radial-gradient(
//                 220px circle at var(--fx, 50%) 45%,
//                 #000,
//                 transparent 70%
//               );
//               mask-image: radial-gradient(
//                 220px circle at var(--fx, 50%) 45%,
//                 #000,
//                 transparent 70%
//               );
//             }

//             .footer-wordmark:hover .footer-wordmark-glow {
//               opacity: 1;
//             }

//             @media (hover: none) {
//               .footer-wordmark-glow {
//                 display: none;
//               }
//             }
//           `}</style>
//         </div>
//       </div>
//     </footer>
//   );
// }



import { useEffect, useRef, useState } from "react";

/*
  Responsive SEO-friendly footer
  Rodez Web Technologies
  Responsive: Mobile, Tablet, Laptop and Desktop
*/

const offices = [
  {
    title: "Head Office:",
    city: "Greater Noida",
    lines: [
      "Plot no -7, Sector Techzone 4,",
      "Patwari,",
      "Greater Noida,",
      "Uttar Pradesh 201308",
    ],
  },
  {
    title: "Branch Office 1:",
    city: "Raebareli",
    lines: [
      "OPP LIC Building , Canal Rd,",
      "Nirala Nagar,",
      "Raebareli,",
      "Uttar pradesh, 229001",
    ],
  },
  {
    title: "Branch Office 2:",
    city: "Dehradun",
    lines: [
      "Street no. 1, opposite brothers",
      "hostel, Suddhowala,",
      "Dehradun,",
      "Uttarakhand , 248007",
    ],
  },
  {
    title: "Branch Office 3:",
    city: "Bengaluru",
    lines: [
      "The Pavilion, 62/63, Church St,",
      "Shanthala Nagar, Ashok Nagar",
      "Bengaluru,",
      "Karnataka, 560001",
    ],
  },
  {
    title: "Branch Office 4:",
    city: "Lucknow",
    lines: [
      "Kathauta chauraha Rd, Vibhuti",
      "Khand, Gomti nagar ,",
      "Lucknow ,",
      "Uttar pradesh, 226010",
    ],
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

const serviceLinks = [
  { label: "All Services", href: "/services" },
  { label: "Web Development", href: "/services/web-development" },
  { label: "App Development", href: "/services/app-development" },
  { label: "Digital Marketing", href: "/services/digital-marketing" },
  {
    label: "WordPress Website Development",
    href: "/services/wordpress-development",
  },
  {
    label: "Shopify Website Development",
    href: "/services/shopify-development",
  },
];

/* NEW: Landing Pages */
const landingPages = [
  {
    label: "Website Development",
    href: "/landing-pages/website-development",
  },
  {
    label: "Website Design",
    href: "/landing-pages/website-design",
  },
  {
    label: "SEO Services",
    href: "/landing-pages/seo-services",
  },
  {
    label: "E-commerce Development",
    href: "/landing-pages/ecommerce-development",
  },
  {
    label: "Digital Marketing",
    href: "/landing-pages/digital-marketing",
  },
];

const socials = [
  {
    name: "Facebook",
    img: "/images/social/facebook.png",
    handle: "@rodezweb",
    href: "https://www.facebook.com/p/Rodez-Web-Technologies-100063709671838/",
  },
  {
    name: "X (Twitter)",
    img: "/images/social/x.png",
    handle: "@rodezweb",
    href: "#",
  },
  {
    name: "Instagram",
    img: "/images/social/instagram.png",
    handle: "@rodezweb",
    href: "https://www.instagram.com/rodezweb/",
  },
  {
    name: "LinkedIn",
    img: "/images/social/linkedin.png",
    handle: "@rodez-web-technologies",
    href: "https://www.linkedin.com/company/rodez-web-technologies/posts/?feedView=all",
  },
];

const international = {
  title: "International Branch Office",
  city: "Dubai, U.A.E.",
  lines: [
    "T-06 ,R-Floor",
    "Sheikha building",
    "Al Ras , Dubai",
    "UAE",
  ],
};

const Caret = () => (
  <svg
    viewBox="0 0 10 6"
    className="h-2 w-2 fill-current"
    aria-hidden="true"
  >
    <path d="M0 0h10L5 6z" />
  </svg>
);

const ColumnTitle = ({ children }) => (
  <h3 className="text-base font-semibold text-white sm:text-lg">
    {children}
  </h3>
);

const Office = ({ title, city, lines }) => (
  <div
    className="min-w-0 break-words"
    itemScope
    itemType="https://schema.org/PostalAddress"
  >
    <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#e8552d] sm:text-sm">
      {title}
    </p>

    <p
      className="mt-1 text-sm font-semibold text-white sm:text-base"
      itemProp="addressLocality"
    >
      {city}
    </p>

    <address className="mt-1 break-words text-xs not-italic leading-relaxed text-slate-400 sm:text-sm">
      {lines.map((line, i) => (
        <span
          key={`${title}-${i}`}
          className="block"
          itemProp={i === 0 ? "streetAddress" : undefined}
        >
          {line}
        </span>
      ))}
    </address>
  </div>
);

export default function Footer() {
  const [servicesOpen, setServicesOpen] = useState(false);

  /* ---- orange sweep on the wordmark (left -> right) ---- */
  const wordmarkRef = useRef(null);
  const sweeping = useRef(false);

  useEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const el = wordmarkRef.current;
    if (!el) return;

    let lastY = window.scrollY;
    let upAcc = 0; // kitna upar scroll hua, ye jodte rehte hain
    let inView = false;
    let raf;

    /* light left se right ek baar chalti hai */
    const sweep = () => {
      if (sweeping.current || reduceMotion) return;

      sweeping.current = true;
      el.classList.add("is-sweeping");

      const duration = 4000; // ms - isse speed badlo
      const t0 = performance.now();

      const tick = (t) => {
        const k = Math.min(1, (t - t0) / duration);
        const e = 0.5 - Math.cos(Math.PI * k) / 2; // smooth start & end
        el.style.setProperty("--fx", `${-15 + e * 130}%`);

        if (k < 1) {
          raf = requestAnimationFrame(tick);
        } else {
          el.classList.remove("is-sweeping");
          sweeping.current = false;
        }
      };

      raf = requestAnimationFrame(tick);
    };

    /* 1) footer ke end me wordmark aate hi sweep */
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio >= 0.3) {
          if (!inView) {
            inView = true;
            sweep();
          }
        } else if (entry.intersectionRatio === 0) {
          inView = false; // poora bahar gaya, agli baar phir chalegi
        }
      },
      { threshold: [0, 0.3] }
    );
    io.observe(el);

    /* 2) upar scroll karne par bhi sweep */
    const onScroll = () => {
      const y = window.scrollY;
      const delta = y - lastY;
      lastY = y;

      if (delta > 0) {
        // neeche scroll hua, counter zero
        upAcc = 0;
        return;
      }
      if (delta === 0) return;

      upAcc += -delta; // upar jitna hila, jodo
      if (upAcc < 20) return; // kam se kam 20px upar scroll hona chahiye
      upAcc = 0;

      const r = el.getBoundingClientRect();
      // sweep only when the wordmark is visible on screen
      if (r.top < window.innerHeight && r.bottom > 0) sweep();
    };

    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <footer
      className="theme-fixed relative mt-[30px] w-full overflow-x-clip px-2 pb-2 font-['Manrope',sans-serif] text-white sm:px-4 sm:pb-4 lg:px-6 lg:pb-6"
      itemScope
      itemType="https://schema.org/Organization"
    >
      <meta itemProp="name" content="Rodez Web Technologies" />
      <meta itemProp="email" content="info@rodezweb.com" />
      <meta itemProp="telephone" content="+91-81498 45323" />

      <div className="mx-auto w-full max-w-[1640px] overflow-hidden rounded-2xl bg-[#071A31] ring-1 ring-white/10 sm:rounded-3xl">

        {/* Main footer content */}
        <div className="mx-auto w-full max-w-[1400px] px-4 py-10 sm:px-6 sm:py-12 md:px-8 lg:px-10 lg:py-16 xl:px-12">

          {/* Top section */}
          <div className="grid min-w-0 grid-cols-1 gap-10 sm:gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.5fr)] lg:gap-12 xl:gap-16">

            {/* Left section */}
            <div className="flex min-w-0 flex-col justify-between gap-10">

              {/* Heading */}
              <div>
                <h2 className="text-[clamp(2rem,6vw,3.4rem)] font-medium leading-[1.12] tracking-tight">
                  Got a{" "}
                  <span className="font-extrabold">PROJECT</span>
                  <br />
                  <span className="font-extrabold">IN MIND?</span>
                </h2>

                <a
                  href="/contact"
                  aria-label="Contact Rodez Web Technologies about your project"
                  className="mt-7 inline-flex rounded-full border border-white/70 px-7 py-3 text-sm font-medium text-white transition duration-300 hover:bg-white hover:text-black sm:text-base"
                >
                  Let's Talk
                </a>
              </div>

              {/* Company details */}
              <div className="mt-2 w-full max-w-sm">
                <p className="text-sm leading-relaxed text-slate-400 sm:text-base">
                  We design, build and grow digital products that help
                  businesses stand out and scale.
                </p>

                <div className="mt-6 grid grid-cols-3 gap-3 sm:gap-4">
                  {[
                    ["300+", "Projects"],
                    ["100+", "Clients"],
                    ["10+", "Years"],
                  ].map(([n, l]) => (
                    <div
                      key={l}
                      className="border-l border-[#e8552d] pl-2 sm:pl-3"
                    >
                      <p className="text-xl font-semibold text-white sm:text-2xl">
                        {n}
                      </p>
                      <p className="text-[11px] text-slate-400 sm:text-xs">
                        {l}
                      </p>
                    </div>
                  ))}
                </div>

                <p className="mt-6 flex items-center gap-2 text-xs text-slate-400 sm:text-sm">
                  <span className="h-2 w-2 shrink-0 animate-pulse rounded-full bg-green-500" />
                  Mon–Fri · 10 AM – 7 PM IST
                </p>
              </div>

              {/* Logo */}
              <a
                href="/"
                aria-label="Rodez Web Technologies home"
                className="inline-flex w-fit max-w-full items-center gap-2 sm:gap-3"
              >
                <img
                  src="/images/rodezlogo.png"
                  alt="Rodez Web Technologies"
                  className="h-9 w-auto object-contain sm:h-11"
                />

                <span className="text-sm font-semibold tracking-wide text-white sm:text-lg">
                  Rodezweb{" "}
                  <span className="text-[#e8552d]">Technologies</span>
                </span>
              </a>
            </div>

            {/* Right section */}
            <div className="grid min-w-0 grid-cols-1 gap-9 sm:grid-cols-2 sm:gap-8 lg:grid-cols-3 lg:gap-7">

              {/* Quick links + Landing Pages */}
              <div className="min-w-0">
                <nav aria-label="Quick footer navigation">
                  <ColumnTitle>Quick link</ColumnTitle>

                  <ul className="mt-4 flex flex-col gap-3 text-sm text-slate-400 sm:text-[15px]">
                    {links.map((l) =>
                      l.caret ? (
                        <li key={l.label}>
                          <div className="flex items-center gap-1">
                            <a
                              href={l.href}
                              className="transition hover:text-white"
                            >
                              {l.label.replace(" +", "")}
                            </a>

                            <button
                              type="button"
                              onClick={() =>
                                setServicesOpen((v) => !v)
                              }
                              aria-expanded={servicesOpen}
                              aria-controls="footer-services"
                              aria-label={
                                servicesOpen
                                  ? "Hide service pages"
                                  : "Show service pages"
                              }
                              className="rounded p-1 transition hover:text-white"
                            >
                              <span
                                className={`block transition-transform duration-300 ${
                                  servicesOpen ? "rotate-180" : ""
                                }`}
                              >
                                <Caret />
                              </span>
                            </button>
                          </div>

                          <div
                            id="footer-services"
                            inert={!servicesOpen}
                            className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                              servicesOpen
                                ? "grid-rows-[1fr] opacity-100"
                                : "grid-rows-[0fr] opacity-0"
                            }`}
                          >
                            <ul className="flex flex-col gap-2 overflow-hidden pt-2">
                              {serviceLinks.map((s) => (
                                <li key={s.href}>
                                  <a
                                    href={s.href}
                                    className="flex items-start border-l border-white/15 py-1 pl-3 text-xs leading-relaxed transition hover:border-[#f5431f] hover:text-white sm:text-sm"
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
                          <a
                            href={l.href}
                            className="transition hover:text-white"
                          >
                            {l.label}
                          </a>
                        </li>
                      )
                    )}
                  </ul>
                </nav>

                {/* NEW: Landing Pages below Quick Links */}
                <nav
                  aria-label="Landing pages navigation"
                  className="mt-9 border-t border-white/10 pt-6"
                >
                  <ColumnTitle>Landing Pages</ColumnTitle>

                  <ul className="mt-4 flex flex-col gap-3 text-sm text-slate-400 sm:text-[15px]">
                    {landingPages.map((item) => (
                      <li key={item.href}>
                        <a
                          href={item.href}
                          className="transition duration-300 hover:text-[#f05a2d]"
                        >
                          {item.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>
              </div>

              {/* Office columns */}
              <section
                aria-label="Rodez Web Technologies office locations"
                className="contents"
              >
                <div className="flex min-w-0 flex-col gap-7">
                  <ColumnTitle>Our Offices</ColumnTitle>

                  {offices.slice(0, 3).map((o) => (
                    <Office key={o.title} {...o} />
                  ))}
                </div>

                <div className="flex min-w-0 flex-col gap-7 lg:pt-[46px]">
                  {offices.slice(3).map((o) => (
                    <Office key={o.title} {...o} />
                  ))}

                  <Office {...international} />
                </div>
              </section>
            </div>
          </div>

          {/* Divider */}
          <div className="mt-10 h-px w-full bg-white/10 sm:mt-14" />

          {/* Contact and social section */}
          <div className="mt-8 flex min-w-0 flex-col gap-7 md:flex-row md:items-end md:justify-between lg:gap-10">

            {/* Contact */}
            <div className="min-w-0">
              <p className="text-base font-semibold sm:text-lg">
                Contact Us
              </p>

              <div className="mt-3 flex min-w-0 flex-col gap-2 sm:flex-row sm:flex-wrap">
                <a
                  href="mailto:info@rodezweb.com"
                  className="w-full max-w-full break-all rounded-lg border border-white/15 px-3 py-3 text-xs text-slate-400 transition hover:border-white hover:bg-white/10 hover:text-white sm:w-auto sm:break-normal sm:text-sm"
                >
                  <span className="font-bold">Email:</span>{" "}
                  info@rodezweb.com
                </a>

                <a
                  href="tel:+918149845323"
                  className="w-full max-w-full rounded-lg border border-white/15 px-3 py-3 text-xs text-slate-400 transition hover:border-white hover:bg-white/10 hover:text-white sm:w-auto sm:text-sm"
                >
                  <span className="font-bold">Phone No.:</span>{" "}
                  +91-81498 45323
                </a>
              </div>
            </div>

            {/* Social media */}
            <div className="w-full min-w-0 md:w-auto md:text-right">
              <p className="text-sm font-semibold">
                Join us on social
              </p>

              <ul
                className="mt-3 flex flex-wrap gap-2 md:justify-end"
                aria-label="Follow Rodez Web Technologies on social media"
              >
                {socials.map((s) => (
                  <li key={s.name}>
                    <a
                      href={s.href}
                      aria-label={`Visit Rodez Web Technologies on ${s.name} (${s.handle})`}
                      title={`${s.name} ${s.handle}`}
                      rel={
                        s.href.startsWith("http")
                          ? "noopener noreferrer"
                          : undefined
                      }
                      target={
                        s.href.startsWith("http")
                          ? "_blank"
                          : undefined
                      }
                      className="group flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 transition duration-300 hover:-translate-y-1 hover:border-white hover:bg-white/10 sm:h-12 sm:w-12"
                    >
                      <img
                        src={s.img}
                        alt=""
                        aria-hidden="true"
                        width="24"
                        height="24"
                        className="h-5 w-5 object-contain opacity-85 transition group-hover:opacity-100 sm:h-6 sm:w-6"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom animated brand wordmark */}
        <div
          ref={wordmarkRef}
          aria-hidden="true"
          className="footer-wordmark relative mt-2 w-full select-none overflow-hidden sm:mt-3"
          onMouseMove={(e) => {
            if (sweeping.current) return; // don't fight the sweep

            const r = e.currentTarget.getBoundingClientRect();

            if (r.width > 0) {
              e.currentTarget.style.setProperty(
                "--fx",
                `${((e.clientX - r.left) / r.width) * 100}%`
              );
            }
          }}
        >
          <svg
            viewBox="0 0 1000 190"
            preserveAspectRatio="none"
            className="block h-auto w-full translate-y-[10%]"
          >
            <defs>
              <linearGradient
                id="fw-fade"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop
                  offset="0%"
                  stopColor="#ffffff"
                  stopOpacity="0.22"
                />
                <stop
                  offset="100%"
                  stopColor="#ffffff"
                  stopOpacity="0.02"
                />
              </linearGradient>
            </defs>

            <text
              x="500"
              y="148"
              textAnchor="middle"
              textLength="1000"
              lengthAdjust="spacingAndGlyphs"
              fontSize="215"
              fontWeight="800"
              letterSpacing="-4"
              fill="url(#fw-fade)"
              style={{ fontFamily: "Manrope, sans-serif" }}
            >
              Rodezweb
            </text>
          </svg>

          {/* Orange glow: follows the mouse on hover, sweeps left -> right when the footer end appears and on scroll up */}
          <span className="footer-wordmark-glow pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500">
            <svg
              viewBox="0 0 1000 190"
              preserveAspectRatio="none"
              className="block h-auto w-full translate-y-[10%]"
            >
              <text
                x="500"
                y="148"
                textAnchor="middle"
                textLength="1000"
                lengthAdjust="spacingAndGlyphs"
                fontSize="215"
                fontWeight="800"
                letterSpacing="-4"
                fill="#f5431f"
                style={{ fontFamily: "Manrope, sans-serif" }}
              >
                Rodezweb
              </text>
            </svg>
          </span>

          <style>{`
            .footer-wordmark-glow {
              -webkit-mask-image: radial-gradient(
                220px circle at var(--fx, 50%) 45%,
                #000,
                transparent 70%
              );
              mask-image: radial-gradient(
                220px circle at var(--fx, 50%) 45%,
                #000,
                transparent 70%
              );
            }

            .footer-wordmark:hover .footer-wordmark-glow,
            .footer-wordmark.is-sweeping .footer-wordmark-glow {
              opacity: 1;
            }

            @media (hover: none) {
              .footer-wordmark:not(.is-sweeping) .footer-wordmark-glow {
                display: none;
              }
            }
          `}</style>
        </div>
      </div>
    </footer>
  );
}
import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import SearchModal from "./SearchModal";

const links = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services", dropdown: true },
  { label: "Blog", href: "/blog" },
  { label: "Careers", href: "/careers" },
  { label: "Contact", href: "/contact" },
];

const services = [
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

const MoonIcon = () => (
  <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor">
    <path d="M21 12.79A9 9 0 1 1 11.21 3a7 7 0 0 0 9.79 9.79z" />
  </svg>
);

const SunIcon = () => (
  <svg
    viewBox="0 0 24 24"
    className="h-6 w-6"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
  >
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
  </svg>
);

const SearchIcon = () => (
  <svg
    viewBox="0 0 24 24"
    className="h-6 w-6"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    strokeLinecap="round"
  >
    <circle cx="11" cy="11" r="7.5" />
    <path d="M21 21l-4.5-4.5" />
  </svg>
);

const mobileUnderline = "border-b-2 border-[#e8552d] pb-1";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  // The link of the page being viewed is orange and underlined.
  // Sub-pages count too: /blog/my-post marks Blog, /services/... marks Services.
  const { pathname } = useLocation();
  const path = pathname.replace(/\/+$/, "") || "/";
  const isActive = (href) =>
    path === href || (href !== "/" && path.startsWith(`${href}/`));

  // dark = true  -> dark mode (default)
  // dark = false -> bright mode
  const [dark, setDark] = useState(() => {
    try {
      return localStorage.getItem("theme") !== "light";
    } catch {
      return true;
    }
  });

  // Adds/removes the "light" class on <html> and remembers the choice
  useEffect(() => {
    document.documentElement.classList.toggle("light", !dark);
    try {
      localStorage.setItem("theme", dark ? "dark" : "light");
    } catch {
      /* ignore */
    }
  }, [dark]);

  const closeAll = () => {
    setOpen(false);
    setServicesOpen(false);
  };

  // Search panel: open with the icon, Ctrl/⌘ + K, or "/" (when not typing)
  const [searchOpen, setSearchOpen] = useState(false);
  useEffect(() => {
    const onKey = (e) => {
      const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName) || e.target.isContentEditable;
      if ((e.key === "k" || e.key === "K") && (e.ctrlKey || e.metaKey)) {
        e.preventDefault();
        setSearchOpen((v) => !v);
      } else if (e.key === "/" && !typing) {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const iconBtn =
    "rounded-full p-2 text-[#d4d4d4] transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#e8552d]";

  return (
    <header className="relative z-50 w-full px-3 pt-3 font-['Plus_Jakarta_Sans',sans-serif] sm:px-5 sm:pt-4">
      {/* Floating pill bar. "theme-fixed" keeps it dark in both themes */}
      <div className="theme-fixed relative mx-auto w-full max-w-[1400px]">
        <nav className="flex h-[64px] items-center justify-between gap-4 rounded-full bg-[#0d0b0d] pl-5 pr-2 ring-1 ring-white/10 shadow-[0_10px_30px_rgba(0,0,0,0.25)] sm:pl-7 lg:h-[76px] lg:pl-9">

          {/* Logo */}
          <Link to="/" className="flex shrink-0 items-center" onClick={closeAll}>
            <img
              src="/images/rodezlogo.png"
              alt="Rodex Web Technologies"
              className="h-9 w-auto object-contain lg:h-10"
            />
          </Link>

          {/* Desktop Navigation (centered) */}
          <ul className="hidden flex-1 items-center justify-center gap-x-6 lg:flex xl:gap-x-10">
            {links.map((link) => (
              <li
                key={link.label}
                className="relative"
                onMouseEnter={() => {
                  if (link.dropdown) setServicesOpen(true);
                }}
                onMouseLeave={() => {
                  if (link.dropdown) setServicesOpen(false);
                }}
              >
                <Link
                  to={link.href}
                  aria-current={isActive(link.href) ? "page" : undefined}
                  className={`relative flex items-center gap-1 whitespace-nowrap py-1.5 text-[15px] font-medium transition-colors hover:text-[#e8552d] xl:text-[16px] ${
                    isActive(link.href) ? "text-[#e8552d]" : "text-white"
                  }`}
                >
                  {link.label}
                  {link.dropdown && (
                    <span className="text-[20px] leading-none">+</span>
                  )}
                  {/* Underline: grows from the left on the current page */}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 bottom-0 h-[2px] origin-left rounded-full bg-[#e8552d] transition-transform duration-300 ease-out motion-reduce:transition-none ${
                      isActive(link.href) ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                </Link>

                {/* Services Dropdown (pt bridges the gap so hover isn't lost) */}
                {link.dropdown && servicesOpen && (
                  <div className="absolute left-1/2 top-full w-64 -translate-x-1/2 pt-6">
                    <ul className="rounded-2xl bg-[#0d0d0b] py-2 shadow-xl ring-1 ring-white/10">
                      {services.map((service) => (
                        <li key={service.label}>
                          <Link
                            to={service.href}
                            className={`block px-5 py-3 text-sm transition-colors hover:bg-white/5 hover:text-[#e8552d] ${
                              path === service.href ? "text-[#e8552d]" : "text-white"
                            }`}
                            onClick={() => setServicesOpen(false)}
                          >
                            {service.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </li>
            ))}
          </ul>

          {/* Right side: icons + CTA */}
          <div className="flex shrink-0 items-center gap-1 sm:gap-2">
            {/* Theme toggle: moon -> go dark, sun -> go bright */}
            <button
              type="button"
              onClick={() => setDark((value) => !value)}
              className={iconBtn}
              aria-label={dark ? "Switch to bright mode" : "Switch to dark mode"}
              title={dark ? "Bright mode" : "Dark mode"}
            >
              {dark ? <SunIcon /> : <MoonIcon />}
            </button>

            <button
              type="button"
              onClick={() => {
                closeAll();
                setSearchOpen(true);
              }}
              className={iconBtn}
              aria-label="Search the website"
              aria-haspopup="dialog"
              title="Search (Ctrl + K)"
            >
              <SearchIcon />
            </button>

            {/* Mobile Menu Button */}
            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              className={`${iconBtn} lg:hidden`}
              aria-label="Toggle menu"
              aria-expanded={open}
            >
              <svg
                viewBox="0 0 24 24"
                className="h-7 w-7"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              >
                {open ? (
                  <path d="M6 6l12 12M18 6L6 18" />
                ) : (
                  <path d="M4 7h16M4 12h16M4 17h16" />
                )}
              </svg>
            </button>

            {/* CTA pill */}
            <Link
              to="/contact"
              onClick={closeAll}
              className="ml-1 hidden h-[48px] items-center whitespace-nowrap rounded-full bg-[#e8552d] px-6 text-[15px] font-semibold text-white transition-colors hover:bg-[#d4471f] sm:inline-flex lg:hidden lg:h-[60px] lg:px-8 lg:text-[16px] xl:inline-flex"
            >
              Get a Free Quote
            </Link>
          </div>
        </nav>

        {/* Mobile Navigation (drops down below the pill) */}
        <div
          className={`absolute left-0 right-0 top-full mt-2 overflow-hidden rounded-3xl bg-[#0d0d0b] shadow-xl transition-all duration-300 lg:hidden ${
            open ? "max-h-[640px] ring-1 ring-white/10" : "max-h-0"
          }`}
        >
          <ul className="flex flex-col px-6 py-4">
            {links.map((link) => (
              <li key={link.label}>
                {link.dropdown ? (
                  <>
                    <button
                      type="button"
                      onClick={() => setServicesOpen((value) => !value)}
                      className={`flex w-full items-center justify-between py-3 text-left text-lg ${
                        isActive(link.href) ? "text-[#e8552d]" : "text-white"
                      }`}
                      aria-expanded={servicesOpen}
                    >
                      <span className={isActive(link.href) ? mobileUnderline : undefined}>{link.label}</span>
                      <span className="text-2xl leading-none">
                        {servicesOpen ? "−" : "+"}
                      </span>
                    </button>

                    {servicesOpen && (
                      <ul className="mb-2 ml-3 border-l border-white/15 pl-4">
                        {services.map((service) => (
                          <li key={service.label}>
                            <Link
                              to={service.href}
                              className={`block py-2 text-sm transition-colors hover:text-[#e8552d] ${
                                path === service.href ? "text-[#e8552d]" : "text-[#d4d4d4]"
                              }`}
                              onClick={closeAll}
                            >
                              {service.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </>
                ) : (
                  <Link
                    to={link.href}
                    aria-current={isActive(link.href) ? "page" : undefined}
                    className={`block py-3 text-lg transition-colors hover:text-[#e8552d] ${
                      isActive(link.href) ? "text-[#e8552d]" : "text-white"
                    }`}
                    onClick={closeAll}
                  >
                    <span className={isActive(link.href) ? mobileUnderline : undefined}>{link.label}</span>
                  </Link>
                )}
              </li>
            ))}

            {/* CTA inside the menu on small phones, where the pill has no room */}
            <li className="pt-3 sm:hidden">
              <Link
                to="/contact"
                onClick={closeAll}
                className="flex h-[48px] items-center justify-center rounded-full bg-[#e8552d] text-[15px] font-semibold text-white"
              >
                Get a Free Quote
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
    </header>
  );
};

export default Navbar;

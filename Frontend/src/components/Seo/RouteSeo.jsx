import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/*
  Per-page SEO: title, description, canonical URL, Open Graph and Twitter tags.
  Rendered once in App.jsx; it updates <head> whenever the route changes.
  To change a page's search snippet, edit its entry in PAGES below.
*/

export const SITE_URL = "https://rodezweb.com";
const SITE_NAME = "Rodez Web Technologies";
const DEFAULT_IMAGE = "/images/heroimg.png";

const PAGES = {
  "/": {
    title: "Rodez Web Technologies | Web Development & Digital Marketing Agency",
    description:
      "Full-service digital agency for web development, app development, Shopify, WordPress, SEO and digital marketing. We help businesses attract customers, generate leads and grow online.",
  },
  "/about": {
    title: "About Us | Rodez Web Technologies",
    description:
      "Since 2016, Rodez Web Technologies has helped businesses grow online with strategic web design, development, branding and digital marketing. Meet the team and our story.",
  },
  "/contact": {
    title: "Contact Us | Get a Free Consultation | Rodez Web Technologies",
    description:
      "Have a project in mind? Contact Rodez Web Technologies for websites, apps, eCommerce and digital marketing. Call +91 81498 45323 or email info@rodezweb.com.",
  },
  "/services": {
    title: "Our Services | Web, App & Digital Marketing | Rodez Web Technologies",
    description:
      "Explore our digital services: website development, mobile app development, Shopify and WordPress stores, SEO and performance digital marketing that help your business grow online.",
  },
  "/services/web-development": {
    title: "Web Development Services | Custom Websites That Grow Your Business",
    description:
      "High-performing, SEO-friendly websites that attract visitors, build trust and generate leads. Custom web design and development by Rodez Web Technologies.",
  },
  "/services/app-development": {
    title: "Mobile App Development Services | iOS & Android Apps | Rodez Web",
    description:
      "Custom iOS and Android app development, from idea and UI/UX design to launch and support. Build an app your customers love with Rodez Web Technologies.",
  },
  "/services/digital-marketing": {
    title: "Digital Marketing Services | SEO, Ads & Social Media | Rodez Web",
    description:
      "Data-driven digital marketing: SEO, Google and Meta ads, social media and content that drive growth, not just traffic. Get more qualified leads with Rodez Web Technologies.",
  },
  "/services/wordpress-development": {
    title: "WordPress Development Services | Custom WordPress Websites | Rodez Web",
    description:
      "Fast, secure and easy-to-manage WordPress websites and WooCommerce stores built for business growth by Rodez Web Technologies.",
  },
  "/services/shopify-development": {
    title: "Shopify Development Services | Shopify Store Design | Rodez Web",
    description:
      "Shopify stores built to sell, scale and succeed. Custom Shopify design, development, apps and conversion optimisation by Rodez Web Technologies.",
  },
  "/careers": {
    title: "Careers | Jobs at Rodez Web Technologies",
    description:
      "Explore open jobs at Rodez Web Technologies in web development, app development, design and digital marketing. Apply online and grow your career with us.",
  },
  "/blog": {
    title: "Blog | Web, SEO & Digital Marketing Insights | Rodez Web Technologies",
    description:
      "Practical guides and insights on web development, SEO, eCommerce and digital marketing from the Rodez Web Technologies team.",
  },
};

const NOINDEX = ["/admin"];

function upsertMeta(attr, key, content) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function upsertCanonical(href) {
  let el = document.head.querySelector('link[rel="canonical"]');
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", "canonical");
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
}

export default function RouteSeo() {
  const { pathname } = useLocation();

  useEffect(() => {
    const path = pathname.length > 1 ? pathname.replace(/\/+$/, "") : "/";
    // Blog posts set their own title once loaded (see BlogPost.jsx)
    const page = PAGES[path] || (path.startsWith("/blog/") ? PAGES["/blog"] : path.startsWith("/careers/") ? PAGES["/careers"] : PAGES["/"]);
    const url = `${SITE_URL}${path === "/" ? "/" : path}`;
    const image = `${SITE_URL}${DEFAULT_IMAGE}`;
    const hidden = NOINDEX.some((p) => path.startsWith(p));

    document.title = page.title;
    upsertMeta("name", "description", page.description);
    upsertMeta("name", "robots", hidden ? "noindex, nofollow" : "index, follow");
    upsertCanonical(url);

    upsertMeta("property", "og:type", "website");
    upsertMeta("property", "og:site_name", SITE_NAME);
    upsertMeta("property", "og:title", page.title);
    upsertMeta("property", "og:description", page.description);
    upsertMeta("property", "og:url", url);
    upsertMeta("property", "og:image", image);

    upsertMeta("name", "twitter:card", "summary_large_image");
    upsertMeta("name", "twitter:title", page.title);
    upsertMeta("name", "twitter:description", page.description);
    upsertMeta("name", "twitter:image", image);
  }, [pathname]);

  return null;
}

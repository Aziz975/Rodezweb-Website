import { useRef } from "react";
import { FiArrowUpRight, FiPlay } from "react-icons/fi";
import { FaAmazon, FaGoogle, FaShopify } from "react-icons/fa";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { HeroBackground, HeroBadge, HeroButton } from "../../HeroTheme";

const heroImage = ""; // add your 3D Shopify bag image path

const platforms = [
  { icon: FaShopify, name: "Shopify", className: "text-[#95bf47]" },
  { icon: FaGoogle, name: "Google", className: "text-[#4285f4]" },
  { icon: FaAmazon, name: "Amazon", className: "" },
];

export default function ShopifyHero() {
  const reduce = useReducedMotion();
  const boxRef = useRef(null);

  // The logo tile tilts towards the pointer
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const rotateY = useSpring(useTransform(px, [-0.5, 0.5], [-14, 14]), { stiffness: 150, damping: 15 });
  const rotateX = useSpring(useTransform(py, [-0.5, 0.5], [12, -12]), { stiffness: 150, damping: 15 });

  const onMove = (e) => {
    if (reduce) return;
    const r = boxRef.current.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width - 0.5);
    py.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onLeave = () => {
    px.set(0);
    py.set(0);
  };

  return (
    <section className="relative overflow-hidden bg-[#1a1a1a] light:bg-white flex min-h-svh items-center px-6 pb-14 pt-[calc(var(--nav-h)+2rem)] lg:px-10">
      <HeroBackground />

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-12 md:grid-cols-2 lg:gap-16">
        <div>
          <HeroBadge>eCommerce Solutions</HeroBadge>
          <h1 className="rw-up mt-6 text-5xl font-extrabold leading-[1.05] md:text-6xl lg:text-7xl" style={{ animationDelay: ".1s" }}>
            Shopify <span className="rw-grad-text">Development</span>
          </h1>
          <p style={{ animationDelay: ".15s" }} className="rw-up rw-subheading mt-5 text-white/80 light:text-[#333333]">Shopify Stores Built To Sell, Scale &amp; Succeed.</p>
          <p style={{ animationDelay: ".2s" }} className="rw-up rw-lead mt-5 max-w-xl text-white/60 light:text-[#555555]">
            From startup brands to growing eCommerce businesses, we build high-converting
            Shopify stores designed to drive sustainable growth.
          </p>
          <div style={{ animationDelay: ".3s" }} className="rw-up mt-9 flex flex-wrap items-center gap-5">
            <HeroButton to="/contact">
              Book A Discovery Call <FiArrowUpRight />
            </HeroButton>
            <HeroButton to="#shopify-work" ghost>
              <FiPlay /> View Our Work
            </HeroButton>
            <div className="flex gap-3 text-3xl">
              {platforms.map(({ icon: Icon, name, className }, i) => (
                <span
                  key={name}
                  title={name}
                  className="sp-platform flex h-12 w-12 items-center justify-center rounded-xl"
                  style={{ animationDelay: `${0.6 + i * 0.12}s` }}
                >
                  <Icon className={className} aria-label={name} />
                </span>
              ))}
            </div>
          </div>
        </div>

        {heroImage ? (
          <img src={heroImage} alt="Shopify store features" className="sp-float mx-auto w-full max-w-lg" />
        ) : (
          <motion.div
            initial={reduce ? false : { opacity: 0, scale: 0.8, rotate: -6 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto"
            style={{ perspective: 900 }}
          >
            <div className="sp-float">
              <motion.div
                ref={boxRef}
                onMouseMove={onMove}
                onMouseLeave={onLeave}
                style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
                className="sp-logo-tile relative flex h-64 w-64 items-center justify-center rounded-[2.5rem] border border-white/10 light:border-[#e5e5e5] bg-white/5 light:bg-white lg:h-[420px] lg:w-[420px] shadow-[0_0_80px_rgba(240,90,45,.35)]"
              >
                {/* slowly turning glow ring behind the logo */}
                <span aria-hidden="true" className="sp-ring pointer-events-none absolute inset-[12%] rounded-full" />
                <FaShopify
                  className="relative text-9xl text-[#f05a2d] drop-shadow-[0_18px_30px_rgba(240,90,45,.45)] lg:text-[220px]"
                  style={{ transform: "translateZ(60px)" }}
                />
              </motion.div>
            </div>
            {/* small orbiting dots */}
            <span aria-hidden="true" className="sp-orbit pointer-events-none absolute inset-0">
              <i className="absolute left-1/2 top-0 h-3 w-3 -translate-x-1/2 rounded-full bg-[#f05a2d] shadow-[0_0_14px_#f05a2d]" />
              <i className="absolute bottom-[6%] left-[6%] h-2 w-2 rounded-full bg-[#95bf47] shadow-[0_0_12px_#95bf47]" />
            </span>
          </motion.div>
        )}
      </div>
    </section>
  );
}

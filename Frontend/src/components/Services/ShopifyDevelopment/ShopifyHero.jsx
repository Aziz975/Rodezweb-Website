import { FiArrowUpRight } from "react-icons/fi";
import { FaAmazon, FaGoogle, FaShopify } from "react-icons/fa";
import { HeroBackground, HeroBadge, HeroButton } from "../../HeroTheme";

const heroImage = ""; // add your 3D Shopify bag image path

export default function ShopifyHero() {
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
            <div className="flex gap-5 text-3xl">
              <FaShopify className="text-[#95bf47]" />
              <FaGoogle className="text-[#4285f4]" />
              <FaAmazon />
            </div>
          </div>
        </div>

        {heroImage ? (
          <img src={heroImage} alt="Shopify store features" className="mx-auto w-full max-w-lg" />
        ) : (
          <div className="mx-auto flex h-64 w-64 items-center justify-center rounded-[2.5rem] border border-white/10 light:border-[#e5e5e5] bg-white/5 light:bg-white lg:h-[420px] lg:w-[420px] shadow-[0_0_80px_rgba(240,90,45,.35)]">
            <FaShopify className="text-9xl text-[#f05a2d] lg:text-[220px]" />
          </div>
        )}
      </div>
    </section>
  );
}

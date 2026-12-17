import { FiArrowUpRight } from "react-icons/fi";
import { FaAmazon, FaGoogle, FaShopify } from "react-icons/fa";

const heroImage = ""; // add your 3D Shopify bag image path

export default function ShopifyHero() {
  return (
    <section className="relative overflow-hidden flex min-h-svh items-center px-6 pb-14 pt-[calc(var(--nav-h)+2rem)] lg:px-10">
      {/* grid lines and orange glow */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.04)_1px,transparent_1px)] light:bg-[linear-gradient(rgba(0,0,0,.05)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,.05)_1px,transparent_1px)] bg-[size:40px_40px]" />
      <div className="absolute -top-20 right-10 h-72 w-72 rounded-full lg:h-[460px] lg:w-[460px] bg-[#f05a2d]/25 blur-[100px]" />

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-12 md:grid-cols-2 lg:gap-16">
        <div>
          <h1 className="rw-display">Shopify Development</h1>
          <p className="rw-subheading mt-5 text-white/80 light:text-[#333333]">Shopify Stores Built To Sell, Scale &amp; Succeed.</p>
          <p className="rw-lead mt-5 max-w-xl text-white/60 light:text-[#555555]">
            From startup brands to growing eCommerce businesses, we build high-converting
            Shopify stores designed to drive sustainable growth.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-5">
            <a href="/contact" className="inline-flex items-center gap-2 rounded-lg bg-[#f05a2d] px-7 py-4 text-base font-bold text-white hover:bg-[#d94a1f]">
              Book A Discovery Call <FiArrowUpRight />
            </a>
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

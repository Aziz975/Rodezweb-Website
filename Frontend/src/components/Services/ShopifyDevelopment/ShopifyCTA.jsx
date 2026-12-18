import { FiArrowRight, FiCheck } from "react-icons/fi";
import { Reveal } from "./shopifyMotion";

export default function ShopifyCTA() {
  return (
    <section className="bg-[#141414] light:bg-white flex min-h-svh items-center px-6 py-16 lg:px-10 lg:py-12">
      <Reveal y={60} scale={0.94} className="w-full">
        <div className="sp-cta theme-fixed relative mx-auto flex w-full max-w-7xl flex-col items-center justify-center gap-10 overflow-hidden rounded-3xl text-center text-white lg:min-h-[60svh] bg-gradient-to-r from-[#d94a1f] to-[#f26a3d] px-6 py-14 sm:p-14">
          {/* soft drifting light spots */}
          <span aria-hidden="true" className="sp-spot pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-white/15 blur-3xl" />
          <span aria-hidden="true" className="sp-spot sp-spot-2 pointer-events-none absolute -bottom-28 -right-20 h-80 w-80 rounded-full bg-[#ffb38f]/30 blur-3xl" />

          <div className="relative">
            <Reveal as="h2" delay={0.15} y={30} className="rw-heading">Ready To Turn Visitors Into Customers?</Reveal>
            <ul className="rw-lead mt-6 flex flex-wrap justify-center gap-x-8 gap-y-3 text-white/90">
              {["Free Shopify audit", "No lock-in contracts", "Dedicated team"].map((t, i) => (
                <Reveal as="li" key={t} delay={0.3 + i * 0.1} y={16} className="flex items-center gap-1.5">
                  <FiCheck />{t}
                </Reveal>
              ))}
            </ul>
          </div>
          <Reveal delay={0.5} y={20} className="relative flex flex-wrap justify-center gap-4">
            <a href="/contact" className="sp-btn sp-btn-main group inline-flex items-center gap-2 overflow-hidden rounded-lg bg-white px-7 py-4 text-base font-bold text-neutral-900">
              Get My Free Audit <FiArrowRight className="transition-transform duration-300 group-hover:translate-x-1.5" />
            </a>
            <a href="/contact" className="sp-btn rounded-lg border border-white/50 px-7 py-4 text-base font-bold hover:border-white hover:bg-white/10">
              Talk to an Expert
            </a>
          </Reveal>
        </div>
      </Reveal>
    </section>
  );
}

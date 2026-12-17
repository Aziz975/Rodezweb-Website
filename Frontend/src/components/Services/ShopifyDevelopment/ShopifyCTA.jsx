import { FiArrowRight, FiCheck } from "react-icons/fi";

export default function ShopifyCTA() {
  return (
    <section className="bg-[#141414] light:bg-white flex min-h-svh items-center px-6 py-16 lg:px-10 lg:py-12">
      <div className="theme-fixed mx-auto flex w-full max-w-7xl flex-col items-center justify-center gap-10 rounded-3xl text-center text-white lg:min-h-[60svh] bg-gradient-to-r from-[#d94a1f] to-[#f26a3d] px-6 py-14 sm:p-14">
        <div>
          <h2 className="rw-heading">Ready To Turn Visitors Into Customers?</h2>
          <ul className="rw-lead mt-6 flex flex-wrap justify-center gap-x-8 gap-y-3 text-white/90">
            {["Free Shopify audit", "No lock-in contracts", "Dedicated team"].map((t) => (
              <li key={t} className="flex items-center gap-1.5"><FiCheck />{t}</li>
            ))}
          </ul>
        </div>
        <div className="flex flex-wrap justify-center gap-4">
          <a href="/contact" className="inline-flex items-center gap-2 rounded-lg bg-white px-7 py-4 text-base font-bold text-neutral-900">
            Get My Free Audit <FiArrowRight />
          </a>
          <a href="/contact" className="rounded-lg border border-white/50 px-7 py-4 text-base font-bold hover:bg-white/10">
            Talk to an Expert
          </a>
        </div>
      </div>
    </section>
  );
}

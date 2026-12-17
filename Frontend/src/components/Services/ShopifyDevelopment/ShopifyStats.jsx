import { FiCheck } from "react-icons/fi";

// Replace with real, verified numbers before publishing.
const stats = [
  { value: "+240%", label: "Organic sales", color: "text-[#f05a2d]" },
  { value: "3.2x", label: "Average order value", color: "text-sky-400 light:text-sky-600" },
  { value: "99%", label: "Customer retention", color: "text-sky-400 light:text-sky-600" },
  { value: "-38%", label: "Cart abandonment", color: "text-emerald-400 light:text-emerald-600" },
];
const points = ["Increase conversions", "Reduce cart abandonment", "Build customer loyalty", "Support long-term growth"];

export default function ShopifyStats() {
  return (
    <section className="bg-[#1b1b1b] light:bg-[#f4f4f4] flex min-h-svh items-center px-6 py-16 lg:px-10 lg:py-12">
      <div className="mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <h2 className="rw-heading">Traffic Means Nothing If Your Store Doesn’t Convert</h2>
          <div className="mt-8 grid grid-cols-2 gap-4">
            {stats.map((s) => (
              <div key={s.label} className="rounded-xl border border-white/10 light:border-[#e5e5e5] bg-white/5 p-5 light:bg-white light:shadow-sm lg:p-7">
                <p className={`text-3xl font-bold sm:text-4xl lg:text-5xl ${s.color}`}>{s.value}</p>
                <p className="rw-text mt-2 text-white/60 light:text-[#555555]">{s.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div>
          <span className="rounded-full bg-[#f05a2d]/15 rw-eyebrow inline-block px-4 py-1.5 text-[#f05a2d]">CONVERSION FOCUSED</span>
          <h2 className="mt-4 rw-heading">We Don’t Just Build Shopify Stores. We Build Revenue Engines.</h2>
          <p className="rw-lead mt-5 text-white/60 light:text-[#555555]">
            From custom design to smooth checkout, we build high-converting Shopify stores designed to grow your sales.
          </p>
          <ul className="rw-text mt-7 grid gap-3 text-white/70 light:text-[#444444] sm:grid-cols-2">
            {points.map((p) => (
              <li key={p} className="flex items-center gap-2"><FiCheck className="shrink-0 text-emerald-400 light:text-emerald-600" />{p}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

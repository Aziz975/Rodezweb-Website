import { FiArrowRight, FiArrowUpRight, FiCheck } from "react-icons/fi";
import { FaAmazon, FaGoogle, FaShopify } from "react-icons/fa";

const heroImage = ""; // add your 3D Shopify bag image path

function ShopifyHero() {
  return (
    <section className="relative overflow-hidden px-6 py-16 lg:py-24">
      {/* grid lines and orange glow */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.04)_1px,transparent_1px)] bg-[size:40px_40px]" />
      <div className="absolute -top-20 right-10 h-72 w-72 rounded-full bg-[#f05a2d]/25 blur-[100px]" />

      <div className="relative mx-auto grid max-w-5xl items-center gap-10 md:grid-cols-2">
        <div>
          <h1 className="text-4xl font-extrabold lg:text-5xl">Shopify Development</h1>
          <p className="mt-3 text-lg text-white/70">Shopify Stores Built To Sell, Scale &amp; Succeed.</p>
          <p className="mt-4 text-sm leading-relaxed text-white/50">
            From startup brands to growing eCommerce businesses, we build high-converting
            Shopify stores designed to drive sustainable growth.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-5">
            <a href="/contact" className="inline-flex items-center gap-2 rounded-lg bg-[#f05a2d] px-5 py-3 text-sm font-bold hover:bg-[#d94a1f]">
              Book A Discovery Call <FiArrowUpRight />
            </a>
            <div className="flex gap-4 text-2xl">
              <FaShopify className="text-[#95bf47]" />
              <FaGoogle className="text-[#4285f4]" />
              <FaAmazon />
            </div>
          </div>
        </div>

        {heroImage ? (
          <img src={heroImage} alt="Shopify store features" className="mx-auto w-full max-w-sm" />
        ) : (
          <div className="mx-auto flex h-64 w-64 items-center justify-center rounded-3xl border border-white/10 bg-white/5 shadow-[0_0_80px_rgba(240,90,45,.35)]">
            <FaShopify className="text-9xl text-[#f05a2d]" />
          </div>
        )}
      </div>
    </section>
  );
}

// Replace with real, verified numbers before publishing.
const stats = [
  { value: "+240%", label: "Organic sales", color: "text-[#f05a2d]" },
  { value: "3.2x", label: "Average order value", color: "text-sky-400" },
  { value: "99%", label: "Customer retention", color: "text-sky-400" },
  { value: "-38%", label: "Cart abandonment", color: "text-emerald-400" },
];
const points = ["Increase conversions", "Reduce cart abandonment", "Build customer loyalty", "Support long-term growth"];

function ShopifyStats() {
  return (
    <section className="bg-[#1b1b1b] px-6 py-14">
      <div className="mx-auto grid max-w-5xl items-center gap-10 md:grid-cols-2">
        <div>
          <h2 className="text-2xl font-bold">Traffic Means Nothing If Your Store Doesn’t Convert</h2>
          <div className="mt-5 grid grid-cols-2 gap-3">
            {stats.map((s) => (
              <div key={s.label} className="rounded-xl border border-white/10 bg-white/5 p-4">
                <p className={`text-3xl font-bold ${s.color}`}>{s.value}</p>
                <p className="text-xs text-white/50">{s.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div>
          <span className="rounded-full bg-[#f05a2d]/15 px-3 py-1 text-xs font-bold text-[#f05a2d]">CONVERSION FOCUSED</span>
          <h2 className="mt-4 text-2xl font-bold">We Don’t Just Build Shopify Stores. We Build Revenue Engines.</h2>
          <p className="mt-3 text-sm leading-relaxed text-white/50">
            From custom design to smooth checkout, we build high-converting Shopify stores designed to grow your sales.
          </p>
          <ul className="mt-5 grid gap-2 text-sm text-white/60 sm:grid-cols-2">
            {points.map((p) => (
              <li key={p} className="flex items-center gap-2"><FiCheck className="shrink-0 text-emerald-400" />{p}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

const solutionsImage = ""; // add your phone mockup image path

const solutions = [
  ["Custom Store Design", "Custom designed storefronts for your brand and audience."],
  ["Mobile Optimized", "Smooth, fast, easy shopping on every screen."],
  ["Secure Checkout", "Trusted payment gateways and safe checkout for customers."],
  ["Easy Store Management", "Manage products and orders from one simple dashboard."],
];

function ShopifySolutions() {
  return (
    <section className="px-6 py-14">
      <div className="mx-auto grid max-w-5xl items-center gap-10 md:grid-cols-2">
        <div>
          <h2 className="text-2xl font-bold">Shopify Solutions Designed For Growth</h2>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {solutions.map(([title, text], i) => (
              <article key={title} className="rounded-xl border border-white/10 bg-white/5 p-4 transition hover:-translate-y-1 hover:border-[#f05a2d]/60">
                <p className="text-lg font-bold text-[#f05a2d]">0{i + 1}</p>
                <h3 className="mt-2 text-sm font-bold">{title}</h3>
                <p className="mt-1 text-xs leading-relaxed text-white/50">{text}</p>
              </article>
            ))}
          </div>
        </div>

        {solutionsImage ? (
          <img src={solutionsImage} alt="Mobile store preview" className="mx-auto w-full max-w-sm" />
        ) : (
          <div className="mx-auto h-72 w-40 rounded-[2rem] border-4 border-white/20 bg-white/5 shadow-[0_0_60px_rgba(240,90,45,.4)]" />
        )}
      </div>
    </section>
  );
}

const steps = [
  { title: "Discover", text: "Understand your brand, audience and business goals.", done: true },
  { title: "Plan", text: "Map the store structure, features and timeline.", done: true, progress: 55 },
  { title: "Design & Develop", text: "Create the experience, build and integrate everything.", done: true, progress: 55 },
  { title: "Launch & Optimize", text: "Test, launch and keep improving for better results.", done: false },
];

function ShopifyProcess() {
  return (
    <section className="bg-[#1b1b1b] px-6 py-14">
      <div className="mx-auto max-w-5xl">
        <h2 className="text-2xl font-bold">Our Process: From Brand Vision to Online Success</h2>
        <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <li key={s.title} className="relative pt-8">
              {/* timeline dot and line */}
              <span className={`absolute left-1/2 top-0 h-3 w-3 -translate-x-1/2 rounded-full ${s.done ? "bg-[#f05a2d] shadow-[0_0_12px_#f05a2d]" : "bg-white/30"}`} />
              {i < steps.length - 1 && (
                <span className={`absolute left-1/2 top-[5px] hidden h-px w-[calc(100%+1rem)] lg:block ${steps[i + 1].done ? "bg-[#f05a2d]" : "bg-white/15"}`} />
              )}
              <div className="h-full rounded-xl border border-white/10 bg-white/5 p-4">
                <p className="text-lg font-bold text-[#f05a2d]">0{i + 1}</p>
                <h3 className="mt-2 text-sm font-bold">{s.title}</h3>
                <p className="mt-1 text-xs leading-relaxed text-white/50">{s.text}</p>
                {s.progress && (
                  <div className="mt-3 h-1 rounded bg-white/10">
                    <div className="h-full rounded bg-[#f05a2d]" style={{ width: `${s.progress}%` }} />
                  </div>
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function ShopifyCTA() {
  return (
    <section className="bg-[#1b1b1b] px-6 pb-14">
      <div className="mx-auto flex max-w-5xl flex-col gap-6 rounded-2xl bg-gradient-to-r from-[#d94a1f] to-[#f26a3d] p-7 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-2xl font-bold">Ready To Turn Visitors Into Customers?</h2>
          <ul className="mt-3 flex flex-wrap gap-4 text-sm text-white/85">
            {["Free Shopify audit", "No lock-in contracts", "Dedicated team"].map((t) => (
              <li key={t} className="flex items-center gap-1.5"><FiCheck />{t}</li>
            ))}
          </ul>
        </div>
        <div className="flex flex-wrap gap-3">
          <a href="/contact" className="inline-flex items-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-bold text-neutral-900">
            Get My Free Audit <FiArrowRight />
          </a>
          <a href="/contact" className="rounded-lg border border-white/50 px-5 py-3 text-sm font-bold hover:bg-white/10">
            Talk to an Expert
          </a>
        </div>
      </div>
    </section>
  );
}

export default function ShopifyDevelopment() {
  return (
    <main className="bg-[#141414] font-['Manrope',sans-serif] text-white">
      <ShopifyHero />
      <ShopifyStats />
      <ShopifySolutions />
      <ShopifyProcess />
      <ShopifyCTA />
    </main>
  );
}

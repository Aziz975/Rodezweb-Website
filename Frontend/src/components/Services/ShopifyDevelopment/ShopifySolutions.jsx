import { Reveal } from "./shopifyMotion";
import { trackPointer } from "./shopifyFx";

const solutionsImage = "/images/shopifyimage.png"; // add your phone mockup image path

const solutions = [
  ["Custom Store Design", "Custom designed storefronts for your brand and audience."],
  ["Mobile Optimized", "Smooth, fast, easy shopping on every screen."],
  ["Secure Checkout", "Trusted payment gateways and safe checkout for customers."],
  ["Easy Store Management", "Manage products and orders from one simple dashboard."],
];

export default function ShopifySolutions() {
  return (
    <section className="flex min-h-svh items-center overflow-hidden px-6 py-16 lg:px-10 lg:py-12">
      <div className="mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-[1.5fr_1fr] lg:gap-16">
        <div>
          <Reveal as="h2" className="rw-heading">Shopify Solutions Designed For Growth</Reveal>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {solutions.map(([title, text], i) => (
              <Reveal key={title} delay={0.1 + i * 0.12} x={i % 2 ? 40 : -40} y={20}>
                <article
                  onMouseMove={trackPointer}
                  className="sp-card group h-full rounded-xl border border-white/10 light:border-[#e5e5e5] bg-white/5 p-5 light:bg-[#fafafa] light:shadow-sm lg:p-6"
                >
                  <p className="sp-num text-2xl font-bold text-[#f05a2d]">0{i + 1}</p>
                  <h3 className="rw-card-title mt-3 transition-colors duration-300 group-hover:text-[#f05a2d]">{title}</h3>
                  <p className="rw-text mt-2 text-white/60 light:text-[#555555]">{text}</p>
                  <span aria-hidden="true" className="sp-underline mt-4 block h-0.5 rounded bg-gradient-to-r from-[#f05a2d] to-[#ff9a6b]" />
                </article>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal x={60} y={0} delay={0.2} className="relative">
          <span aria-hidden="true" className="sp-blob pointer-events-none absolute left-1/2 top-1/2 h-[70%] w-[70%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#f05a2d]/25 blur-3xl" />
          {solutionsImage ? (
            <img src={solutionsImage} alt="Mobile store preview" className="sp-float sp-phone relative mx-auto w-full max-w-sm" />
          ) : (
            <div className="sp-float relative mx-auto h-72 w-40 rounded-[2rem] lg:h-[480px] lg:w-[250px] lg:rounded-[2.75rem] border-4 border-white/20 bg-white/5 light:border-[#1c1c1c] light:bg-[#f4f4f4] shadow-[0_0_60px_rgba(240,90,45,.4)]" />
          )}
        </Reveal>
      </div>
    </section>
  );
}

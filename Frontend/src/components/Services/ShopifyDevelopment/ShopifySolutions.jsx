const solutionsImage = "/images/shopifyimage.png"; // add your phone mockup image path

const solutions = [
  ["Custom Store Design", "Custom designed storefronts for your brand and audience."],
  ["Mobile Optimized", "Smooth, fast, easy shopping on every screen."],
  ["Secure Checkout", "Trusted payment gateways and safe checkout for customers."],
  ["Easy Store Management", "Manage products and orders from one simple dashboard."],
];

export default function ShopifySolutions() {
  return (
    <section className="flex min-h-svh items-center px-6 py-16 lg:px-10 lg:py-12">
      <div className="mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-[1.5fr_1fr] lg:gap-16">
        <div>
          <h2 className="rw-heading">Shopify Solutions Designed For Growth</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {solutions.map(([title, text], i) => (
              <article key={title} className="rounded-xl border border-white/10 light:border-[#e5e5e5] bg-white/5 p-5 light:bg-[#fafafa] light:shadow-sm lg:p-6 transition hover:-translate-y-1 hover:border-[#f05a2d]/60">
                <p className="text-2xl font-bold text-[#f05a2d]">0{i + 1}</p>
                <h3 className="rw-card-title mt-3">{title}</h3>
                <p className="rw-text mt-2 text-white/60 light:text-[#555555]">{text}</p>
              </article>
            ))}
          </div>
        </div>

        {solutionsImage ? (
          <img src={solutionsImage} alt="Mobile store preview" className="mx-auto w-full max-w-sm" />
        ) : (
          <div className="mx-auto h-72 w-40 rounded-[2rem] lg:h-[480px] lg:w-[250px] lg:rounded-[2.75rem] border-4 border-white/20 bg-white/5 light:border-[#1c1c1c] light:bg-[#f4f4f4] shadow-[0_0_60px_rgba(240,90,45,.4)]" />
        )}
      </div>
    </section>
  );
}

const steps = [
  { title: "Discover", text: "Understand your brand, audience and business goals.", done: true },
  { title: "Plan", text: "Map the store structure, features and timeline.", done: true, progress: 55 },
  { title: "Design & Develop", text: "Create the experience, build and integrate everything.", done: true, progress: 55 },
  { title: "Launch & Optimize", text: "Test, launch and keep improving for better results.", done: false },
];

export default function ShopifyProcess() {
  return (
    <section className="bg-[#1b1b1b] light:bg-[#f4f4f4] flex min-h-svh items-center px-6 py-16 lg:px-10 lg:py-12">
      <div className="mx-auto w-full max-w-7xl">
        <h2 className="rw-heading">Our Process: From Brand Vision to Online Success</h2>
        <ol className="mt-10 grid gap-5 lg:mt-16 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <li key={s.title} className="relative pt-8 lg:pt-10">
              {/* timeline dot and line */}
              <span className={`absolute left-1/2 top-0 h-3 w-3 -translate-x-1/2 rounded-full ${s.done ? "bg-[#f05a2d] shadow-[0_0_12px_#f05a2d]" : "bg-white/30 light:bg-[#bbbbbb]"}`} />
              {i < steps.length - 1 && (
                <span className={`absolute left-1/2 top-[5px] hidden h-px w-[calc(100%+1.25rem)] lg:block ${steps[i + 1].done ? "bg-[#f05a2d]" : "bg-white/15 light:bg-[#d0d0d0]"}`} />
              )}
              <div className="h-full rounded-xl border border-white/10 light:border-[#e5e5e5] bg-white/5 p-5 light:bg-white light:shadow-sm lg:p-7">
                <p className="text-2xl font-bold text-[#f05a2d] lg:text-4xl">0{i + 1}</p>
                <h3 className="rw-card-title mt-3 lg:mt-5">{s.title}</h3>
                <p className="rw-text mt-2 text-white/60 light:text-[#555555]">{s.text}</p>
                {s.progress && (
                  <div className="mt-5 h-1 rounded bg-white/10 light:bg-[#e5e5e5]">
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

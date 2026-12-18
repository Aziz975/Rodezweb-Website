import { useRef } from "react";
import { FiArrowLeft, FiArrowRight, FiArrowUpRight } from "react-icons/fi";
import { Reveal } from "./shopifyMotion";
import { trackPointer } from "./shopifyFx";

const projects = [
  {
    title: "Nidal Jewels",
    category: "Shopify Store · Custom Theme",
    image: "/work/nidal.png",
    url: "https://nidaljewels.com/",
  },
  {
    title: "Premium Ecommerce Experience",
    category: "Ecommerce · Conversion Optimisation",
    image: "/work/korraj.png",
    url: "https://korraj.com/",
  },
  {
    title: "Premium Ecommerce Experience",
    category: "Ecommerce · Conversion Optimisation",
    image: "/work/popmack.png",
    url: "https://popmaac.com/",
  },
  {
    title: "Premium Ecommerce Experience",
    category: "Ecommerce · Conversion Optimisation",
    image: "/work/la-diamantes.png",
    url: "https://ladiamantes.com/",
  },
  {
    title: "Premium Ecommerce Experience",
    category: "Ecommerce · Conversion Optimisation",
    image: "/work/rico.png",
    url: "https://www.rico.in/",
  },
];

export default function ShopifyProjects() {
  const trackRef = useRef(null);

  const scrollProjects = (direction) => {
    const track = trackRef.current;
    if (!track) return;

    const card = track.firstElementChild;
    const gap = parseFloat(window.getComputedStyle(track).columnGap) || 24;
    const distance = (card?.getBoundingClientRect().width || track.clientWidth) + gap;

    track.scrollBy({
      left: direction * distance,
      behavior: "smooth",
    });
  };

  return (
    <section id="shopify-work" className="scroll-mt-24 bg-[#141414] px-6 py-20 light:bg-white lg:px-10 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <Reveal y={30} className="mb-10 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-3 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-white/60 light:text-[#555555]">
              <i className="h-1.5 w-1.5 rounded-full bg-[#f05a2d]" />
              Selected work
            </p>
            <h2 className="rw-heading">
              Projects We're <span className="text-[#f05a2d]">Proud Of</span>
            </h2>
          </div>
          {/* <a
            href="/projects"
            className="group inline-flex w-fit items-center gap-2 rounded-full border border-white/10 px-5 py-2.5 text-xs font-semibold transition hover:border-[#f05a2d] hover:text-[#f05a2d] light:border-black/10"
          >
            View All Projects
            <FiArrowUpRight className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a> */}
        </Reveal>

        <div className="flex items-center gap-3 sm:gap-5">
          <button
            type="button"
            onClick={() => scrollProjects(-1)}
            aria-label="Previous project"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/10 text-white transition hover:border-[#f05a2d] hover:text-[#f05a2d] light:border-black/10 light:text-[#1c1c1c]"
          >
            <FiArrowLeft />
          </button>

          <div
            ref={trackRef}
            className="flex min-w-0 flex-1 snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {projects.map((project, index) => (
              <Reveal
                key={project.title}
                delay={0.12 + index * 0.12}
                y={40}
                className="w-[85%] shrink-0 snap-start sm:w-[70%] md:w-[calc(50%-12px)]"
              >
                <a
                  href={project.url || undefined}
                  target={project.url ? "_blank" : undefined}
                  rel={project.url ? "noopener noreferrer" : undefined}
                  onMouseMove={trackPointer}
                  className="sp-card group block overflow-hidden rounded-2xl border border-white/10 bg-white/5 light:border-[#e5e5e5] light:bg-[#fafafa]"
                >
                  <div className="relative h-64 overflow-hidden bg-[#d94a1f] sm:h-72">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <span className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
                  </div>
                  <div className="flex items-center justify-between p-5">
                    <div>
                      <h3 className="rw-card-title transition-colors duration-300 group-hover:text-[#f05a2d]">
                        {project.title}
                      </h3>
                      <p className="rw-text mt-1 text-white/50 light:text-[#555555]">{project.category}</p>
                    </div>
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-r from-[#ff6b3d] to-[#f15a38] text-white">
                      <FiArrowUpRight />
                    </span>
                  </div>
                </a>
              </Reveal>
            ))}
          </div>

          <button
            type="button"
            onClick={() => scrollProjects(1)}
            aria-label="Next project"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/10 text-white transition hover:border-[#f05a2d] hover:text-[#f05a2d] light:border-black/10 light:text-[#1c1c1c]"
          >
            <FiArrowRight />
          </button>
        </div>
      </div>
    </section>
  );
}

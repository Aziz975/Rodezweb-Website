import { motion, useReducedMotion } from "framer-motion";
import { Reveal } from "./shopifyMotion";
import { EASE, trackPointer } from "./shopifyFx";

const steps = [
  { title: "Discover", text: "Understand your brand, audience and business goals.", done: true },
  { title: "Plan", text: "Map the store structure, features and timeline.", done: true, progress: 55 },
  { title: "Design & Develop", text: "Create the experience, build and integrate everything.", done: true, progress: 55 },
  { title: "Launch & Optimize", text: "Test, launch and keep improving for better results.", done: false },
];

// Seconds between one step appearing and the next
const STEP = 0.35;

export default function ShopifyProcess() {
  const reduce = useReducedMotion();
  const view = { once: true, margin: "-80px" };
  const from = (initial) => (reduce ? false : initial);

  return (
    <section className="bg-[#1b1b1b] light:bg-[#f4f4f4] flex min-h-svh items-center px-6 py-16 lg:px-10 lg:py-12">
      <div className="mx-auto w-full max-w-7xl">
        <Reveal as="h2" className="rw-heading">Our Process: From Brand Vision to Online Success</Reveal>
        <ol className="mt-10 grid gap-5 lg:mt-16 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <li key={s.title} className="relative pt-8 lg:pt-10">
              {/* timeline dot pops in, then the line to the next step draws itself */}
              <motion.span
                initial={from({ scale: 0 })}
                whileInView={{ scale: 1 }}
                viewport={view}
                transition={{ duration: 0.45, delay: i * STEP, ease: [0.34, 1.56, 0.64, 1] }}
                className={`absolute left-1/2 top-0 z-10 -ml-1.5 h-3 w-3 rounded-full ${s.done ? "sp-dot bg-[#f05a2d] shadow-[0_0_12px_#f05a2d]" : "bg-white/30 light:bg-[#bbbbbb]"}`}
              />
              {i < steps.length - 1 && (
                <motion.span
                  initial={from({ scaleX: 0 })}
                  whileInView={{ scaleX: 1 }}
                  viewport={view}
                  transition={{ duration: STEP, delay: i * STEP + 0.15, ease: "linear" }}
                  className={`absolute left-1/2 top-[5px] hidden h-px w-[calc(100%+1.25rem)] origin-left lg:block ${steps[i + 1].done ? "bg-[#f05a2d]" : "bg-white/15 light:bg-[#d0d0d0]"}`}
                />
              )}
              <motion.div
                initial={from({ opacity: 0, y: 40 })}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={view}
                transition={{ duration: 0.7, delay: 0.1 + i * STEP, ease: EASE }}
                className="h-full"
              >
                <div
                  onMouseMove={trackPointer}
                  className="sp-card group h-full rounded-xl border border-white/10 light:border-[#e5e5e5] bg-white/5 p-5 light:bg-white light:shadow-sm lg:p-7"
                >
                  <p className="sp-num text-2xl font-bold text-[#f05a2d] lg:text-4xl">0{i + 1}</p>
                  <h3 className="rw-card-title mt-3 transition-colors duration-300 group-hover:text-[#f05a2d] lg:mt-5">{s.title}</h3>
                  <p className="rw-text mt-2 text-white/60 light:text-[#555555]">{s.text}</p>
                  {s.progress && (
                    <div className="mt-5 h-1 overflow-hidden rounded bg-white/10 light:bg-[#e5e5e5]">
                      <motion.div
                        initial={from({ width: 0 })}
                        whileInView={{ width: `${s.progress}%` }}
                        viewport={view}
                        transition={{ duration: 1.2, delay: 0.5 + i * STEP, ease: EASE }}
                        className="sp-bar h-full rounded bg-[#f05a2d]"
                        style={reduce ? { width: `${s.progress}%` } : undefined}
                      />
                    </div>
                  )}
                </div>
              </motion.div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

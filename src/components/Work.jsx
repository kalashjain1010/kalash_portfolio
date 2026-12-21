import { useRef } from "react";
import { m, useScroll, useSpring } from "framer-motion";
import { experience } from "../constants";
import { Reveal, SectionHead, ease } from "./Motion";

export default function Work() {
  const listRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 75%", "end 60%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 90, damping: 25 });

  return (
    <section id="work" className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
      <SectionHead index="02" label="Experience" title="Where I've" accent="worked.">
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-text-secondary">
          Three years of shipping production code, from a bootcamp team to a fast-growing fintech.
        </p>
      </SectionHead>

      <ol ref={listRef} className="relative mt-16 lg:ml-[25%]">
        <span aria-hidden="true" className="absolute bottom-2 left-[11px] top-2 w-px bg-line/15" />
        <m.span
          aria-hidden="true"
          style={{ scaleY }}
          className="absolute bottom-2 left-[11px] top-2 w-px origin-top bg-accent"
        />
        {experience.map((job) => (
          <li key={`${job.company}-${job.title}`} className="relative grid grid-cols-[24px_1fr] gap-x-6 pb-14 last:pb-0">
            <m.span
              aria-hidden="true"
              className="relative z-10 mt-2 grid h-6 w-6 place-items-center"
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true, margin: "-120px" }}
              transition={{ type: "spring", stiffness: 300, damping: 15 }}
            >
              <span className={`h-3 w-3 rounded-full ring-4 ring-bg ${job.current ? "bg-accent" : "bg-text-muted"}`} />
              {job.current ? (
                <span className="absolute inset-0 animate-ping rounded-full bg-accent/30 motion-reduce:animate-none" />
              ) : null}
            </m.span>

            <Reveal>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <img src={job.logo} alt="" className="h-8 w-8 rounded-lg bg-white object-contain p-1 ring-1 ring-black/5" />
                <h3 className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">{job.title}</h3>
              </div>
              <p className="mt-2 text-text-secondary">
                <span className="font-semibold text-text-primary">{job.company}</span>
                <span className="mx-2 text-text-muted">·</span>
                <span className="font-mono text-sm text-text-muted">{job.date}</span>
              </p>
              <p className="mt-4 max-w-2xl leading-relaxed text-text-secondary">{job.summary}</p>

              {job.highlights ? (
                <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                  {job.highlights.map((h, i) => (
                    <m.li
                      key={h.title}
                      initial={{ opacity: 0, y: 24 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "-40px" }}
                      transition={{ duration: 0.6, delay: (i % 2) * 0.08, ease }}
                      whileHover={{ y: -4 }}
                      className="card p-5 transition-shadow hover:shadow-lift"
                    >
                      <p className="flex items-baseline gap-3">
                        <span className="font-mono text-xs text-accent">{String(i + 1).padStart(2, "0")}</span>
                        <span className="font-display text-lg font-semibold tracking-tight">{h.title}</span>
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-text-secondary">{h.body}</p>
                    </m.li>
                  ))}
                </ul>
              ) : null}

              {job.stack ? (
                <ul className="mt-6 flex flex-wrap gap-2" aria-label={`Stack at ${job.company}`}>
                  {job.stack.map((s) => (
                    <li key={s} className="chip">{s}</li>
                  ))}
                </ul>
              ) : null}
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}

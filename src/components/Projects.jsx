import { useRef, useState } from "react";
import { AnimatePresence, m, useScroll, useTransform } from "framer-motion";
import { featured, projects } from "../constants";
import { hostOf } from "../lib";
import { Magnetic, Reveal, SectionHead, Tilt, ease } from "./Motion";

const FILTERS = ["All", "Apps", "Tools", "Games"];

export default function Projects() {
  const [filter, setFilter] = useState("All");
  const shown = filter === "All" ? projects : projects.filter((p) => p.kind === filter);

  return (
    <section id="projects" className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
      <SectionHead index="01" label="Projects" title="Things I've built" accent="for fun.">
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-text-secondary">
          Small, useful apps I designed, built and deployed myself. All of them are on GitHub, and
          most are live, so you can try them right now.
        </p>
      </SectionHead>

      <div className="mt-20 space-y-28 sm:space-y-40">
        {featured.map((p, i) => (
          <FeaturedProject key={p.name} project={p} index={i} flip={i % 2 === 1} />
        ))}
      </div>

      <div className="mt-32 flex flex-col gap-5 border-t rule pt-8 sm:flex-row sm:items-end sm:justify-between">
        <h3 className="font-display text-3xl font-semibold tracking-tight sm:text-5xl">More projects</h3>
        <div role="group" aria-label="Filter projects" className="relative flex flex-wrap gap-1 rounded-full border border-line/15 p-1">
          {FILTERS.map((f) => (
            <button
              key={f}
              type="button"
              aria-pressed={filter === f}
              onClick={() => setFilter(f)}
              className={`relative rounded-full px-4 py-2 text-sm transition-colors ${
                filter === f ? "text-bg" : "text-text-secondary hover:text-text-primary"
              }`}
            >
              {filter === f ? (
                <m.span
                  className="absolute inset-0 rounded-full bg-text-primary"
                  initial={{ scale: 0.6, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: "spring", stiffness: 400, damping: 28 }}
                />
              ) : null}
              <span className="relative">{f}</span>
            </button>
          ))}
        </div>
      </div>

      <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout" initial={false}>
          {shown.map((p, i) => (
            <m.li
              key={p.name}
              initial={{ opacity: 0, y: 40, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.6, delay: (i % 3) * 0.08, ease }}
            >
              <ProjectCard project={p} />
            </m.li>
          ))}
        </AnimatePresence>
      </ul>
    </section>
  );
}

function FeaturedProject({ project: p, index, flip }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);
  const frameY = useTransform(scrollYProgress, [0, 1], [60, -60]);

  return (
    <article ref={ref} className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
      <m.div style={{ y: frameY }} className={`lg:col-span-7 ${flip ? "lg:order-last" : ""}`}>
        <Tilt max={5}>
          <a href={p.live || p.code} target="_blank" rel="noreferrer" aria-label={`Open ${p.name}`} className="block">
            <div className="card overflow-hidden shadow-lift">
              <div className="flex items-center gap-3 border-b border-line/10 bg-bg-elevated px-4 py-3">
                <span aria-hidden="true" className="flex gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
                </span>
                <span className="min-w-0 flex-1 truncate rounded-md bg-bg px-3 py-1 text-center font-mono text-[11px] text-text-muted">
                  {hostOf(p.live || p.code)}
                </span>
              </div>
              <div className="aspect-[16/10] overflow-hidden">
                <m.img
                  src={p.image}
                  alt={`Screenshot of ${p.name}`}
                  loading="lazy"
                  style={{ y: imgY }}
                  className="h-full w-full scale-[1.18] object-cover object-top"
                />
              </div>
            </div>
          </a>
        </Tilt>
      </m.div>

      <div className="lg:col-span-5">
        <Reveal as="p" className="label" y={12}>
          <span className="text-accent">{String(index + 1).padStart(2, "0")}</span> · {p.kicker}
        </Reveal>
        <Reveal delay={0.05}>
          <h3 className="mt-4 font-display text-5xl font-semibold tracking-[-0.03em] sm:text-6xl">{p.name}</h3>
        </Reveal>
        <Reveal delay={0.12}>
          <p className="mt-5 text-lg leading-relaxed text-text-secondary">{p.summary}</p>
        </Reveal>
        <ul className="mt-6 space-y-3">
          {p.points.map((pt, i) => (
            <Reveal as="li" key={pt} delay={0.18 + i * 0.07} y={16} className="flex gap-3 text-text-secondary">
              <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
              <span className="leading-relaxed">{pt}</span>
            </Reveal>
          ))}
        </ul>
        <Reveal delay={0.3}>
          <ul className="mt-6 flex flex-wrap gap-2" aria-label={`${p.name} stack`}>
            {p.stack.map((s) => (
              <li key={s} className="chip">{s}</li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            {p.live ? (
              <Magnetic>
                <a href={p.live} target="_blank" rel="noreferrer" className="btn-primary">
                  Try it live <span aria-hidden="true">↗</span>
                </a>
              </Magnetic>
            ) : null}
            <Magnetic>
              <a href={p.code} target="_blank" rel="noreferrer" className="btn-ghost">
                Read the code
              </a>
            </Magnetic>
          </div>
        </Reveal>
      </div>
    </article>
  );
}

function ProjectCard({ project: p }) {
  return (
    <Tilt className="h-full">
      <article className="card group flex h-full flex-col overflow-hidden">
        <div className="overflow-hidden border-b border-line/10">
          <img
            src={p.image}
            alt={`Screenshot of ${p.name}`}
            loading="lazy"
            className="aspect-[16/10] w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.06]"
          />
        </div>
        <div className="flex flex-1 flex-col p-6">
          <div className="flex items-baseline justify-between gap-3">
            <h4 className="font-display text-xl font-semibold tracking-tight">{p.name}</h4>
            <span className="label">{p.kind}</span>
          </div>
          <p className="mt-3 flex-1 text-sm leading-relaxed text-text-secondary">{p.description}</p>
          <p className="mt-4 font-mono text-[11px] text-text-muted">{p.stack.join(" · ")}</p>
          <div className="mt-5 flex gap-4 text-sm font-semibold">
            {p.live ? (
              <a href={p.live} target="_blank" rel="noreferrer" className="underline decoration-accent decoration-2 underline-offset-4 hover:text-accent">
                Live site<span className="sr-only"> for {p.name}</span> <span aria-hidden="true">↗</span>
              </a>
            ) : null}
            <a href={p.code} target="_blank" rel="noreferrer" className="text-text-secondary hover:text-text-primary">
              Code<span className="sr-only"> for {p.name}</span>
            </a>
          </div>
        </div>
      </article>
    </Tilt>
  );
}

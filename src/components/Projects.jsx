import { useState } from "react";
import { featured, projects } from "../constants";
import { hostOf } from "../lib";
import Reveal, { SectionHead } from "./Reveal";

const FILTERS = ["All", "Apps", "Tools", "Games"];

export default function Projects() {
  const [filter, setFilter] = useState("All");
  const shown = filter === "All" ? projects : projects.filter((p) => p.kind === filter);

  return (
    <section id="projects" className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
      <SectionHead index="02" label="Side projects" title="Things I've built on my own time">
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-text-secondary">
          Small, useful apps I designed, built and deployed myself. Every one is on GitHub, and
          most are live, so you can try them right now.
        </p>
      </SectionHead>

      <div className="mt-16 space-y-24 sm:space-y-32">
        {featured.map((p, i) => (
          <FeaturedProject key={p.name} project={p} index={i} flip={i % 2 === 1} />
        ))}
      </div>

      <div className="mt-28 flex flex-col gap-5 border-t rule pt-8 sm:flex-row sm:items-end sm:justify-between">
        <h3 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
          More projects
        </h3>
        <div role="group" aria-label="Filter projects" className="flex flex-wrap gap-2">
          {FILTERS.map((f) => (
            <button
              key={f}
              type="button"
              aria-pressed={filter === f}
              onClick={() => setFilter(f)}
              className={`rounded-full border px-4 py-2 text-sm transition-colors ${
                filter === f
                  ? "border-text-primary bg-text-primary text-bg"
                  : "border-line/20 text-text-secondary hover:border-text-primary hover:text-text-primary"
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((p) => (
          <li key={p.name}>
            <ProjectCard project={p} />
          </li>
        ))}
      </ul>
    </section>
  );
}

function FeaturedProject({ project: p, index, flip }) {
  return (
    <Reveal as="article" className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
      <a
        href={p.live || p.code}
        target="_blank"
        rel="noreferrer"
        aria-label={`Open ${p.name}`}
        className={`group block lg:col-span-7 ${flip ? "lg:order-last" : ""}`}
      >
        <BrowserFrame url={p.live || p.code}>
          <img
            src={p.image}
            alt={`Screenshot of ${p.name}`}
            loading="lazy"
            className="aspect-[16/10] w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          />
        </BrowserFrame>
      </a>

      <div className="lg:col-span-5">
        <p className="label">
          <span className="text-accent">{String(index + 1).padStart(2, "0")}</span> · {p.kicker}
        </p>
        <h3 className="mt-4 font-display text-4xl font-semibold tracking-tight sm:text-5xl">
          {p.name}
        </h3>
        <p className="mt-5 text-lg leading-relaxed text-text-secondary">{p.summary}</p>
        <ul className="mt-6 space-y-3">
          {p.points.map((pt) => (
            <li key={pt} className="flex gap-3 text-text-secondary">
              <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
              <span className="leading-relaxed">{pt}</span>
            </li>
          ))}
        </ul>
        <ul className="mt-6 flex flex-wrap gap-2" aria-label={`${p.name} stack`}>
          {p.stack.map((s) => (
            <li key={s} className="chip">{s}</li>
          ))}
        </ul>
        <div className="mt-8 flex flex-wrap gap-3">
          {p.live ? (
            <a href={p.live} target="_blank" rel="noreferrer" className="btn-primary">
              Try it live <span aria-hidden="true">↗</span>
            </a>
          ) : null}
          <a href={p.code} target="_blank" rel="noreferrer" className="btn-ghost">
            Read the code
          </a>
        </div>
      </div>
    </Reveal>
  );
}

function BrowserFrame({ url, children }) {
  return (
    <div className="card overflow-hidden shadow-lift">
      <div className="flex items-center gap-3 border-b border-line/10 bg-bg-elevated px-4 py-3">
        <span aria-hidden="true" className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-line/20" />
          <span className="h-2.5 w-2.5 rounded-full bg-line/20" />
          <span className="h-2.5 w-2.5 rounded-full bg-line/20" />
        </span>
        <span className="min-w-0 flex-1 truncate rounded-md bg-bg px-3 py-1 text-center font-mono text-[11px] text-text-muted">
          {hostOf(url)}
        </span>
      </div>
      <div className="overflow-hidden">{children}</div>
    </div>
  );
}

function ProjectCard({ project: p }) {
  return (
    <article className="card group flex h-full flex-col overflow-hidden transition-transform duration-300 hover:-translate-y-1">
      <div className="overflow-hidden border-b border-line/10">
        <img
          src={p.image}
          alt={`Screenshot of ${p.name}`}
          loading="lazy"
          className="aspect-[16/10] w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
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
              Live site<span className="sr-only"> for {p.name}</span> ↗
            </a>
          ) : null}
          <a href={p.code} target="_blank" rel="noreferrer" className="text-text-secondary hover:text-text-primary">
            Code<span className="sr-only"> for {p.name}</span>
          </a>
        </div>
      </div>
    </article>
  );
}

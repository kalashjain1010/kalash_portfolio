import { earlier, pazy } from "../constants";
import Reveal, { SectionHead } from "./Reveal";

export default function Work() {
  return (
    <section id="work" className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
      <SectionHead index="01" label="Experience" title="Where I've worked">
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-text-secondary">
          Most of my work is at Pazy, where I joined as an intern and became a full-time engineer.
          I take a feature from the database to the UI and stay with it after it ships.
        </p>
      </SectionHead>

      <Reveal className="card mt-14 p-6 sm:p-10">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-4">
              <span className="grid h-14 w-14 place-items-center rounded-2xl bg-white p-2.5 ring-1 ring-black/5">
                <img src={pazy.logo} alt="" className="h-full w-full object-contain" />
              </span>
              <div>
                <h3 className="font-display text-3xl font-semibold tracking-tight">{pazy.company}</h3>
                <p className="text-sm text-text-muted">Bengaluru · B2B fintech</p>
              </div>
            </div>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-text-secondary">{pazy.blurb}</p>
          </div>

          <ol className="relative space-y-6 border-l border-line/15 pl-6 lg:col-span-5 lg:self-center">
            {pazy.roles.map((role, i) => (
              <li key={role.title} className="relative">
                <span
                  aria-hidden="true"
                  className={`absolute -left-[31px] top-1.5 h-3 w-3 rounded-full ring-4 ring-bg-card ${
                    i === 0 ? "bg-accent" : "bg-text-muted"
                  }`}
                />
                <p className="font-display text-xl font-semibold">{role.title}</p>
                <p className="font-mono text-xs text-text-muted">{role.date}</p>
              </li>
            ))}
          </ol>
        </div>

        <h4 className="label mt-12">What I've shipped</h4>
        <ul className="mt-4 grid gap-px overflow-hidden rounded-2xl border border-line/10 bg-line/10 sm:grid-cols-2 lg:grid-cols-3">
          {pazy.highlights.map((h, i) => (
            <li key={h.title} className="group bg-bg-card p-6 transition-colors hover:bg-bg-elevated">
              <span className="font-mono text-xs text-accent">{String(i + 1).padStart(2, "0")}</span>
              <p className="mt-3 font-display text-xl font-semibold tracking-tight">{h.title}</p>
              <p className="mt-2 text-sm leading-relaxed text-text-secondary">{h.body}</p>
            </li>
          ))}
        </ul>

        <div className="mt-8 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <ul className="flex flex-wrap gap-2" aria-label="Stack at Pazy">
            {pazy.stack.map((s) => (
              <li key={s} className="chip">{s}</li>
            ))}
          </ul>
          <p className="text-sm text-text-muted">{pazy.context}</p>
        </div>
      </Reveal>

      <h3 className="label mt-16">Before Pazy</h3>
      <ul className="mt-4 divide-y divide-line/10 border-y rule">
        {earlier.map((job) => (
          <Reveal as="li" key={job.company} className="grid gap-3 py-7 sm:grid-cols-12 sm:gap-6">
              <p className="font-mono text-xs text-text-muted sm:col-span-3 sm:pt-1.5">{job.date}</p>
              <div className="flex items-center gap-3 sm:col-span-4">
                <img src={job.logo} alt="" className="h-9 w-9 rounded-lg bg-white object-contain p-1 ring-1 ring-black/5" />
                <div>
                  <p className="font-display text-lg font-semibold">{job.company}</p>
                  <p className="text-sm text-text-muted">{job.title}</p>
                </div>
              </div>
              <p className="text-text-secondary sm:col-span-5">{job.body}</p>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}

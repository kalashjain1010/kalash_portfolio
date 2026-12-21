import { useEffect, useState } from "react";
import { m, useReducedMotion } from "framer-motion";
import { featured, projects, stack } from "../constants";
import { copyEmail, shortcutLabel, useIstTime } from "../lib";
import { useToast } from "./Toast";

const allProjects = [...featured, ...projects];
const liveCount = allProjects.filter((p) => p.live).length;

const rise = (delay) => ({
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] },
});

export default function Hero({ onOpenPalette }) {
  const toast = useToast();
  const time = useIstTime();

  const facts = [
    { big: "2023", small: "Joined Pazy as an intern. Full-time since May 2024." },
    { big: "20x", small: "Pazy's growth in valuation since I joined." },
    { big: `${allProjects.length}`, small: `Side projects built, ${liveCount} of them live.` },
    { big: time, small: "Bengaluru, India (IST)." },
  ];

  return (
    <section id="top" className="relative mx-auto max-w-7xl px-5 pb-16 pt-28 sm:px-8 sm:pt-36">
      <m.div {...rise(0)} className="flex flex-wrap items-center gap-x-4 gap-y-2">
        <span className="label">Kalash Jain · Full-stack engineer</span>
        <span className="inline-flex items-center gap-2 rounded-full border border-line/15 bg-bg-card px-3 py-1 text-xs font-medium">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60 motion-reduce:animate-none" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
          </span>
          Open to new roles
        </span>
      </m.div>

      <div className="mt-8 grid items-end gap-12 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <m.h1
            {...rise(0.08)}
            className="font-display text-[clamp(3.1rem,9vw,7.75rem)] font-semibold leading-[0.88] tracking-[-0.045em]"
          >
            I build software
            <br />
            that{" "}
            <span className="font-serif font-normal italic tracking-[-0.02em] text-accent">
              moves money.
            </span>
          </m.h1>
          <m.p
            {...rise(0.18)}
            className="mt-8 max-w-xl text-lg leading-relaxed text-text-secondary sm:text-xl"
          >
            I'm a full-stack engineer at{" "}
            <strong className="font-semibold text-text-primary">Pazy</strong>, a B2B fintech.
            Since 2023 I've shipped payments, approvals and procurement features end to end, from
            the PostgreSQL schema to the Vue component.
          </m.p>
          <m.div {...rise(0.26)} className="mt-10 flex flex-wrap items-center gap-3">
            <a href="#work" className="btn-primary">
              See my work <span aria-hidden="true">↓</span>
            </a>
            <button type="button" onClick={() => copyEmail(toast)} className="btn-ghost">
              Copy email
            </button>
            <button
              type="button"
              onClick={onOpenPalette}
              className="hidden items-center gap-2 px-2 text-sm text-text-muted transition-colors hover:text-text-primary md:inline-flex"
            >
              or press
              <kbd className="rounded-md border border-line/20 bg-bg-card px-1.5 py-0.5 font-mono text-xs text-text-primary">
                {shortcutLabel}
              </kbd>
            </button>
          </m.div>
        </div>

        <m.div {...rise(0.3)} className="lg:col-span-5">
          <BillCard />
        </m.div>
      </div>

      <m.dl {...rise(0.4)} className="mt-20 grid grid-cols-2 border-y rule lg:grid-cols-4">
        {facts.map((f, i) => (
          <div
            key={f.small}
            className={`flex flex-col gap-2 py-6 pr-4 ${i % 2 ? "border-l rule pl-4 sm:pl-6" : ""} ${
              i === 2 ? "border-t rule lg:border-l lg:border-t-0 lg:pl-6" : ""
            } ${i === 3 ? "border-t rule lg:border-t-0" : ""}`}
          >
            <dt className="order-2 text-sm leading-snug text-text-secondary">{f.small}</dt>
            <dd className="order-1 font-display text-4xl font-semibold tracking-tight sm:text-5xl">
              {f.big}
            </dd>
          </div>
        ))}
      </m.dl>

      <p className="sr-only">Tools I use: {stack.join(", ")}.</p>
    </section>
  );
}

const STEPS = ["Submitted", "Approved", "Scheduled", "Paid"];

function BillCard() {
  const reduce = useReducedMotion();
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (reduce) return undefined;
    const id = setInterval(() => setTick((t) => (t + 1) % 6), 1300);
    return () => clearInterval(id);
  }, [reduce]);

  const step = reduce ? STEPS.length - 1 : Math.min(tick, STEPS.length - 1);
  const paid = step === STEPS.length - 1;

  return (
    <figure className="relative">
      <div
        role="img"
        aria-label="Illustration: a vendor bill moving from submitted to approved, scheduled and paid."
        className="card relative overflow-hidden p-6 sm:p-7"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="label">Bill · INV-2048</p>
            <p className="mt-2 font-display text-xl font-semibold">Northwind Supplies</p>
          </div>
          <span className="rounded-full bg-accent/10 px-2.5 py-1 font-mono text-[11px] text-accent">
            {STEPS[step]}
          </span>
        </div>

        <p className="mt-6 font-display text-5xl font-semibold tracking-tight">
          ₹48,500<span className="text-text-muted">.00</span>
        </p>

        <ol className="mt-7 space-y-3">
          {STEPS.map((s, i) => {
            const done = i <= step;
            return (
              <li key={s} className="flex items-center gap-3 text-sm">
                <span
                  className={`grid h-6 w-6 place-items-center rounded-full border text-[11px] transition-all duration-500 ${
                    done
                      ? "border-accent bg-accent text-accent-ink"
                      : "border-line/20 text-text-muted"
                  }`}
                >
                  {done ? "✓" : i + 1}
                </span>
                <span className={done ? "text-text-primary" : "text-text-muted"}>{s}</span>
                {i === 1 ? (
                  <span className="ml-auto font-mono text-[11px] text-text-muted">
                    Finance + Ops, in parallel
                  </span>
                ) : null}
              </li>
            );
          })}
        </ol>

        <div
          className={`pointer-events-none absolute bottom-8 right-6 rotate-[-14deg] rounded-lg border-[3px] border-accent px-3 py-1 font-display text-3xl font-bold uppercase tracking-widest text-accent transition-all duration-500 ${
            paid ? "scale-100 opacity-90" : "scale-150 opacity-0"
          }`}
        >
          Paid
        </div>
      </div>
      <figcaption className="mt-3 text-center font-mono text-[11px] text-text-muted">
        The kind of flow I build at Pazy (illustrative data).
      </figcaption>
    </figure>
  );
}

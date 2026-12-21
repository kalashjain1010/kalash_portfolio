import { useEffect, useState } from "react";
import {
  AnimatePresence,
  m,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { featured, projects } from "../constants";
import { copyEmail, shortcutLabel, useIstTime } from "../lib";
import { CountUp, Magnetic, ease } from "./Motion";
import { useToast } from "./Toast";

const allProjects = [...featured, ...projects];
const liveCount = allProjects.filter((p) => p.live).length;

const ROLES = [
  "web apps people use every day.",
  "products end to end.",
  "tools that save people time.",
  "interfaces that feel fast.",
];

const rise = (delay) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, delay, ease },
});

export default function Hero({ onOpenPalette }) {
  const toast = useToast();
  const time = useIstTime();
  const reduce = useReducedMotion();
  const [role, setRole] = useState(0);

  useEffect(() => {
    if (reduce) return undefined;
    const id = setInterval(() => setRole((r) => (r + 1) % ROLES.length), 2600);
    return () => clearInterval(id);
  }, [reduce]);

  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const spotX = useTransform(mx, (v) => `${v * 100}%`);
  const spotY = useTransform(my, (v) => `${v * 100}%`);
  const spotlight = useMotionTemplate`radial-gradient(650px circle at ${spotX} ${spotY}, rgb(var(--accent) / 0.13), transparent 60%)`;

  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width);
    my.set((e.clientY - r.top) / r.height);
  };

  return (
    <section id="top" onMouseMove={onMove} className="relative isolate overflow-hidden">
      <m.div aria-hidden="true" className="absolute inset-0 -z-10" style={{ background: spotlight }} />
      <m.div
        aria-hidden="true"
        className="absolute -right-40 -top-40 -z-10 h-[520px] w-[520px] rounded-full bg-accent/20 blur-[120px]"
        animate={{ x: [0, -60, 0], y: [0, 50, 0], scale: [1, 1.15, 1] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
      />
      <m.div
        aria-hidden="true"
        className="absolute -left-40 bottom-0 -z-10 h-[420px] w-[420px] rounded-full bg-amber-400/15 blur-[120px]"
        animate={{ x: [0, 70, 0], y: [0, -40, 0] }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="mx-auto max-w-7xl px-5 pb-16 pt-28 sm:px-8 sm:pt-36">
        <m.div {...rise(0)} className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <span className="label">Full Stack Developer · Bengaluru</span>
          <span className="inline-flex items-center gap-2 rounded-full border border-line/15 bg-bg-card px-3 py-1 text-xs font-medium">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60 motion-reduce:animate-none" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            Open to new roles
          </span>
        </m.div>

        <div className="mt-6 grid items-center gap-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h1 className="font-display text-[clamp(3.6rem,12vw,10rem)] font-semibold leading-[0.86] tracking-[-0.055em]">
              <span className="sr-only">Kalash Jain</span>
              <Name word="Kalash" start={0.1} />
              <br />
              <Name word="Jain" start={0.35} />
              <m.span
                aria-hidden="true"
                className="inline-block text-accent"
                initial={{ scale: 0, rotate: -90 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: "spring", stiffness: 260, damping: 12, delay: 0.75 }}
              >
                .
              </m.span>
            </h1>

            <m.p {...rise(0.55)} className="mt-8 font-display text-[clamp(1.5rem,3vw,2.5rem)] font-medium leading-[1.1] tracking-tight">
              <span className="sr-only">I build {ROLES.join(" ")}</span>
              <span aria-hidden="true">I build</span>
              <span aria-hidden="true" className="relative block h-[1.2em] overflow-hidden">
                <AnimatePresence mode="wait" initial={false}>
                  <m.span
                    key={role}
                    className="absolute left-0 top-0 whitespace-nowrap font-serif font-normal italic text-accent"
                    initial={{ y: "100%", opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: "-100%", opacity: 0 }}
                    transition={{ duration: 0.5, ease }}
                  >
                    {ROLES[role]}
                  </m.span>
                </AnimatePresence>
              </span>
            </m.p>

            <m.p {...rise(0.7)} className="mt-6 max-w-xl text-lg leading-relaxed text-text-secondary">
              I take products from idea to production: database, API, interface and deploy. By day I
              build fintech software at <strong className="font-semibold text-text-primary">Pazy</strong>.
              In my free time I ship apps like a money tracker that writes to your own Google Sheet
              and a guitar course for Indian learners.
            </m.p>

            <m.div {...rise(0.85)} className="mt-10 flex flex-wrap items-center gap-3">
              <Magnetic>
                <a href="#projects" className="btn-primary">
                  See my projects <span aria-hidden="true">↓</span>
                </a>
              </Magnetic>
              <Magnetic>
                <button type="button" onClick={() => copyEmail(toast)} className="btn-ghost">
                  Copy email
                </button>
              </Magnetic>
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

          <div className="lg:col-span-5">
            <ProjectDeck mx={mx} my={my} />
          </div>
        </div>

        <dl className="mt-20 grid grid-cols-2 border-y rule lg:grid-cols-4">
          <Fact i={0} label="Years shipping production code" value={<CountUp to={3} suffix="+" />} />
          <Fact i={1} label="Side projects built and shipped" value={<CountUp to={allProjects.length} />} />
          <Fact i={2} label="Live right now, so go and try them" value={<CountUp to={liveCount} />} />
          <Fact i={3} label="Bengaluru time (IST)" value={time} />
        </dl>
      </div>
    </section>
  );
}

function Name({ word, start }) {
  return (
    <span aria-hidden="true" className="inline-block whitespace-nowrap">
      {word.split("").map((ch, i) => (
        <span key={i} className="inline-block overflow-hidden pb-[0.06em] align-bottom -mb-[0.06em]">
          <m.span
            className="inline-block"
            initial={{ y: "105%", rotate: 8 }}
            animate={{ y: 0, rotate: 0 }}
            transition={{ duration: 0.9, delay: start + i * 0.05, ease }}
          >
            {ch}
          </m.span>
        </span>
      ))}
    </span>
  );
}

function Fact({ i, label, value }) {
  const borders = [
    "",
    "border-l rule pl-4 sm:pl-6",
    "border-t rule lg:border-l lg:border-t-0 lg:pl-6",
    "border-l border-t rule pl-4 sm:pl-6 lg:border-t-0",
  ][i];
  return (
    <m.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, delay: i * 0.08, ease }}
      className={`flex flex-col gap-2 py-6 pr-4 ${borders}`}
    >
      <dt className="order-2 text-sm leading-snug text-text-secondary">{label}</dt>
      <dd className="order-1 font-display text-4xl font-semibold tracking-tight sm:text-6xl">{value}</dd>
    </m.div>
  );
}

const STACKED = [
  { rotate: -10, x: "-10%", y: "8%" },
  { rotate: 7, x: "10%", y: "-4%" },
  { rotate: -1, x: "0%", y: "0%" },
];
const FANNED = [
  { rotate: -16, x: "-26%", y: "12%" },
  { rotate: 14, x: "26%", y: "-4%" },
  { rotate: 0, x: "0%", y: "-8%", scale: 1.05 },
];

function ProjectDeck({ mx, my }) {
  const [open, setOpen] = useState(false);
  const rotateX = useSpring(useTransform(my, [0, 1], [10, -10]), { stiffness: 120, damping: 16 });
  const rotateY = useSpring(useTransform(mx, [0, 1], [-14, 14]), { stiffness: 120, damping: 16 });
  const cards = [featured[1], featured[2], featured[0]];

  return (
    <m.a
      href="#projects"
      aria-label="Jump to my projects"
      onHoverStart={() => setOpen(true)}
      onHoverEnd={() => setOpen(false)}
      onFocus={() => setOpen(true)}
      onBlur={() => setOpen(false)}
      style={{ rotateX, rotateY, transformPerspective: 1200 }}
      className="relative mx-auto block aspect-[4/3.3] w-full max-w-[520px]"
    >
      <m.div
        className="absolute inset-0"
        animate={{ y: [0, -12, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      >
        {cards.map((p, i) => (
          <m.div
            key={p.name}
            className="card absolute inset-x-[8%] top-[10%] overflow-hidden shadow-lift"
            style={{ zIndex: i }}
            initial={{ opacity: 0, y: 160, rotate: 0 }}
            animate={{
              opacity: 1,
              ...(open ? FANNED[i] : STACKED[i]),
              transition: open
                ? { type: "spring", stiffness: 170, damping: 17 }
                : { type: "spring", stiffness: 120, damping: 16, delay: 0.5 + i * 0.12 },
            }}
          >
            <div className="flex items-center gap-1.5 border-b border-line/10 bg-bg-elevated px-3 py-2">
              <span className="h-2 w-2 rounded-full bg-line/20" />
              <span className="h-2 w-2 rounded-full bg-line/20" />
              <span className="h-2 w-2 rounded-full bg-line/20" />
              <span className="ml-2 truncate font-mono text-[10px] text-text-muted">{p.name}</span>
            </div>
            <img src={p.image} alt="" className="aspect-[16/10] w-full object-cover object-top" />
          </m.div>
        ))}
      </m.div>
      <m.span
        className="absolute inset-x-0 -bottom-2 z-10 mx-auto w-max whitespace-nowrap rounded-full bg-text-primary px-4 py-2 text-xs font-semibold text-bg shadow-lift"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2, duration: 0.6, ease }}
      >
        {open ? "Take a look ↓" : "Recent projects"}
      </m.span>
    </m.a>
  );
}

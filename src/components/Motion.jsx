import { Fragment, useEffect, useRef, useState } from "react";
import {
  animate,
  m,
  useInView,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";

export const ease = [0.22, 1, 0.36, 1];

export function Reveal({ as = "div", children, delay = 0, className = "", y = 40 }) {
  const Tag = m[as];
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.8, delay, ease }}
    >
      {children}
    </Tag>
  );
}

/** Words slide up out of a mask; `accent` words render in the serif italic. */
export function SplitWords({ text, accent = "", className = "", delay = 0 }) {
  const words = [
    ...text.split(" ").map((w) => [w, false]),
    ...(accent ? accent.split(" ").map((w) => [w, true]) : []),
  ];
  return (
    <span className={className}>
      <span className="sr-only">{`${text} ${accent}`.trim()}</span>
      {words.map(([w, isAccent], i) => (
        <Fragment key={i}>
          <span aria-hidden="true" className="-mx-[0.08em] -mb-[0.12em] inline-block overflow-hidden px-[0.08em] pb-[0.12em] align-bottom">
            <m.span
              className={`inline-block ${isAccent ? "font-serif font-normal italic tracking-[-0.01em] text-accent" : ""}`}
              initial={{ y: "110%" }}
              whileInView={{ y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: delay + i * (words.length > 8 ? 0.035 : 0.07), ease }}
            >
              {w}
            </m.span>
          </span>{" "}
        </Fragment>
      ))}
    </span>
  );
}

export function SectionHead({ index, label, title, accent, children }) {
  return (
    <div className="grid gap-4 border-t rule pt-6 lg:grid-cols-12 lg:gap-8">
      <Reveal as="p" className="label lg:col-span-3" y={12}>
        <span className="text-accent">{index}</span> / {label}
      </Reveal>
      <div className="lg:col-span-9">
        <h2 className="font-display text-[clamp(2.5rem,6vw,5rem)] font-semibold leading-[0.95] tracking-[-0.035em]">
          <SplitWords text={title} accent={accent} />
        </h2>
        {children ? <Reveal delay={0.2}>{children}</Reveal> : null}
      </div>
    </div>
  );
}

export function Magnetic({ children, strength = 0.3 }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 15 });
  const sy = useSpring(y, { stiffness: 220, damping: 15 });
  return (
    <m.span
      className="inline-block"
      style={{ x: sx, y: sy }}
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        x.set((e.clientX - r.left - r.width / 2) * strength);
        y.set((e.clientY - r.top - r.height / 2) * strength);
      }}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </m.span>
  );
}

/** 3D tilt toward the cursor with a soft glare. Wrap content that has its own rounded card. */
export function Tilt({ children, className = "", max = 7 }) {
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const gx = useMotionValue(50);
  const gy = useMotionValue(50);
  const rotateX = useSpring(rx, { stiffness: 180, damping: 18 });
  const rotateY = useSpring(ry, { stiffness: 180, damping: 18 });
  const glare = useMotionTemplate`radial-gradient(500px circle at ${gx}% ${gy}%, rgb(255 255 255 / 0.22), transparent 45%)`;

  return (
    <m.div
      className={`group/tilt relative [transform-style:preserve-3d] ${className}`}
      style={{ rotateX, rotateY, transformPerspective: 1100 }}
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;
        ry.set((px - 0.5) * max * 2);
        rx.set(-(py - 0.5) * max * 2);
        gx.set(px * 100);
        gy.set(py * 100);
      }}
      onMouseLeave={() => {
        rx.set(0);
        ry.set(0);
      }}
    >
      {children}
      <m.span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-3xl opacity-0 mix-blend-soft-light transition-opacity duration-300 group-hover/tilt:opacity-100"
        style={{ background: glare }}
      />
    </m.div>
  );
}

export function CountUp({ to, suffix = "" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const reduce = useReducedMotion();
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return undefined;
    if (reduce) {
      setValue(to);
      return undefined;
    }
    const controls = animate(0, to, {
      duration: 1.6,
      ease,
      onUpdate: (v) => setValue(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, reduce, to]);

  return (
    <span ref={ref}>
      {value}
      {suffix}
    </span>
  );
}

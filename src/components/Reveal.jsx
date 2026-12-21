import { m } from "framer-motion";

export default function Reveal({ as = "div", children, delay = 0, className = "" }) {
  const Tag = m[as];
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Tag>
  );
}

export function SectionHead({ index, label, title, children }) {
  return (
    <Reveal className="grid gap-4 border-t rule pt-6 lg:grid-cols-12 lg:gap-8">
      <p className="label lg:col-span-3">
        <span className="text-accent">{index}</span> / {label}
      </p>
      <div className="lg:col-span-9">
        <h2 className="font-display text-[clamp(2.25rem,5.5vw,4.5rem)] font-semibold leading-[0.95] tracking-[-0.03em]">
          {title}
        </h2>
        {children}
      </div>
    </Reveal>
  );
}

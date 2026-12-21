import { stack } from "../constants";

export default function Marquee() {
  const row = [...stack, ...stack];
  return (
    <div aria-hidden="true" className="overflow-hidden border-y rule bg-text-primary py-5 text-bg">
      <div className="flex w-max animate-marquee gap-10 whitespace-nowrap motion-reduce:animate-none">
        {row.map((item, i) => (
          <span key={i} className="flex items-center gap-10 font-display text-2xl font-semibold tracking-tight sm:text-3xl">
            {item}
            <span className="text-accent">✳</span>
          </span>
        ))}
      </div>
    </div>
  );
}

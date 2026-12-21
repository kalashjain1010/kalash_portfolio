import { stack } from "../constants";

const traits = [
  "Ships end to end",
  "Database to pixel",
  "Owns the problem",
  "Writes it down",
  "Open to new roles",
  "Based in Bengaluru",
];

function Row({ items, reverse, className }) {
  const row = [...items, ...items];
  return (
    <div className={`flex overflow-hidden py-4 ${className}`}>
      <div
        className={`flex w-max animate-marquee gap-10 whitespace-nowrap motion-reduce:animate-none ${
          reverse ? "[animation-direction:reverse]" : ""
        }`}
      >
        {row.map((item, i) => (
          <span key={i} className="flex items-center gap-10 font-display text-2xl font-semibold tracking-tight sm:text-4xl">
            {item}
            <span className="text-accent">✳</span>
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Marquee() {
  return (
    <div aria-hidden="true" className="relative my-10 overflow-hidden py-10">
      <Row items={stack} className="-rotate-2 scale-105 bg-text-primary text-bg" />
      <Row items={traits} reverse className="mt-6 rotate-1 scale-105 border-y rule bg-bg-card" />
    </div>
  );
}

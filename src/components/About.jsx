import { principles } from "../constants";
import { Reveal, SectionHead, SplitWords } from "./Motion";

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
      <SectionHead index="03" label="About" title="A bit" accent="about me." />

      <div className="mt-14 grid gap-12 lg:grid-cols-12">
        <blockquote className="font-serif text-[clamp(2rem,3.6vw,3rem)] italic leading-[1.1] tracking-tight lg:col-span-5">
          <SplitWords text="“The unglamorous parts are my favourite: the edge case, the slow query, the export that times out.”" />
        </blockquote>

        <Reveal delay={0.1} className="space-y-5 text-lg leading-relaxed text-text-secondary lg:col-span-7">
          <p>
            I'm Kalash, a full-stack developer in Bengaluru. I studied computer science, shipped my
            first production app with a bootcamp team in 2023, and haven't stopped building since.
          </p>
          <p>
            Most of my ideas start as a personal itch: tracking my own spending, learning guitar
            theory, or running a party game for friends. I design, build and deploy each one
            myself, which keeps my product sense sharp and my code honest.
          </p>
          <p>
            Today I work across the stack at Pazy. Next, I want a product team where I can own
            meaningful problems and keep growing alongside strong engineers.
          </p>
        </Reveal>
      </div>

      <h3 className="label mt-20">How I work</h3>
      <ul className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {principles.map((p, i) => (
          <Reveal as="li" key={p.title} delay={i * 0.06} className="border-t-2 border-text-primary pt-5">
            <p className="font-display text-xl font-semibold tracking-tight">{p.title}</p>
            <p className="mt-2 leading-relaxed text-text-secondary">{p.body}</p>
          </Reveal>
        ))}
      </ul>

      <Reveal className="mt-16 flex flex-col gap-2 rounded-3xl border border-line/10 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
        <div>
          <p className="label">Education</p>
          <p className="mt-2 font-display text-xl font-semibold">B.Tech in Computer Science and Engineering</p>
          <p className="text-text-secondary">Shri Vaishnav Vidyapeeth Vishwavidyalaya, Indore</p>
        </div>
        <p className="font-mono text-sm text-text-muted">2020 – 2024</p>
      </Reveal>
    </section>
  );
}

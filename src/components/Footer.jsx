import { RESUME_URL, socials } from "../constants";
import { useIstTime } from "../lib";

export default function Footer() {
  const time = useIstTime();
  return (
    <footer className="overflow-hidden border-t rule">
      <div className="mx-auto max-w-7xl overflow-hidden px-5 pt-14 sm:px-8">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
            {socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noreferrer" className="text-text-secondary hover:text-text-primary">
                  {s.label}
                </a>
              </li>
            ))}
            <li>
              <a href={RESUME_URL} target="_blank" rel="noreferrer" className="text-text-secondary hover:text-text-primary">
                Résumé
              </a>
            </li>
          </ul>
          <div className="font-mono text-xs text-text-muted sm:text-right">
            <p>Bengaluru · {time} IST</p>
            <p className="mt-1">Designed and built by me with React, Tailwind CSS and Framer Motion.</p>
          </div>
        </div>
        <p
          aria-hidden="true"
          className="mt-12 select-none whitespace-nowrap font-display text-[23vw] font-bold leading-[0.75] tracking-[-0.06em] text-text-primary/[0.07] lg:text-[17rem]"
        >
          kalash jain
        </p>
      </div>
      <div className="border-t rule">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 text-xs text-text-muted sm:px-8">
          <p>© {new Date().getFullYear()} Kalash Jain</p>
          <a href="#top" className="hover:text-text-primary">
            Back to top <span aria-hidden="true">↑</span>
          </a>
        </div>
      </div>
    </footer>
  );
}

import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { RESUME_URL, featured, navLinks, projects, socials } from "../constants";
import { copyEmail, scrollToId } from "../lib";
import { useToast } from "./Toast";

const open = (url) => window.open(url, "_blank", "noopener,noreferrer");

export default function CommandPalette({ isOpen, onClose, dark, onToggleTheme }) {
  const toast = useToast();
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef(null);
  const restoreRef = useRef(null);

  const items = useMemo(
    () => [
      ...navLinks.map((l) => ({ group: "Go to", label: l.title, run: () => scrollToId(l.id) })),
      { group: "Actions", label: "Copy email address", run: () => copyEmail(toast) },
      { group: "Actions", label: dark ? "Switch to light theme" : "Switch to dark theme", run: onToggleTheme },
      { group: "Actions", label: "Open résumé", run: () => open(RESUME_URL) },
      ...[...featured, ...projects]
        .filter((p) => p.live)
        .map((p) => ({ group: "Projects", label: p.name, run: () => open(p.live) })),
      ...socials.map((s) => ({ group: "Elsewhere", label: s.label, run: () => open(s.href) })),
    ],
    [dark, onToggleTheme, toast]
  );

  const q = query.trim().toLowerCase();
  const results = q ? items.filter((i) => `${i.group} ${i.label}`.toLowerCase().includes(q)) : items;

  useLayoutEffect(() => {
    if (!isOpen) return undefined;
    restoreRef.current = document.activeElement;
    inputRef.current?.focus();
    return () => {
      setQuery("");
      setActive(0);
      restoreRef.current?.focus?.({ preventScroll: true });
    };
  }, [isOpen]);

  useEffect(() => setActive(0), [query]);

  if (!isOpen) return null;

  const run = (item) => {
    onClose();
    item.run();
  };

  const onKeyDown = (e) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((a) => (results.length ? (a + 1) % results.length : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => (results.length ? (a - 1 + results.length) % results.length : 0));
    } else if (e.key === "Enter" && results[active]) {
      e.preventDefault();
      run(results[active]);
    } else if (e.key === "Escape") {
      e.preventDefault();
      onClose();
    } else if (e.key === "Tab") {
      e.preventDefault();
    }
  };

  return (
    <div className="fixed inset-0 z-[90] flex items-start justify-center bg-black/40 px-4 pt-[12vh] backdrop-blur-sm" onMouseDown={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Command menu"
        onMouseDown={(e) => e.stopPropagation()}
        className="card w-full max-w-lg overflow-hidden shadow-lift"
      >
        <input
          ref={inputRef}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={onKeyDown}
          placeholder="Search sections, projects, links…"
          role="combobox"
          aria-expanded="true"
          aria-controls="palette-list"
          aria-activedescendant={results[active] ? `palette-${active}` : undefined}
          aria-label="Search commands"
          className="w-full border-b border-line/10 bg-transparent px-5 py-4 text-base outline-none placeholder:text-text-muted"
        />
        <ul id="palette-list" role="listbox" aria-label="Commands" className="max-h-[50vh] overflow-y-auto p-2">
          {results.length === 0 ? (
            <li className="px-3 py-6 text-center text-sm text-text-muted">No matches.</li>
          ) : (
            results.map((item, i) => (
              <li
                key={`${item.group}-${item.label}`}
                id={`palette-${i}`}
                role="option"
                aria-selected={i === active}
                onMouseMove={() => setActive(i)}
                onClick={() => run(item)}
                className={`flex cursor-pointer items-center justify-between rounded-xl px-3 py-2.5 text-sm ${
                  i === active ? "bg-text-primary text-bg" : "text-text-primary"
                }`}
              >
                <span>{item.label}</span>
                <span className={`font-mono text-[10px] uppercase tracking-widest ${i === active ? "text-bg/70" : "text-text-muted"}`}>
                  {item.group}
                </span>
              </li>
            ))
          )}
        </ul>
        <p className="border-t border-line/10 px-5 py-2.5 font-mono text-[10px] text-text-muted">
          ↑ ↓ to move · Enter to open · Esc to close
        </p>
      </div>
    </div>
  );
}

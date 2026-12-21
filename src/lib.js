import { useEffect, useState } from "react";
import { EMAIL } from "./constants";

export const shortcutLabel =
  typeof navigator !== "undefined" && /Mac|iPhone|iPad/.test(navigator.userAgent)
    ? "⌘K"
    : "Ctrl K";

const istFormat = new Intl.DateTimeFormat("en-IN", {
  timeZone: "Asia/Kolkata",
  hour: "2-digit",
  minute: "2-digit",
  hour12: false,
});

export function useIstTime() {
  const [time, setTime] = useState(() => istFormat.format(new Date()));
  useEffect(() => {
    const id = setInterval(() => setTime(istFormat.format(new Date())), 30_000);
    return () => clearInterval(id);
  }, []);
  return time;
}

export async function copyEmail(toast) {
  try {
    await navigator.clipboard.writeText(EMAIL);
    toast.success(`Copied ${EMAIL} to your clipboard.`);
  } catch {
    window.location.href = `mailto:${EMAIL}`;
  }
}

export function scrollToId(id) {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.getElementById(id)?.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
}

export const hostOf = (url) => new URL(url).host;

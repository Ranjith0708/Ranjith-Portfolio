import React, { useEffect, useRef, useState, createContext, useContext } from "react";
import { profile } from "../data/profile";

export const ToastCtx = createContext<(m: string) => void>(() => {});
export const useToast = () => useContext(ToastCtx);

const paths: Record<string, string> = {
  term: "M4 17l6-6-6-6M12 19h8", folder: "M3 6h6l2 2h10v11H3z", mail: "M3 5h18v14H3zM3 6l9 7 9-7",
  user: "M12 12a4 4 0 100-8 4 4 0 000 8zM4 21c0-4 4-6 8-6s8 2 8 6", code: "M8 6l-6 6 6 6M16 6l6 6-6 6",
  work: "M3 7h18v13H3zM8 7V4h8v3", award: "M12 15a6 6 0 100-12 6 6 0 000 12zM9 14l-2 8 5-3 5 3-2-8",
  file: "M6 2h9l5 5v15H6zM14 2v6h6M12 11v7M9 15l3 3 3-3", menu: "M3 6h18M3 12h18M3 18h18", x: "M5 5l14 14M19 5L5 19",
  sun: "M12 16a4 4 0 100-8 4 4 0 000 8zM12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M5 19l1.5-1.5M17.5 6.5L19 5",
  moon: "M20 14A8 8 0 1110 4a7 7 0 0010 10z", up: "M12 19V5M5 12l7-7 7 7", copy: "M9 9h11v11H9zM5 15H4V4h11v1",
};
export const Icon = ({ n, s = 18 }: { n: string; s?: number }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={paths[n]} /></svg>
);

export function useInView<T extends Element>() {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const o = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); o.disconnect(); } }, { threshold: 0.15 });
    o.observe(el); return () => o.disconnect();
  }, []);
  return [ref, seen] as const;
}

export function Section({ id, num, title, children }: { id: string; num: string; title: string; children: React.ReactNode }) {
  const [ref, seen] = useInView<HTMLElement>();
  return (
    <section id={id} ref={ref} className="py-20 max-w-5xl scroll-mt-14" aria-labelledby={id + "-h"}>
      <h2 id={id + "-h"} className="heading">{num}. {title}</h2>
      <div className={"reveal " + (seen ? "in" : "")}>{children}</div>
    </section>
  );
}

export async function copyText(t: string) {
  try { await navigator.clipboard.writeText(t); return true; } catch {
    const a = document.createElement("textarea"); a.value = t; document.body.appendChild(a); a.select();
    const ok = document.execCommand("copy"); a.remove(); return ok;
  }
}

export function ExtLink({ href, label, className = "btn" }: { href: string; label: string; className?: string }) {
  const toast = useToast();
  return href
    ? <a className={className} href={href} target="_blank" rel="noreferrer">{label}</a>
    : <button type="button" className={className + " pending"} onClick={() => toast(`${label}: link not added yet`)}>{label}</button>;
}

export function ResumeButton({ className = "btn", children }: { className?: string; children: React.ReactNode }) {
  const toast = useToast();
  return profile.resumeUrl
    ? <a className={className} href={profile.resumeUrl} target="_blank" rel="noopener noreferrer">{children}</a>
    : <button type="button" className={className} onClick={() => toast("Resume not added yet")}>{children}</button>;
}

export function EmailLink() {
  const toast = useToast();
  return profile.email
    ? <a className="btn" href={"mailto:" + profile.email}>Email</a>
    : <button type="button" className="btn pending" onClick={() => toast("Email address not added yet")}>Email</button>;
}

export const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });

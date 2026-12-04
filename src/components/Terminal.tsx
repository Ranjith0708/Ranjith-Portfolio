import React, { useEffect, useRef, useState } from "react";
import { profile, about } from "../data/profile";
import { skills } from "../data/skills";
import { projects } from "../data/projects";
import { experience } from "../data/experience";

const COMMANDS = ["help", "about", "skills", "projects", "experience", "contact", "resume", "clear"];
function run(cmd: string): string[] {
  switch (cmd) {
    case "help": return ["Available commands:", "  " + COMMANDS.join("  ")];
    case "about": return [profile.name + " · " + profile.title, profile.summary, ...about.map(a => "- " + a.title)];
    case "skills": return skills.map(s => `${s.category}: ${s.items.map(i => i[0]).join(", ")}`);
    case "projects": return projects.map(p => `${p.name}/  [${p.stack.join(", ")}]  ${p.overview}`);
    case "experience": return experience.map(e => `${e.company} · ${e.role} · ${e.period}`);
    case "contact": return ["email:    " + (profile.email || "[not added yet]"), "github:   " + (profile.github || "[not added yet]"), "linkedin: " + (profile.linkedin || "[not added yet]")];
    case "resume":
      if (!profile.resumeUrl) return ["resume.pdf: not added yet"];
      window.open(profile.resumeUrl, "_blank", "noopener,noreferrer");
      return ["Opening resume in a new tab...", "If nothing opened, use ./download_resume.pdf."];
    default: return [`command not found: ${cmd}. Type 'help'.`];
  }
}

export default function Terminal() {
  const [log, setLog] = useState<{ t: string; c?: boolean }[]>([{ t: "Terminal active. Type 'help'." }]);
  const [value, setValue] = useState("");
  const [hist, setHist] = useState<string[]>([]);
  const [at, setAt] = useState(-1);
  const box = useRef<HTMLDivElement>(null), input = useRef<HTMLInputElement>(null);
  useEffect(() => { if (box.current) box.current.scrollTop = box.current.scrollHeight; }, [log]);
  const exec = (raw: string) => {
    const c = raw.trim().toLowerCase(); setValue(""); setAt(-1);
    if (!c) return;
    setHist(h => [c, ...h]);
    if (c === "clear") return setLog([]);
    const out = run(c);
    setLog(l => [...l, { t: "~> " + c, c: true }, ...out.map(t => ({ t }))]);
  };
  const hint = value ? COMMANDS.find(c => c.startsWith(value.toLowerCase()) && c !== value.toLowerCase()) : undefined;
  const key = (e: React.KeyboardEvent) => {
    if (e.key === "Tab" && hint) { e.preventDefault(); setValue(hint); }
    if (e.key === "ArrowUp" || e.key === "ArrowDown") {
      e.preventDefault();
      const n = Math.max(-1, Math.min(hist.length - 1, at + (e.key === "ArrowUp" ? 1 : -1)));
      setAt(n); setValue(n < 0 ? "" : hist[n]);
    }
  };
  return (
    <div className="terminal" onClick={() => { if (!getSelection()?.toString()) input.current?.focus({ preventScroll: true }); }}>
      <div ref={box} className="log" role="log" aria-live="polite">
        {log.map((l, i) => <div key={i} className={l.c ? "accent" : ""}>{l.t}</div>)}
      </div>
      <form className="prompt" onSubmit={e => { e.preventDefault(); exec(value); }}>
        <span className="accent">~&gt;</span>
        <span className="field">
          <span className="ghost" aria-hidden="true"><span className="invisible">{value}</span><span className="cursor sm" />{hint && <span className="dim"> Tab: {hint}</span>}</span>
          <input ref={input} value={value} onChange={e => setValue(e.target.value)} onKeyDown={key} aria-label="Terminal command" autoCapitalize="off" autoCorrect="off" autoComplete="off" spellCheck={false} enterKeyHint="go" />
        </span>
      </form>
      <div className="chips">{COMMANDS.map(c => <button key={c} type="button" onClick={() => exec(c)}>{c}</button>)}</div>
    </div>
  );
}

import React, { useState } from "react";
import { skills } from "../data/skills";
import { Section } from "../components/ui";

export default function Skills() {
  const [open, setOpen] = useState("");
  return (
    <Section id="skills" num="02" title="SKILLS.LOAD()">
      <p className="muted mb-6">Hover, focus or tap a technology for a short description.</p>
      <div className="grid gap-4 md:grid-cols-2">
        {skills.map(g => (
          <div key={g.category} className="card">
            <h3>{g.category}</h3>
            <div className="flex flex-wrap gap-2 mt-3">
              {g.items.map(([n, d]) => (
                <button key={n} className={"chip " + (open === n ? "on" : "")} aria-describedby={"tip-" + n.replace(/\W/g, "")}
                  onMouseEnter={() => setOpen(n)} onMouseLeave={() => setOpen("")} onFocus={() => setOpen(n)} onBlur={() => setOpen("")} onClick={() => setOpen(n)}>{n}</button>
              ))}
            </div>
            <div className="tip mono" aria-live="polite">
              {g.items.map(([n, d]) => <span key={n} id={"tip-" + n.replace(/\W/g, "")} className={open === n ? "" : "invisible"}><b className="accent">{n}</b> — {d}</span>)}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}

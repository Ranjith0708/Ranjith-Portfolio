import React, { useState } from "react";
import { experience } from "../data/experience";
import { Section } from "../components/ui";

export default function Experience() {
  const [open, setOpen] = useState<number[]>([0]);
  return (
    <Section id="experience" num="03" title="CAREER.TRACE()">
      <ol className="timeline">
        {experience.map((e, i) => { const on = open.includes(i); return (
          <li key={e.company}>
            <div className="card">
              <button className="expander" aria-expanded={on} aria-controls={"exp" + i} onClick={() => setOpen(on ? open.filter(x => x !== i) : [...open, i])}>
                <span><strong>{e.company}</strong> <span className="muted">· {e.role}</span><br /><span className="mono dim text-sm">{e.period}</span></span>
                <span className="mono accent">{on ? "[-]" : "[+]"}</span>
              </button>
              <div id={"exp" + i} className={"exp-collapse " + (on ? "open" : "")}><div>
                {([["Key responsibilities", e.responsibilities], ["Technical contributions", e.contributions], ["Achievements", e.achievements]] as [string, string[]][]).map(([h, l]) =>
                  <div key={h} className="mt-4"><h4 className="mono accent text-sm">{h}</h4><ul className="list">{l.map(x => <li key={x}>{x}</li>)}</ul></div>)}
              </div></div>
            </div>
          </li>); })}
      </ol>
    </Section>
  );
}

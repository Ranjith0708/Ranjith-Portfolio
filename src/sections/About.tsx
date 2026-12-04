import React from "react";
import { profile, about, journey } from "../data/profile";
import { useInView, useToast } from "../components/ui";
import { useTyped } from "./Hero";

const lines = ["> Executing profile_init.sh...", "> Loading user data...", "> SUCCESS: " + profile.name];
const facts = [["Location", profile.location], ["Target", profile.target], ["Core Stack", profile.coreStack]];

export default function About() {
  const [ref, seen] = useInView<HTMLDivElement>();
  const full = lines.join("\n");
  const typed = useTyped(full, 55, seen);
  const done = typed.length === full.length;
  const shown = typed.split("\n");
  return (
    <section id="about" className="py-20 max-w-5xl scroll-mt-14" aria-labelledby="about-h">
      <h2 id="about-h" className="heading">01. SYSTEM.INIT()</h2>
      <div ref={ref} className="boot">
        <p className="sr-only">{full}</p>
        <div aria-hidden="true">
          {lines.map((l, i) => (
            <div key={i} className="line">
              <span>{shown[i] ?? ""}</span>
              {i === shown.length - 1 && <span className="cursor" />}
              <span className="invisible">{l.slice((shown[i] ?? "").length)}</span>
            </div>
          ))}
        </div>
        <dl className={"facts " + (done ? "in" : "")}>
          {facts.map(([k, v]) => <div key={k}><dt>{k}:</dt> <dd>{v}</dd></div>)}
        </dl>
      </div>
      <p className="mt-12 muted leading-7 max-w-3xl">{profile.summary}</p>
      <div className="grid gap-4 mt-8 md:grid-cols-2">
        {about.map(a => <article key={a.file} className="card"><div className="mono dim text-sm">cat {a.file}</div><h3>{a.title}</h3><p className="muted">{a.text}</p></article>)}
      </div>
      <h3 className="mono accent mt-10 mb-4">$ git log --career</h3>
      <ol className="mono space-y-3">{journey.map(j => <li key={j.what} className="border-l-2 pl-4 line-c"><span className="dim">{j.when}</span><br />{j.what}</li>)}</ol>
    </section>
  );
}

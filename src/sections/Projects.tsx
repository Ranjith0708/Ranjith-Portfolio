import React, { useEffect, useRef, useState } from "react";
import { projects, Project } from "../data/projects";
import { Section, ExtLink } from "../components/ui";
import Diagram from "../components/Diagram";

function Modal({ p, close }: { p: Project; close: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => { ref.current?.showModal(); document.body.style.overflow = "hidden"; return () => { document.body.style.overflow = ""; }; }, []);
  const block = (h: string, c: React.ReactNode) => <div className="mt-6"><h4 className="mono accent mb-2">// {h}</h4>{c}</div>;
  const list = (l: string[]) => <ul className="list">{l.map(x => <li key={x}>{x}</li>)}</ul>;
  return (
    <dialog ref={ref} className="modal" aria-labelledby="m-h" onClose={close} onClick={e => { if (e.target === ref.current) ref.current?.close(); }}>
      <div className="p-5 md:p-8">
        <div className="flex justify-between gap-4 items-start"><h3 id="m-h" className="text-2xl font-bold">{p.name}</h3><button className="btn" onClick={() => ref.current?.close()}>Close</button></div>
        {block("Overview", <p className="muted">{p.overview}</p>)}
        {block("Problem statement", <p className="muted">{p.problem}</p>)}
        {block("Solution", <p className="muted">{p.solution}</p>)}
        {block("Architecture (select a component)", <Diagram p={p} />)}
        {block("Technology stack", <div className="flex flex-wrap gap-2">{p.stack.map(s => <span key={s} className="chip">{s}</span>)}</div>)}
        {block("Major features", list(p.features))}
        {block("Technical challenges", list(p.challenges))}
        <div className="flex flex-wrap gap-3 mt-8"><ExtLink href={p.github} label="GitHub repository" /><ExtLink href={p.demo} label="Live demo" /></div>
      </div>
    </dialog>
  );
}

export default function Projects() {
  const cats = ["All", ...Array.from(new Set(projects.flatMap(p => p.categories)))];
  const [cat, setCat] = useState("All");
  const [open, setOpen] = useState<Project | null>(null);
  return (
    <Section id="projects" num="04" title="PROJECTS.LIST()">
      <div className="flex flex-wrap gap-2 mb-6" role="group" aria-label="Filter projects">{cats.map(c => <button key={c} className={"chip " + (cat === c ? "on" : "")} aria-pressed={cat === c} onClick={() => setCat(c)}>{c}</button>)}</div>
      <div className="grid gap-4 md:grid-cols-2">
        {projects.filter(p => cat === "All" || p.categories.includes(cat)).map(p => (
          <article key={cat + p.id} className="card pop spot" onPointerMove={e => { const r = e.currentTarget.getBoundingClientRect(); e.currentTarget.style.setProperty("--x", e.clientX - r.left + "px"); e.currentTarget.style.setProperty("--y", e.clientY - r.top + "px"); }}>
            <div className="mono dim text-sm">~/projects/{p.id}</div><h3 className="text-xl">{p.name}</h3>
            <p className="muted my-3">{p.overview}</p>
            <ul className="list mb-4">{p.features.map(f => <li key={f}>{f}</li>)}</ul>
            <div className="mono text-xs accent mb-4">{p.stack.join(" · ")}</div>
            <button className="btn mt-auto" onClick={() => setOpen(p)} aria-label={"View details for " + p.name}>View details</button>
          </article>))}
      </div>
      {open && <Modal p={open} close={() => setOpen(null)} />}
    </Section>
  );
}

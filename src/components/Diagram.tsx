import React, { useState } from "react";
import type { Project } from "../data/projects";

export default function Diagram({ p }: { p: Project }) {
  const [sel, setSel] = useState(p.nodes[0].id);
  const get = (id: string) => p.nodes.find(n => n.id === id)!;
  const node = get(sel);
  return (
    <div>
      <div className="overflow-x-auto">
        <svg viewBox="0 0 700 230" className="diagram" role="group" aria-label={p.name + " architecture"}>
          {p.edges.map(([a, b]) => { const s = get(a), t = get(b), v = s.x === t.x; const down = t.y > s.y;
            const d = v ? `M${s.x + 70} ${down ? s.y + 48 : s.y}L${t.x + 70} ${down ? t.y : t.y + 48}` : `M${s.x + 140} ${s.y + 24}L${t.x} ${t.y + 24}`;
            return <path key={a + b} d={d} className={"edge " + (sel === a || sel === b ? "on" : "")} />; })}
          {p.nodes.map(n => (
            <g key={n.id} tabIndex={0} role="button" aria-pressed={sel === n.id} className={"node " + (sel === n.id ? "on" : "")}
              onClick={() => setSel(n.id)} onKeyDown={e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setSel(n.id); } }}>
              <rect x={n.x} y={n.y} width="140" height="48" rx="4" /><text x={n.x + 70} y={n.y + 29} textAnchor="middle">{n.label}</text>
            </g>))}
        </svg>
      </div>
      <p className="mono text-sm mt-2" aria-live="polite"><b className="accent">{node.label}:</b> {node.info}</p>
    </div>
  );
}

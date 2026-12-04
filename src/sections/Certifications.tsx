import React from "react";
import { certifications } from "../data/certifications";
import { Section } from "../components/ui";

export default function Certifications() {
  return (
    <Section id="certifications" num="05" title="AWARDS.VERIFY()">
      <div className="space-y-3">
        {certifications.map(c => (
          <details key={c.title} className="card">
            <summary><span><span className="mono dim text-sm">{c.kind}</span><br /><strong>{c.title}</strong></span></summary>
            <dl className="mt-3 mono text-sm space-y-1">{c.details.map(([k, v]) => <div key={k}><dt className="inline dim">{k}: </dt><dd className="inline">{v}</dd></div>)}</dl>
          </details>))}
      </div>
    </Section>
  );
}

import React, { useState } from "react";
import { profile } from "../data/profile";
import { Section, ExtLink, ResumeButton, Icon, copyText, useToast } from "../components/ui";

type F = { name: string; email: string; message: string };
const empty: F = { name: "", email: "", message: "" };
const check = (f: F) => {
  const e: Partial<F> = {};
  if (f.name.trim().length < 2) e.name = "Enter your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim())) e.email = "Enter a valid email address.";
  if (f.message.trim().length < 10) e.message = "Write at least 10 characters.";
  return e;
};

export default function Contact() {
  const [f, setF] = useState(empty);
  const [err, setErr] = useState<Partial<F>>({});
  const [state, setState] = useState<{ s: "idle" | "busy" | "ok" | "fail"; m?: string }>({ s: "idle" });
  const toast = useToast();
  const [draft, setDraft] = useState("");
  const submit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    setDraft("");
    const e = check(f); setErr(e);
    const first = Object.keys(e)[0]; if (first) { document.getElementById("f-" + first)?.focus(); return; }
    if (!profile.formEndpoint) {
      if (!profile.email) return setState({ s: "fail", m: "Message not sent: this form has no destination configured yet." });
      const url = "https://mail.google.com/mail/?view=cm&fs=1&to=" + encodeURIComponent(profile.email)
        + "&su=" + encodeURIComponent("Portfolio message from " + f.name.trim())
        + "&body=" + encodeURIComponent(f.message + "\n\nFrom: " + f.name.trim() + " (" + f.email.trim() + ")");
      setDraft(url);
      const tab = window.open(url, "_blank");
      if (tab) tab.opener = null;
      return setState({ s: "ok", m: "Press Send in Gmail to deliver your message." });
    }
    setState({ s: "busy" });
    const ctl = new AbortController(), t = setTimeout(() => ctl.abort(), 10000);
    try {
      const r = await fetch(profile.formEndpoint, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(f), signal: ctl.signal });
      if (!r.ok) throw new Error();
      setF(empty); setState({ s: "ok", m: "Message sent. Thank you." });
    } catch { setState({ s: "fail", m: "Message could not be sent. Check your connection and try again." }); }
    finally { clearTimeout(t); }
  };
  const field = (k: keyof F, label: string) => {
    const props = { id: "f-" + k, value: f[k], "aria-invalid": !!err[k], "aria-describedby": err[k] ? "e-" + k : undefined,
      onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => { setF({ ...f, [k]: e.target.value }); setErr({ ...err, [k]: undefined }); } };
    return <div><label htmlFor={"f-" + k} className="mono text-sm dim">{label}</label>
      {k === "message" ? <textarea rows={5} {...props} /> : <input type={k === "email" ? "email" : "text"} autoComplete={k} {...props} />}
      {err[k] && <p id={"e-" + k} className="error">{err[k]}</p>}</div>;
  };
  return (
    <Section id="contact" num="06" title="CONTACT.OPEN()">
      <div className="grid gap-6 md:grid-cols-2">
        <form className="card space-y-4" onSubmit={submit} noValidate>
          {field("name", "name")}{field("email", "email")}{field("message", "message")}
          <button className="btn solid" disabled={state.s === "busy"}>{state.s === "busy" ? "Sending..." : "Send message"}</button>
          <p role="status" className={state.s === "fail" ? "error" : "accent"}>{state.m}</p>
          {draft && <a className="btn" href={draft} target="_blank" rel="noopener noreferrer">Open Gmail draft</a>}
        </form>
        <div className="card space-y-4">
          <div><div className="mono dim text-sm">email</div>
            <div className="flex items-center gap-3 mt-1 flex-wrap"><span className="break-all">{profile.email || "[your email]"}</span>
              <button className="btn" onClick={async () => { if (!profile.email) return toast("Email address not added yet"); toast(await copyText(profile.email) ? "Email copied" : "Copy failed"); }}><Icon n="copy" s={14} /> Copy</button></div></div>
          <div className="flex flex-wrap gap-3"><ExtLink href={profile.linkedin} label="LinkedIn" /><ExtLink href={profile.github} label="GitHub" /><ResumeButton>Download Resume</ResumeButton></div>
        </div>
      </div>
    </Section>
  );
}

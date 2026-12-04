import React, { useCallback, useEffect, useState } from "react";
import { profile } from "./data/profile";
import { Icon, ResumeButton, ToastCtx, go } from "./components/ui";
import Terminal from "./components/Terminal";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Skills from "./sections/Skills";
import Experience from "./sections/Experience";
import Projects from "./sections/Projects";
import Certifications from "./sections/Certifications";
import Contact from "./sections/Contact";

const nav = [["home", "term"], ["about", "user"], ["skills", "code"], ["experience", "work"], ["projects", "folder"], ["certifications", "award"], ["contact", "mail"]];

export default function App() {
  const [active, setActive] = useState("home");
  const [menu, setMenu] = useState(false);
  const [top, setTop] = useState(false);
  const [msg, setMsg] = useState("");
  const [theme, setTheme] = useState(() => { try { return localStorage.getItem("theme") || "dark"; } catch { return "dark"; } });
  useEffect(() => { document.documentElement.dataset.mode = theme; try { localStorage.setItem("theme", theme); } catch {} }, [theme]);
  useEffect(() => {
    const on = () => {
      setTop(scrollY > 600);
      let cur = "home";
      for (const [id] of nav) { const el = document.getElementById(id); if (el && el.getBoundingClientRect().top < innerHeight * 0.35) cur = id; }
      if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) cur = "contact";
      setActive(cur);
    };
    on(); addEventListener("scroll", on, { passive: true }); return () => removeEventListener("scroll", on);
  }, []);
  useEffect(() => { if (!msg) return; const t = setTimeout(() => setMsg(""), 2800); return () => clearTimeout(t); }, [msg]);
  const toast = useCallback((m: string) => setMsg(m), []);
  const themeBtn = <button className="iconbtn" onClick={() => setTheme(theme === "dark" ? "light" : "dark")} aria-label={"Switch to " + (theme === "dark" ? "light" : "dark") + " theme"}><Icon n={theme === "dark" ? "sun" : "moon"} /></button>;
  return (
    <ToastCtx.Provider value={toast}>
      <button className="skip" onClick={() => { go("about"); document.getElementById("main")?.focus({ preventScroll: true }); }}>Skip to content</button>
      <header className="mobilebar">
        <strong className="logo sm">{profile.initials}.</strong>
        <div className="flex gap-2">{themeBtn}<button className="iconbtn" aria-label="Menu" aria-expanded={menu} aria-controls="side" onClick={() => setMenu(!menu)}><Icon n={menu ? "x" : "menu"} /></button></div>
      </header>
      <aside id="side" className={"side " + (menu ? "open" : "")} onKeyDown={e => e.key === "Escape" && setMenu(false)}>
        <div className="flex justify-between items-start"><div><div className="logo">{profile.initials}.</div><div className="mono dim text-sm mt-3 mb-6">{profile.handle}</div></div><span className="hidden lg:block">{themeBtn}</span></div>
        <nav aria-label="Main">{nav.map(([id, ic]) => <button key={id} className={"navlink " + (active === id ? "on" : "")} aria-current={active === id ? "true" : undefined} onClick={() => { setMenu(false); go(id); }}><Icon n={ic} />cd /{id}</button>)}</nav>
        <ResumeButton className="resume"><Icon n="file" />./download_resume.pdf</ResumeButton>
        <div className="sideterm"><Terminal /></div>
      </aside>
      <main id="main" tabIndex={-1} className="main">
        <Hero /><About /><Skills /><Experience /><Projects />
        <Certifications /><Contact />
        <footer className="mono dim text-sm py-8">© {new Date().getFullYear()} {profile.name}</footer>
      </main>
      {top && <button className="totop iconbtn" aria-label="Back to top" onClick={() => go("home")}><Icon n="up" /></button>}
      <div className={"toast mono " + (msg ? "show" : "")} role="status">{msg}</div>
    </ToastCtx.Provider>
  );
}

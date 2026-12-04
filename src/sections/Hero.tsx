import React, { useEffect, useState } from "react";
import { profile } from "../data/profile";
import { ResumeButton, ExtLink, EmailLink, go } from "../components/ui";

const code = `@RestController
@RequestMapping("/api/engineer")
class ProfileController {

    @GetMapping
    Engineer me() {
        return new Engineer(
            "${profile.name}",
            "Java Full Stack Engineer",
            List.of("Spring Boot", "Kafka",
                    "PostgreSQL"));
    }
}`;

export function useTyped(text: string, speed: number, active = true) {
  const reduce = typeof matchMedia !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;
  const [n, setN] = useState(reduce ? text.length : 0);
  useEffect(() => {
    if (!active || n >= text.length) return;
    const t = setTimeout(() => setN(n + 1), speed); return () => clearTimeout(t);
  }, [n, active, text, speed]);
  return text.slice(0, n);
}

export default function Hero() {
  const title = useTyped("Java Full Stack Engineer", 70);
  const src = useTyped(code, 18);
  return (
    <section id="home" className="min-h-screen grid items-center gap-10 py-24 xl:grid-cols-2 max-w-6xl">
      <div>
        <p className="dim mono">&gt; hello, I am</p>
        <p className="text-2xl mt-2 font-semibold">{profile.name}</p>
        <h1 className="title" aria-label="Java Full Stack Engineer"><span aria-hidden="true">{title}<span className="cursor" /></span></h1>
        <p className="mt-3 mono accent">{profile.title} · {profile.experience}</p>
        <p className="mt-5 max-w-xl muted leading-7">I build applications and APIs with Java, Spring Boot, microservices, Kafka and PostgreSQL.</p>
        <div className="flex flex-wrap gap-3 mt-8">
          <ResumeButton className="btn solid">Download Resume</ResumeButton>
          <button className="btn" onClick={() => go("projects")}>Explore Projects</button>
        </div>
        <div className="flex flex-wrap gap-3 mt-4"><ExtLink href={profile.github} label="GitHub" /><ExtLink href={profile.linkedin} label="LinkedIn" /><EmailLink /></div>
      </div>
      <div className="panel min-w-0" aria-label="Java code sample">
        <div className="bar mono">ProfileController.java</div>
        <pre className="code"><span>{src}<span className="cursor sm" /></span><span className="invisible">{code.slice(src.length)}</span></pre>
      </div>
    </section>
  );
}

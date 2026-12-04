// Builds dist/index.html (one self-contained file).
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import * as esbuild from "esbuild";
import { compile } from "tailwindcss";
const require = createRequire(import.meta.url);
const files = fs.readdirSync("src", { recursive: true }).filter(f => f.endsWith(".tsx"));
const candidates = [...new Set(files.flatMap(f => fs.readFileSync(path.join("src", f), "utf8").split(/[\s"'`{}<>=;]+/)))];
const tw = await compile(fs.readFileSync("src/styles.css", "utf8"), {
  base: process.cwd(),
  loadStylesheet: async (id) => { const p = require.resolve(id === "tailwindcss" ? "tailwindcss/index.css" : id); return { path: p, base: path.dirname(p), content: fs.readFileSync(p, "utf8") }; },
});
const css = tw.build(candidates);
const out = await esbuild.build({ entryPoints: ["src/main.tsx"], bundle: true, minify: true, write: false, jsx: "automatic", define: { "process.env.NODE_ENV": '"production"' }, nodePaths: (process.env.NODE_PATH || "").split(":").filter(Boolean) });
const js = out.outputFiles[0].text.replace(/<\/script/gi, "<\\/script");
fs.mkdirSync("dist", { recursive: true });
fs.writeFileSync("dist/index.html", fs.readFileSync("index.template.html", "utf8").replace("/*CSS*/", () => css).replace("/*JS*/", () => js));
if (fs.existsSync("public")) fs.cpSync("public", "dist", { recursive: true });
console.log("dist/index.html", Math.round(fs.statSync("dist/index.html").size / 1024) + " KB");

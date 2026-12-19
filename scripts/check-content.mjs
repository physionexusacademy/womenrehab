#!/usr/bin/env node
// Checks that the content hangs together: every exercise named in a women's collection or a starter programme exists in the 3D library,
// and every exercise that offers the camera check has a camera specification. Fails the deploy when it does not.
import fs from "node:fs";
import path from "node:path";
const root = process.cwd();
const ids = new Set();
for (const f of fs.readdirSync(path.join(root, "public/rehabverse-data"))) {
  if (f.endsWith(".json")) for (const e of JSON.parse(fs.readFileSync(path.join(root, "public/rehabverse-data", f), "utf8"))) ids.add(e.id);
}
const problems = [];
const read = (p) => fs.readFileSync(path.join(root, p), "utf8");
const collections = read("src/lib/rehabverse/women-collections.ts");
for (const m of collections.matchAll(/ids: \[([^\]]*)\]/g)) for (const id of m[1].match(/"[a-z0-9-]+"/g) ?? []) if (!ids.has(id.slice(1, -1))) problems.push(`women-collections: unknown exercise ${id}`);
const templates = read("src/lib/rehabverse/templates.ts");
for (const m of templates.matchAll(/\{ id: "([a-z0-9-]+)", sets:/g)) if (!ids.has(m[1])) problems.push(`templates: unknown exercise ${m[1]}`);
const fc = read("src/lib/formcheck/ids.ts");
for (const id of fc.match(/"[a-z0-9-]+"/g) ?? []) if (!ids.has(id.slice(1, -1))) problems.push(`formcheck ids: unknown exercise ${id}`);
const specs = ["specs-lumbar", "specs-cervical", "specs-thoracic", "specs-women", "specs"].map((n) => { try { return read(`src/lib/formcheck/${n}.ts`); } catch { return ""; } }).join("\n");
for (const id of (fc.match(/"[a-z0-9-]+"/g) ?? []).map((x) => x.slice(1, -1))) if (!specs.includes(`"${id}"`)) problems.push(`formcheck ids: no camera spec for ${id}`);
if (problems.length) { console.error("Content problems:\n" + problems.join("\n")); process.exit(1); }
console.log(`Content OK: ${ids.size} exercises, collections, programmes and camera list all consistent.`);

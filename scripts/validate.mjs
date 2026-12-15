import { readdir, readFile } from "node:fs/promises";
import { spawnSync } from "node:child_process";
import path from "node:path";

const ignored = new Set([".git", "node_modules", "dist", "artifacts"]);
const errors = [];
const jsonFiles = [];
const jsFiles = [];

async function walk(dir) {
  let entries;
  try { entries = await readdir(dir, { withFileTypes: true }); }
  catch { return; }

  for (const entry of entries) {
    if (ignored.has(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) await walk(full);
    else if (entry.isFile()) {
      if (entry.name.endsWith(".json")) jsonFiles.push(full);
      if (entry.name.endsWith(".js") || entry.name.endsWith(".mjs")) jsFiles.push(full);
    }
  }
}

await walk(".");
for (const file of jsonFiles) {
  try { JSON.parse(await readFile(file, "utf8")); }
  catch (error) { errors.push(`${file}: ${error.message}`); }
}
for (const file of jsFiles) {
  const result = spawnSync(process.execPath, ["--check", file], { encoding: "utf8" });
  if (result.status !== 0) errors.push(`${file}: ${result.stderr || result.stdout}`);
}

if (errors.length) {
  console.error("Validation failed:");
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}
console.log(`Validation passed: ${jsonFiles.length} JSON file(s), ${jsFiles.length} JavaScript file(s).`);
console.log("Note: syntax validation does not prove Minecraft runtime compatibility.");

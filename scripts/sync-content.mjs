#!/usr/bin/env node
// Refresh the JSON snapshot in /content from a running site whose database is up.
//
//   npm run sync:content                         -> http://localhost:3000
//   npm run sync:content -- https://example.com  -> any deployed copy of this site
//   SYNC_BASE_URL=https://example.com npm run sync:content
//
// Writes nothing unless all four endpoints answer from the database
// (x-content-source: db) and pass validation. Node 18+, no dependencies.
import { mkdir, readFile, rename, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const CONTENT_DIR = path.join(ROOT, "content");
const BASE_URL = (process.argv[2] || process.env.SYNC_BASE_URL || "http://localhost:3000").replace(/\/+$/, "");
const TIMEOUT_MS = 15_000;

const SOURCES = [
  { file: "projects.json", endpoint: "/api/projects", kind: "list" },
  { file: "services.json", endpoint: "/api/services", kind: "list" },
  { file: "experience.json", endpoint: "/api/experience", kind: "list" },
  { file: "settings.json", endpoint: "/api/settings", kind: "settings" },
];

// Never written to disk even if an endpoint ever returned them
const FORBIDDEN_KEYS = ["adminPasswordHash", "password", "token", "secret"];

function findForbiddenKey(value) {
  if (Array.isArray(value)) {
    for (const item of value) {
      const hit = findForbiddenKey(item);
      if (hit) return hit;
    }
  } else if (value && typeof value === "object") {
    for (const [key, inner] of Object.entries(value)) {
      if (FORBIDDEN_KEYS.some((bad) => key.toLowerCase().includes(bad.toLowerCase()))) return key;
      const hit = findForbiddenKey(inner);
      if (hit) return hit;
    }
  }
  return null;
}

async function fetchSource({ endpoint, kind }) {
  const url = BASE_URL + endpoint;
  let res;
  try {
    res = await fetch(url, { headers: { accept: "application/json" }, signal: AbortSignal.timeout(TIMEOUT_MS) });
  } catch (error) {
    throw new Error(`${url}: request failed (${error.cause?.code ?? error.name ?? "error"})`);
  }
  if (!res.ok) throw new Error(`${url}: HTTP ${res.status}`);

  const source = res.headers.get("x-content-source");
  if (source !== "db") {
    throw new Error(`${url}: x-content-source is "${source ?? "missing"}", expected "db" (refusing to snapshot a fallback)`);
  }

  let data;
  try {
    data = await res.json();
  } catch {
    throw new Error(`${url}: response is not valid JSON`);
  }

  if (kind === "list") {
    if (!Array.isArray(data)) throw new Error(`${url}: expected an array`);
    if (data.some((row) => !row || typeof row !== "object" || typeof row.id !== "number")) {
      throw new Error(`${url}: every row needs a numeric id`);
    }
    data = data.filter((row) => row.status === "Published");
  } else {
    if (!data || typeof data !== "object" || Array.isArray(data)) throw new Error(`${url}: expected one object`);
  }

  const forbidden = findForbiddenKey(data);
  if (forbidden) throw new Error(`${url}: contains forbidden key "${forbidden}"`);
  return data;
}

async function currentCount(file, kind) {
  try {
    const parsed = JSON.parse(await readFile(path.join(CONTENT_DIR, file), "utf8"));
    if (kind === "list") return Array.isArray(parsed) ? parsed.length : "invalid";
    return parsed && typeof parsed === "object" ? `${Object.keys(parsed).length} keys` : "invalid";
  } catch {
    return "missing";
  }
}

async function main() {
  console.log(`[sync] reading from ${BASE_URL}`);

  // 1. Fetch and validate everything first; any failure aborts before writing
  const results = [];
  for (const src of SOURCES) {
    const data = await fetchSource(src);
    results.push({ ...src, data });
  }

  // 2. Write temp files, then rename them into place
  await mkdir(CONTENT_DIR, { recursive: true });
  const temps = [];
  try {
    for (const r of results) {
      const tmp = path.join(CONTENT_DIR, `.${r.file}.${process.pid}.tmp`);
      await writeFile(tmp, JSON.stringify(r.data, null, 2) + "\n", "utf8");
      temps.push({ ...r, tmp, before: await currentCount(r.file, r.kind) });
    }
    for (const t of temps) await rename(t.tmp, path.join(CONTENT_DIR, t.file));
  } catch (error) {
    await Promise.all(temps.map((t) => rm(t.tmp, { force: true })));
    throw error;
  }

  for (const t of temps) {
    const after = t.kind === "list" ? t.data.length : `${Object.keys(t.data).length} keys`;
    console.log(`[sync] ${t.file.padEnd(16)} before: ${String(t.before).padEnd(8)} after: ${after}`);
  }
  console.log("[sync] done. Review with `git diff content` and commit.");
}

main().catch((error) => {
  console.error(`[sync] failed, nothing was written: ${error.message}`);
  process.exit(1);
});

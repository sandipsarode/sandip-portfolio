// Exports every image listed in content/work.ts from its Figma frame into /public.
//
// Usage:
//   FIGMA_TOKEN=figd_xxx node scripts/export-figma.mjs            # missing images only
//   FIGMA_TOKEN=figd_xxx node scripts/export-figma.mjs --force    # re-export everything
//   FIGMA_TOKEN=figd_xxx node scripts/export-figma.mjs --scale 1.5
//
// Token: Figma → Settings → Security → Personal access tokens (scope: File content, read-only).
// Each image's `frame` in work.ts must match a top-level frame name in the Figma file.
// Files are picked by folder: /work/meda/* → MEDA, /work/siemens/* → Siemens,
// /work/attendance/* → SpeedIn Attendance.

import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const token = process.env.FIGMA_TOKEN;
if (!token) {
  console.error("Set FIGMA_TOKEN (Figma → Settings → Security → Personal access tokens).");
  process.exit(1);
}
const args = process.argv.slice(2);
const force = args.includes("--force");
const scaleArg = args.indexOf("--scale");
const scale = scaleArg >= 0 ? Number(args[scaleArg + 1]) : 2;

const work = fs.readFileSync(path.join(root, "content/work.ts"), "utf8");

const fileKey = (constName) => {
  const m = work.match(new RegExp(`${constName}\\s*=\\s*"https://www\\.figma\\.com/design/([A-Za-z0-9]+)/`));
  if (!m) throw new Error(`Could not find ${constName} in content/work.ts`);
  return m[1];
};
const files = {
  meda: fileKey("MEDA_FIGMA"),
  siemens: fileKey("SIEMENS_FIGMA"),
  attendance: fileKey("ATTENDANCE_FIGMA"),
};

// Every { src: "/work/...", ..., frame: "..." } pair, de-duplicated by src.
const wanted = new Map();
for (const m of work.matchAll(/src:\s*"(\/work\/([^/"]+)\/[^"]+)"[^{}]*?frame:\s*"([^"]+)"/g)) {
  const [, src, folder, frame] = m;
  if (!files[folder]) continue;
  if (!force && fs.existsSync(path.join(root, "public", src))) continue;
  wanted.set(src, { src, folder, frame });
}
if (wanted.size === 0) {
  console.log("All images already exist. Use --force to re-export.");
  process.exit(0);
}

const norm = (s) => s.normalize("NFKC").replace(/[\u2012-\u2015]/g, "-").replace(/\s+/g, " ").trim().toLowerCase();

async function figma(url) {
  const res = await fetch(`https://api.figma.com/v1${url}`, { headers: { "X-Figma-Token": token } });
  if (!res.ok) throw new Error(`Figma ${res.status} on ${url}: ${await res.text()}`);
  return res.json();
}

let failed = 0;
for (const [folder, key] of Object.entries(files)) {
  const jobs = [...wanted.values()].filter((j) => j.folder === folder);
  if (jobs.length === 0) continue;

  // Pages → frames (and frames inside sections).
  const doc = await figma(`/files/${key}?depth=3`);
  const frames = new Map();
  const walk = (node) => {
    for (const child of node.children ?? []) {
      if (["FRAME", "COMPONENT", "COMPONENT_SET", "INSTANCE"].includes(child.type)) {
        if (!frames.has(norm(child.name))) frames.set(norm(child.name), child.id);
      } else if (child.type === "SECTION") {
        walk(child);
      }
    }
  };
  for (const page of doc.document.children) walk(page);

  const matched = [];
  for (const job of jobs) {
    const id = frames.get(norm(job.frame));
    if (id) matched.push({ ...job, id });
    else {
      failed++;
      console.warn(`✗ ${job.src}: no frame named "${job.frame}" in ${doc.name}`);
    }
  }
  if (matched.length === 0) continue;

  const ids = [...new Set(matched.map((j) => j.id))];
  const { images } = await figma(`/images/${key}?ids=${encodeURIComponent(ids.join(","))}&format=png&scale=${scale}`);

  for (const job of matched) {
    const url = images[job.id];
    if (!url) {
      failed++;
      console.warn(`✗ ${job.src}: Figma returned no render for "${job.frame}"`);
      continue;
    }
    const out = path.join(root, "public", job.src);
    fs.mkdirSync(path.dirname(out), { recursive: true });
    const res = await fetch(url);
    if (!res.ok) {
      failed++;
      console.warn(`✗ ${job.src}: download failed (${res.status})`);
      continue;
    }
    fs.writeFileSync(out, Buffer.from(await res.arrayBuffer()));
    console.log(`✓ ${job.src}  ←  ${job.frame}`);
  }
}
process.exit(failed ? 1 : 0);

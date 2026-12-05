// Local pre-publish check. Run with: npm run check
// Fails if activities.json is broken, a listed activity file is missing, a page in
// docs/activities/ is missing the site's security policy or isn't an engine-built case,
// or another page is published.
import { readFileSync, readdirSync, existsSync, statSync } from "node:fs";
import { createRequire } from "node:module";
import { join, dirname, relative } from "node:path";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);
const { validateSettings } = require("../docs/assets/validate.js");

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const docs = join(root, "docs");
const activitiesDir = join(docs, "activities");
const errors = [];
const warnings = [];

// 1. Settings file
let data;
try {
  data = JSON.parse(readFileSync(join(docs, "data", "activities.json"), "utf8"));
} catch (err) {
  errors.push(`docs/data/activities.json could not be read as JSON: ${err.message}`);
}

const referenced = new Set();
if (data) {
  const result = validateSettings(data);
  errors.push(...result.errors.map((e) => `activities.json: ${e}`));
  for (const a of data.activities || []) {
    if (!a || typeof a.path !== "string") continue;
    referenced.add(a.path);
    if (!existsSync(join(docs, a.path))) {
      const msg = `activities.json: "${a.id}" points to ${a.path}, which does not exist.`;
      (a.status === "available" ? errors : warnings).push(msg);
    }
  }
}

// 2. Everything published under docs/activities/
// Cases are published readable. A page still encrypted from the old access-code setup is
// flagged so it can be rebuilt from its case file.
const isEncrypted = (html) => html.includes("staticryptConfig");
const isEngineBuilt = (html) => html.includes('<script id="ethos-case"') && !html.includes("{{CASE_JSON}}");
const hasPolicy = (html) => /<meta\s+http-equiv="Content-Security-Policy"\s+content="default-src 'none';/.test(html);

function checkActivityPage(rel, html) {
  if (!hasPolicy(html)) {
    errors.push(`${rel} has no Content-Security-Policy. Rebuild it with tools/build-activity.mjs.`);
  }
  if (isEncrypted(html)) {
    warnings.push(`${rel} still asks for an access code. Rebuild it from its case file with tools/build-activity.mjs.`);
  } else if (!isEngineBuilt(html)) {
    errors.push(`${rel} is not a case built with tools/build-activity.mjs.`);
  }
}

function walk(dir, skip = []) {
  return readdirSync(dir).flatMap((name) => {
    if (skip.includes(name)) return [];
    const full = join(dir, name);
    return statSync(full).isDirectory() ? walk(full, skip) : [full];
  });
}

if (existsSync(activitiesDir)) {
  for (const file of walk(activitiesDir)) {
    const rel = relative(docs, file).split("\\").join("/");
    if (/\.html?$/i.test(rel)) {
      checkActivityPage(rel, readFileSync(file, "utf8"));
      if (!referenced.has(rel)) warnings.push(`${rel} is published but not listed in activities.json.`);
    } else if (!name(rel).startsWith(".")) {
      warnings.push(`${rel} is a supporting file. Prefer self-contained cases.`);
    }
  }
}

function name(p) {
  return p.split("/").pop();
}

// 3. Other published pages: only the homepage, with its security policy
for (const file of walk(docs)) {
  const rel = relative(docs, file).split("\\").join("/");
  if (!/\.html?$/i.test(rel) || rel.startsWith("activities/")) continue;
  if (rel !== "index.html") {
    errors.push(`docs/${rel} is published but is not the homepage or an activity. Remove it.`);
  } else if (!hasPolicy(readFileSync(file, "utf8"))) {
    errors.push("docs/index.html has lost its Content-Security-Policy meta tag.");
  }
}

// 4. Private authoring files that don't belong in the public repository
for (const forbidden of ["originals", ".env"]) {
  if (existsSync(join(root, forbidden))) errors.push(`${forbidden} must not be inside the repository.`);
}

for (const w of warnings) console.warn(`warning: ${w}`);
for (const e of errors) console.error(`error: ${e}`);
if (errors.length) {
  console.error(`\nCheck failed with ${errors.length} error(s).`);
  process.exit(1);
}
console.log(`Check passed${warnings.length ? ` with ${warnings.length} warning(s)` : ""}.`);

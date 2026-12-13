/**
 * PDFBzy tool-page bilingual conversion driver.
 * Usage: node scripts/apply-i18n.cjs <slug>
 * Reads a per-page recipe from scripts/i18n-recipes/<slug>.cjs and performs
 * EXACT string replacements (no regex) to avoid boundary-eating bugs.
 * Each recipe exports: { anchor, L, replaces: [[from, to], ...] }
 *  - anchor: the exact function-body opening line to insert L after
 *  - L: the literal L-definition block (with correct indentation)
 *  - replaces: exact string pairs applied with split/join (all occurrences)
 */
const fs = require("fs");
const path = require("path");

const slug = process.argv[2];
if (!slug) {
  console.error("usage: node scripts/apply-i18n.cjs <slug>");
  process.exit(1);
}

const recipePath = path.join(__dirname, "i18n-recipes", `${slug}.cjs`);
const pagePath = path.join(__dirname, "..", "src", "app", "[locale]", slug, "page.tsx");

const recipe = require(recipePath);
let src = fs.readFileSync(pagePath, "utf8");

if (recipe.importLine && src.includes(recipe.importLine.find) && !src.includes("next-intl")) {
  src = src.replace(recipe.importLine.find, recipe.importLine.find + recipe.importLine.add);
}

if (!src.includes("const L = {")) {
  const idx = src.indexOf(recipe.anchor);
  if (idx < 0) {
    console.error(`ANCHOR NOT FOUND for ${slug}: ${JSON.stringify(recipe.anchor)}`);
    process.exit(1);
  }
  const lineEnd = src.indexOf("\n", idx);
  src = src.slice(0, lineEnd + 1) + recipe.L + src.slice(lineEnd + 1);
}

let applied = 0;
const missed = [];

// Protect the L-definition block from replaces: to-values like `L.splitBtn`
// must never be re-applied inside the L object itself (self-reference bug).
const LSTART = "  const L = {";
const LEND = "\n  };\n";
let lStart = src.indexOf(LSTART);
let lBlock = "";
let rest = src;
if (lStart >= 0) {
  const lEnd = src.indexOf(LEND, lStart);
  lBlock = src.slice(lStart, lEnd + LEND.length);
  rest = src.slice(0, lStart) + "\u0000LBLOCK\u0000" + src.slice(lEnd + LEND.length);
}

for (const [from, to] of recipe.replaces) {
  if (!rest.includes(from)) {
    missed.push(from.slice(0, 60));
    continue;
  }
  rest = rest.split(from).join(to);
  applied++;
}

src = rest.replace("\u0000LBLOCK\u0000", lBlock);

fs.writeFileSync(pagePath, src);
console.log(`${slug}: L inserted, ${applied}/${recipe.replaces.length} replaces applied`);
if (missed.length) {
  console.log("MISSED:");
  for (const m of missed) console.log("  - " + m);
}

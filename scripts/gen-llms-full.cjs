/**
 * Generate llms-full.txt for Aixuno PDF (pdf.aixuno.com) from the static
 * export in out/. Run after `next build` (CI does this automatically).
 *
 * Aggregates the English (en) and Chinese (zh) editions. Korean (ko) pages
 * share the English long-form content, so they are not duplicated here.
 *
 * Usage:
 *   node scripts/gen-llms-full.cjs            # writes out/llms-full.txt
 *   node scripts/gen-llms-full.cjs --public   # also writes public/llms-full.txt
 */
const fs = require("fs");
const path = require("path");

const OUT = path.join(__dirname, "..", "out");
const BASE = "https://pdf.aixuno.com";
const TODAY = new Date().toISOString().slice(0, 10);
const LOCALES = ["en", "zh"];

function listPages(localeDir, prefix) {
  const pages = [];
  if (!fs.existsSync(localeDir)) return pages;
  const walk = (dir, rel) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      if (entry.isDirectory()) {
        walk(path.join(dir, entry.name), rel ? `${rel}/${entry.name}` : entry.name);
      } else if (entry.name === "index.html") {
        pages.push({ file: path.join(dir, entry.name), rel });
      }
    }
  };
  walk(localeDir, "");
  return pages.map((p) => ({
    ...p,
    url: `${BASE}/${prefix}${p.rel ? p.rel + "/" : ""}`,
  })).sort((a, b) => a.rel.localeCompare(b.rel, "en", { numeric: true }));
}

function decodeEntities(s) {
  return s
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&nbsp;/g, " ");
}

function extractTitle(html) {
  const m = html.match(/<title[^>]*>([\s\S]*?)<\/title>/);
  return m ? decodeEntities(m[1]).trim() : "";
}

function extractDescription(html) {
  const m = html.match(/<meta\s+name="description"\s+content="([\s\S]*?)"\s*\/??>/);
  return m ? decodeEntities(m[1]).trim() : "";
}

function stripNoisyBlocks(html) {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, "")
    .replace(/<style[\s\S]*?<\/style>/gi, "")
    .replace(/<svg[\s\S]*?<\/svg>/gi, "")
    .replace(/<noscript[\s\S]*?<\/noscript>/gi, "")
    .replace(/<template[\s\S]*?<\/template>/gi, "");
}

function htmlToText(html) {
  let text = html
    .replace(/<\/(p|h1|h2|h3|h4|h5|h6|li|tr|div|section|article|blockquote|dd|dt)>/gi, "\n")
    .replace(/<(br|hr)\s*\/?>/gi, "\n")
    .replace(/<[^>]+>/g, "");
  text = decodeEntities(text);
  return text
    .split("\n")
    .map((l) => l.replace(/\s+/g, " ").trim())
    .filter((l) => l.length > 0)
    .join("\n");
}

function extractBodyText(html) {
  let cleaned = stripNoisyBlocks(html);
  const h1 = cleaned.search(/<h1[\s>]/i);
  const footer = cleaned.toLowerCase().lastIndexOf("<footer");
  let slice = cleaned;
  if (h1 >= 0 && (footer < 0 || footer > h1)) {
    slice = cleaned.slice(h1, footer > 0 ? footer : undefined);
  } else if (footer > 0) {
    slice = cleaned.slice(0, footer);
  }
  return htmlToText(slice);
}

function extractFaqJsonLd(html) {
  const faqs = [];
  const re = /<script\s+type="application\/ld\+json"\s*>([\s\S]*?)<\/script>/g;
  let m;
  while ((m = re.exec(html))) {
    try {
      const json = JSON.parse(m[1]);
      if (json && json["@type"] === "FAQPage" && Array.isArray(json.mainEntity)) {
        for (const item of json.mainEntity) {
          if (item && item.name && item.acceptedAnswer && item.acceptedAnswer.text) {
            faqs.push({ q: item.name, a: item.acceptedAnswer.text });
          }
        }
      }
    } catch {
      /* malformed JSON-LD, skip */
    }
  }
  return faqs;
}

function pageSection(page) {
  const html = fs.readFileSync(page.file, "utf8");
  const title = extractTitle(html);
  const desc = extractDescription(html);
  const body = extractBodyText(html);
  const faqs = extractFaqJsonLd(html);

  const lines = [];
  lines.push(`## ${title || page.url}`);
  lines.push("");
  lines.push(`URL: ${page.url}`);
  if (desc) {
    lines.push(`Summary: ${desc}`);
    lines.push("");
  }
  if (body) {
    lines.push(body);
    lines.push("");
  }
  if (faqs.length > 0) {
    const probe = faqs[0].q.slice(0, 12);
    const alreadyVisible = body.includes(probe);
    if (!alreadyVisible) {
      lines.push("FAQ:");
      for (const f of faqs) {
        lines.push(`Q: ${f.q}`);
        lines.push(`A: ${f.a}`);
        lines.push("");
      }
    }
  }
  return lines.join("\n").trim() + "\n";
}

function main() {
  if (!fs.existsSync(OUT)) {
    console.error("out/ not found — run `npm run build` first.");
    process.exit(1);
  }
  const sections = [];
  const toc = [];
  let count = 0;

  for (const locale of LOCALES) {
    const pages = listPages(path.join(OUT, locale), locale === "en" ? "en/" : "zh/");
    for (const page of pages) {
      const html = fs.readFileSync(page.file, "utf8");
      const title = extractTitle(html);
      toc.push(`- [${title || page.url}](${page.url})`);
      sections.push(pageSection(page));
      count++;
    }
  }

  const header = [
    "# Aixuno PDF — complete content reference",
    "",
    "> Free browser-based PDF tools: merge, split, compress, rotate, sign, unlock, OCR and convert PDF files. Documents are processed locally in the browser and are never uploaded to an Aixuno server.",
    "> Full text of every public page on https://pdf.aixuno.com, generated for language models.",
    "> The condensed index is at https://pdf.aixuno.com/llms.txt.",
    `> Generated ${TODAY}. ${count} pages (English en/ and Chinese zh/ editions; the Korean ko/ edition shares the English long-form content).`,
    "",
    "## Contents",
    "",
    ...toc,
    "",
    "---",
    "",
  ].join("\n");

  const out = header + sections.join("\n---\n\n");
  const outFile = path.join(OUT, "llms-full.txt");
  fs.writeFileSync(outFile, out);
  console.log(`out/llms-full.txt written (${count} pages, ${out.length} bytes)`);

  if (process.argv.includes("--public")) {
    const pubFile = path.join(__dirname, "..", "public", "llms-full.txt");
    fs.writeFileSync(pubFile, out);
    console.log("public/llms-full.txt written (committed reference copy)");
  }
}

main();

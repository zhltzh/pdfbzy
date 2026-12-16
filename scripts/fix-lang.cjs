/**
 * Post-build fix: static export renders every page through the root layout,
 * whose <html lang> cannot vary by locale at build time. This script rewrites
 * the lang attribute (and matching og:locale) for the non-en subtrees, and
 * marks untranslated zh-clone pages as noindex so search engines never index
 * Chinese descriptions under en/ko/ja/fr/de URLs.
 * Run via "npm run postbuild" (after "next build").
 */
const fs = require("fs");
const path = require("path");

const OUT = path.join(__dirname, "..", "out");

function walk(dir, cb) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, cb);
    else if (entry.isFile()) cb(full);
  }
}

// locale 子树 → (html lang, og:locale)
const SUBTREES = {
  zh: ['<html lang="zh-CN">', 'zh_CN'],
  ko: ['<html lang="ko">', 'ko_KR'],
  ja: ['<html lang="ja">', 'ja_JP'],
  fr: ['<html lang="fr">', 'fr_FR'],
  de: ['<html lang="de">', 'de_DE'],
};

// ja/fr/de 子树与 ko 的 guides 正文仍是英文回退（工具仅 en/zh/ko 完整翻译，
// guides 仅 en/zh），标记 noindex 防止软重复内容被收录；sitemap 同步收敛。
const NOINDEX_PREFIXES = ["ja", "fr", "de", "ko/guides", "ko/about", "ko/contact", "ko/privacy", "ko/terms", "ko/disclaimer"];

const markNoindex = (html) => {
  if (/<meta\s+name="robots"\s+content="noindex/.test(html)) return html;
  const noindexTag = '<meta name="robots" content="noindex, follow"/>';
  // replace any existing robots meta whatever its content
  if (/<meta\s+name="robots"\s+content="[^"]*"\s*\/?>/.test(html)) {
    return html.replace(/<meta\s+name="robots"\s+content="[^"]*"\s*\/?>/, noindexTag);
  }
  // otherwise insert right after <head>
  return html.replace(/<head>/, `<head>${noindexTag}`);
};

let fixed = 0;
for (const [dir, [langTag, ogLocale]] of Object.entries(SUBTREES)) {
  let count = 0;
  walk(path.join(OUT, dir), (file) => {
    if (!file.endsWith(".html")) return;
    let html = fs.readFileSync(file, "utf8");
    const before = html;
    html = html.replace(/<html lang="en">/, langTag);
    html = html.replace(
      /property="og:locale" content="en_US"/,
      `property="og:locale" content="${ogLocale}"`
    );
    if (html !== before) {
      fs.writeFileSync(file, html);
      count++;
    }
  });
  console.log(`fix-lang: ${count} ${dir} pages updated`);
  fixed += count;
}

let noindexed = 0;
for (const prefix of NOINDEX_PREFIXES) {
  const dir = path.join(OUT, prefix);
  if (!fs.existsSync(dir)) continue;
  walk(dir, (file) => {
    if (!file.endsWith(".html")) return;
    const html = fs.readFileSync(file, "utf8");
    const out = markNoindex(html);
    if (out !== html) {
      fs.writeFileSync(file, out);
      noindexed++;
    }
  });
}
console.log(`fix-lang: ${noindexed} untranslated clone pages marked noindex`);

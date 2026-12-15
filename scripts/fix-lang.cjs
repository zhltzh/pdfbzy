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

// 未翻译的 zh 克隆页：正文与 meta 都是中文，挂在非 zh 路由上。
// ja/fr/de 的首页与工具目录页已本地化（messages + tools COPY），
// 工具页走英文内容层，可收录；guides 与法务/about 页正文未翻译，noindex。
// noindex + follow：不被收录，但站内链接权重仍可传递给 zh 正主。
// 翻译完成后把对应前缀从这里删掉即可恢复收录。
const NOINDEX_PREFIXES = [
  "en/guides/",
  "ko/guides/",
  "ja/guides/",
  "fr/guides/",
  "de/guides/",
  "en/about/",
  "ko/about/",
  "ja/about/",
  "fr/about/",
  "de/about/",
  "en/privacy/",
  "ko/privacy/",
  "ja/privacy/",
  "fr/privacy/",
  "de/privacy/",
  "en/terms/",
  "ko/terms/",
  "ja/terms/",
  "fr/terms/",
  "de/terms/",
  "en/contact/",
  "ko/contact/",
  "ja/contact/",
  "fr/contact/",
  "de/contact/",
];

const markNoindex = (html) => {
  if (/<meta\s+name="robots"\s+content="noindex/.test(html)) return html;
  const noindexTag = '<meta name="robots" content="noindex, follow" />';
  if (/<meta\s+name="robots"\s+content="index, follow"\s*\/>/.test(html)) {
    return html.replace(/<meta\s+name="robots"\s+content="index, follow"\s*\/>/, noindexTag);
  }
  return html.replace(/(<meta\s+charset="[^"]*"\s*\/>)/, `$1\n    ${noindexTag}`);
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

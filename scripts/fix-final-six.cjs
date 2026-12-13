/** 按实际上下文修复 6 处残留 */
const fs = require("fs");
const path = require("path");
const B = path.join(__dirname, "..", "src", "app", "[locale]");

function fix(file, pairs) {
  const P = path.join(B, file, "page.tsx");
  let c = fs.readFileSync(P, "utf8");
  const NL = c.includes("\r\n") ? "\r\n" : "\n";
  const T = (s) => s.replace(/\n/g, NL);
  let n = 0;
  for (const [from, to] of pairs) {
    const f = T(from), t = T(to);
    if (c.includes(f)) { c = c.split(f).join(t); n++; }
    else console.log(`  MISS(${file}): ` + from.trim().slice(0, 28));
  }
  fs.writeFileSync(P, c);
  console.log(`${file}: ${n}/${pairs.length}`);
}

fix("create-blank-pdf", [
  ["              纸张尺寸\n            </label>", "              {L.paperSize}\n            </label>"],
  ["              页面方向\n            </label>", "              {L.orientation}\n            </label>"],
  ["                {Math.round(finalSize.height / 2.8346)} mm）· 共 {effectivePageCount} 页", "                {Math.round(finalSize.height / 2.8346)} mm）· {L.pagesTotal(effectivePageCount)}"],
  ["                创建空白 PDF\n              </span>", "                {L.create}\n              </span>"],
  ["    pageCount: isZh ? \"页数（1-100）\" : \"Pages (1-100)\",", "    pageCount: isZh ? \"页数（1-100）\" : \"Pages (1-100)\",\n    pagesTotal: (n: number) => (isZh ? `共 ${n} 页` : `${n} pages`),"],
]);

fix("sign-pdf", [
  ["                      签名位置\n                    </label>", "                      {L.sigPos}\n                    </label>"],
]);

fix("page-number", [
  ["              自动为每一页添加页码。支持页眉页脚六种位置、三种{L.fmtLabel}，可自定义{L.startLabel}和字号。", "              {L.tipBody}"],
]);

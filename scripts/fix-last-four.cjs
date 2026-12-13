/** create-blank-pdf / sign-pdf / page-number / compress-pdf / reorder JSX 残留修复 */
const fs = require("fs");
const path = require("path");
const B = path.join(__dirname, "..", "src", "app", "[locale]");

function fix(file, pairs) {
  const P = path.join(B, file, "page.tsx");
  let c = fs.readFileSync(P, "utf8");
  const NL = c.includes("\r\n") ? "\r\n" : "\n";
  const T = (s) => s.replace(/\n/g, NL);
  let n = 0;
  const miss = [];
  for (const [from, to] of pairs) {
    const f = T(from), t = T(to);
    if (c.includes(f)) { c = c.split(f).join(t); n++; }
    else miss.push(from.trim().slice(0, 30));
  }
  fs.writeFileSync(P, c);
  console.log(`${file}: ${n}/${pairs.length} applied`);
  miss.forEach((m) => console.log("  MISS: " + m));
  return n;
}

// create-blank-pdf
fix("create-blank-pdf", [
  ["                纸张尺寸\n              </label>", "                {L.paperSize}\n              </label>"],
  ["                页面方向\n              </label>", "                {L.orientation}\n              </label>"],
  ["页数（1-100）", "{L.pageCount}"],
  ["                  创建空白 PDF\n                </span>", "                  {L.create}\n                </span>"],
  ["纵向", "{L.portrait}"],
  ["横向", "{L.landscape}"],
]);

// sign-pdf
fix("sign-pdf", [
  ["              支持两种签名方式：<strong>手绘签名</strong>（鼠标/手指书写）或\n              <strong>上传签名图片</strong>。签名尺寸和位置均可自定义，默认放置在最后一页。", "              {L.tipBody1}"],
  ["                  签名位置\n                </label>", "                  {L.sigPos}\n                </label>"],
]);

// page-number
fix("page-number", [
  ["                  自动为每一页添加页码。支持页眉页脚六种位置、三种{L.fmtLabel}，可自定义{L.startLabel}和字号。", "                  {L.tipBody}"],
]);

// compress-pdf
fix("compress-pdf", [
  ["                  取消压缩\n                </button>", "                  {L.cancel}\n                </button>"],
  ["            <p className=\"mt-1 text-teal-600\">\n              可一次添加最多 {MAX_FILES} 个 PDF，统一使用同一压缩档位。基于 Ghostscript 专业压缩引擎，在浏览器本地完成，文件不会上传到服务器。首次使用需加载压缩引擎（约 15MB），之后浏览器会缓存。\n            </p>", "            <p className=\"mt-1 text-teal-600\">{L.tipBody}</p>"],
  ['throw new Error("空文件")', "throw new Error(isZh ? \"空文件\" : \"Empty file\")"],
]);

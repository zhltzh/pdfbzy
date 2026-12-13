/** insert-pages JSX 残留修复（处理 CRLF/LF） */
const fs = require("fs");
const path = require("path");
const P = path.join(__dirname, "..", "src", "app", "[locale]", "insert-pages", "page.tsx");
let c = fs.readFileSync(P, "utf8");
const NL = c.includes("\r\n") ? "\r\n" : "\n";
const T = (s) => s.replace(/\n/g, NL);

const pairs = [
  ["                上传主文档\n              </label>", "                {L.uploadMain}\n              </label>"],
  ["                    选择插入位置\n                  </label>", "                    {L.insertPos}\n                  </label>"],
  ["                    选择插入内容\n                  </label>", "                    {L.insertContent}\n                  </label>"],
  ["                    空白页\n                  </button>", "                    {L.blankPages}\n                  </button>"],
  ["                    从其他 PDF 导入\n                  </button>", "                    {L.fromPdf}\n                  </button>"],
  ["                      插入空白页数量（1-100）\n                    </label>", "                      {L.blankCount}\n                    </label>"],
  ["                    插入页面并下载\n                  </span>", "                    {L.insertBtn}\n                  </span>"],
];
let n = 0;
for (const [from, to] of pairs) {
  const f = T(from), t = T(to);
  if (c.includes(f)) { c = c.split(f).join(t); n++; }
  else console.log("MISS: " + from.trim().slice(0, 25));
}
fs.writeFileSync(P, c);
console.log(`insert-pages: ${n}/${pairs.length} applied`);

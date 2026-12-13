/** insert/watermark JSX 残留精确修补（Node 版，避免 PowerShell 溢出） */
const fs = require("fs");
const path = require("path");
const base = path.join(__dirname, "..", "src", "app", "[locale]");

// --- insert-pages: 补 tipBatch 键 ---
const insP = path.join(base, "insert-pages", "page.tsx");
let ins = fs.readFileSync(insP, "utf8");
if (!ins.includes("tipBatch:")) {
  const anchor = '    fallback: isZh ? "插入失败，请确保文件是有效的 PDF 格式。" : "Insert failed. Make sure the files are valid PDFs.",';
  const add = anchor + `\n    tipBatch: isZh\n      ? "此工具需要指定插入位置，一次处理一组主文档与来源文档。如需批量处理，可先用「合并 PDF」整合后再操作。"\n      : "This tool inserts at a specific position, one main-plus-source pair at a time. For bulk runs, merge files with Merge PDF first.",`;
  ins = ins.replace(anchor, add);
  fs.writeFileSync(insP, ins);
  console.log("insert-pages: tipBatch added");
} else {
  console.log("insert-pages: tipBatch already present");
}

// --- watermark-pdf: labelEn + text 默认值 ---
const wmP = path.join(base, "watermark-pdf", "page.tsx");
let wm = fs.readFileSync(wmP, "utf8");
const pairs = [
  ['{ v: 0.08, label: "极浅" }', '{ v: 0.08, label: "极浅", labelEn: "Very light" }'],
  ['{ v: 0.15, label: "浅（推荐）" }', '{ v: 0.15, label: "浅（推荐）", labelEn: "Light (recommended)" }'],
  ['{ v: 0.3, label: "中等" }', '{ v: 0.3, label: "中等", labelEn: "Medium" }'],
  ['{ v: 0.5, label: "明显" }', '{ v: 0.5, label: "明显", labelEn: "Strong" }'],
  ['{o.label}', '{isZh ? o.label : o.labelEn}'],
];
let wmChanged = 0;
for (const [from, to] of pairs) {
  if (wm.includes(from)) { wm = wm.split(from).join(to); wmChanged++; }
}
// text 默认值：L 块定义之后重声明（删除原行）
const textLine = '  const [text, setText] = useState("机密");';
if (wm.includes(textLine)) {
  const lEnd = '  };\n';
  const lStart = wm.indexOf('  const L = {');
  const lEndIdx = wm.indexOf(lEnd, lStart);
  const afterL = '\n  const [text, setText] = useState(isZh ? "机密" : "CONFIDENTIAL");';
  wm = wm.replace(textLine + "\n", "");
  // 插到 L 块结束之后
  const newLEndIdx = wm.indexOf(lEnd, wm.indexOf('  const L = {'));
  const insertAt = wm.indexOf("\n", newLEndIdx) + 1;
  wm = wm.slice(0, insertAt) + afterL.slice(1) + "\n" + wm.slice(insertAt);
  wmChanged++;
}
fs.writeFileSync(wmP, wm);
console.log(`watermark-pdf: ${wmChanged}/6 changes applied`);

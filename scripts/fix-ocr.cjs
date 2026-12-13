/** ocr-text 一次性双语改造（含模块级函数参数化） */
const fs = require("fs");
const path = require("path");

const P = path.join(__dirname, "..", "src", "app", "[locale]", "ocr-text", "page.tsx");
let c = fs.readFileSync(P, "utf8");

// 1. import
if (!c.includes("next-intl")) {
  c = c.replace('import { getToolBySlug } from "@/config/tools";',
    'import { getToolBySlug } from "@/config/tools";\nimport { useLocale } from "next-intl";');
}

// 2. 模块级 formatResults 参数化
c = c.replace(
  "/** 合并多文件结果，按文件分段，供复制/下载使用 */\nfunction formatResults(list: OCRResult[]): string {\n  return list.map((r) => `=== ${r.name}（${r.pages} 页）===\\n${r.text}`).join(\"\\n\\n\");\n}",
  "/** 合并多文件结果，按文件分段，供复制/下载使用 */\nfunction formatResults(list: OCRResult[], isZh: boolean): string {\n  return list\n    .map((r) => (isZh ? `=== ${r.name}（${r.pages} 页）===\\n${r.text}` : `=== ${r.name} (${r.pages} pages) ===\\n${r.text}`))\n    .join(\"\\n\\n\");\n}"
);

// 3. LANGS 双字段
c = c.replace(
  'const LANGS = [\n  { id: "chi_sim+eng", label: "中文+英文（推荐）", hint: "适合中文为主的文档" },\n  { id: "chi_sim", label: "仅中文", hint: "简体中文识别" },\n  { id: "eng", label: "仅英文", hint: "英文识别" },\n] as const;',
  'const LANGS = [\n  { id: "chi_sim+eng", label: "中文+英文（推荐）", labelEn: "Chinese + English (recommended)", hint: "适合中文为主的文档", hintEn: "For mostly-Chinese documents" },\n  { id: "chi_sim", label: "仅中文", labelEn: "Chinese only", hint: "简体中文识别", hintEn: "Simplified Chinese" },\n  { id: "eng", label: "仅英文", labelEn: "English only", hint: "英文识别", hintEn: "English text" },\n] as const;'
);

// 4. 组件内 L 定义（插在函数体第一个 useState 前）
const L_BLOCK = `  const locale = useLocale();
  const isZh = locale === "zh";
  const L = {
    noText: isZh ? "（未识别到文字）" : "(no text recognized)",
    unknownErr: isZh ? "未知错误" : "unknown error",
    copyFail: isZh ? "复制失败，请手动选择文本复制。" : "Copy failed — please select the text manually.",
    pdfFail: (m: string) => (isZh ? "生成 PDF 失败: " + m : "PDF generation failed: " + m),
    recognizing: (m: number) => (isZh ? "正在识别文字... " + Math.round(m * 100) + "%" : "Recognizing text… " + Math.round(m * 100) + "%"),
    dlLang: isZh ? "正在下载识别语言包（首次使用可能需要一点时间）..." : "Downloading the language pack (first use takes a moment)…",
    noFile: isZh ? "请先上传图片或 PDF 文件。" : "Upload an image or PDF file first.",
    fileN: (i: number, total: number) => (isZh ? "第 " + i + "/" + total + " 个文件 · " : "File " + i + "/" + total + " · "),
    rendering: (n: string) => (isZh ? "正在渲染 " + n + " 的页面..." : "Rendering pages of " + n + "…"),
    reading: (n: string) => (isZh ? "正在读取 " + n + "..." : "Reading " + n + "…"),
    aborted: isZh ? "操作已取消" : "Operation cancelled",
    pageN: (i: number, n: number) => (isZh ? "第 " + i + "/" + n + " 页 · " : "Page " + i + "/" + n + " · "),
    ocrPage: (i: number, n: number) => (isZh ? "正在识别第 " + i + "/" + n + " 页..." : "Recognizing page " + i + "/" + n + "…"),
    noTextFile: (n: string) => (isZh ? n + "（未识别到文字）" : n + " (no text recognized)"),
    ocrFailFile: (n: string, m: string) => (isZh ? n + "（" + m + "）" : n + " (" + m + ")"),
    ocrFail: isZh ? "识别失败" : "OCR failed",
    allFailedList: (list: string) => (isZh ? "未能从任何文件中提取文字：" + list : "No text could be extracted from any file: " + list),
    noTextHint: isZh
      ? "未识别到文字。可能是扫描件清晰度不足，建议上传更高分辨率的图片，或选择更合适的语言。"
      : "No text recognized. The scan may be too low-quality — try a higher-resolution image or a different language.",
    cancelled: isZh ? "取消" : "cancel",
    fallback: isZh ? "识别失败，请检查文件是否有效。" : "OCR failed. Please check that the file is valid.",
    tipTitle: isZh ? "💡 使用提示" : "💡 Tips",
    tipBody: isZh
      ? "上传清晰的扫描件或图片（JPG/PNG），或 PDF 文件，最多 " + MAX_FILES + " 个。识别引擎在浏览器本地运行，首次使用需下载语言包（CDN），之后自动缓存。"
      : "Upload clear scans or images (JPG/PNG), or PDF files — up to " + MAX_FILES + ". The OCR engine runs locally in your browser; the language pack downloads once and is then cached.",
    langLabel: isZh ? "识别语言" : "Recognition language",
    processing: isZh ? "处理中..." : "Processing…",
    ocrN: (n: number) => (isZh ? "识别 " + n + " 个文件" : "Recognize " + n + " file" + (n > 1 ? "s" : "")),
    ocrOne: isZh ? "开始识别文字" : "Start OCR",
    cancelBtn: isZh ? "取消识别" : "Cancel",
    doneTitle: isZh ? "识别完成！" : "OCR complete!",
    doneSummary: (files: number, pages: number, chars: number) =>
      isZh
        ? "共处理 " + files + " 个文件，提取 " + pages + " 页文字（" + chars + " 字）"
        : files + " file" + (files > 1 ? "s" : "") + " processed, " + pages + " page" + (pages > 1 ? "s" : "") + " of text extracted (" + chars + " characters)",
    failedN: (n: number) => (isZh ? n + " 个文件未能识别" : n + " file" + (n > 1 ? "s" : "") + " could not be recognized"),
    copiedAll: isZh ? "已复制全部" : "Copied all",
    copyAll: isZh ? "复制全部" : "Copy all",
    downloadTxt: isZh ? "下载全部 TXT" : "Download all as TXT",
    nextFile: isZh ? "处理下一个文件" : "Process the next file",
    filePages: (n: string, p: number) => (isZh ? n + "（" + p + " 页）" : n + " (" + p + " pages)"),
    copied: isZh ? "已复制" : "Copied",
    copy: isZh ? "复制" : "Copy",
    exportPdf: isZh ? "导出为文本 PDF" : "Export as text PDF",
    fmtHeader: (n: string, p: number) => (isZh ? "=== " + n + "（" + p + " 页）===" : "=== " + n + " (" + p + " pages) ==="),
  };
`;

const anchor = "  const [files, setFiles] = useState<File[]>([]);";
const idx = c.indexOf(anchor);
c = c.slice(0, idx) + L_BLOCK + c.slice(idx);

// 5. 文案替换（数组格式：[from, to]）
const replaces = [
  ['lines.push("（未识别到文字）")', 'lines.push(L.noText)'],
  ['alert("复制失败，请手动选择文本复制。");', 'alert(L.copyFail);'],
  ['alert("生成 PDF 失败: " + (err?.message || "未知错误"));', 'alert(L.pdfFail(err?.message || L.unknownErr));'],
  ['`${progressCtxRef.current}正在识别文字... ${(m.progress * 100).toFixed(0)}%`', '`${progressCtxRef.current}${L.recognizing(m.progress)}`'],
  ['setProgress(`${progressCtxRef.current}正在下载识别语言包（首次使用可能需要一点时间）...`);', 'setProgress(`${progressCtxRef.current}${L.dlLang}`);'],
  ['setError("请先上传图片或 PDF 文件。");', 'setError(L.noFile);'],
  ['const prefix = total > 1 ? `第 ${fi + 1}/${total} 个文件 · ` : "";', 'const prefix = total > 1 ? L.fileN(fi + 1, total) : "";'],
  ['setProgress(`${prefix}正在渲染 ${file.name} 的页面...`);', 'setProgress(`${prefix}${L.rendering(file.name)}`);'],
  ['setProgress(`${prefix}正在读取 ${file.name}...`);', 'setProgress(`${prefix}${L.reading(file.name)}`);'],
  ['throw new Error("操作已取消");', 'throw new Error(L.aborted);'],
  ['images.length > 1 ? `第 ${img.pageNumber}/${images.length} 页 · ` : "";', 'images.length > 1 ? L.pageN(img.pageNumber, images.length) : "";'],
  ['`${prefix}正在识别第 ${img.pageNumber}/${images.length} 页...`', '`${prefix}${L.ocrPage(img.pageNumber, images.length)}`'],
  ['failed.push(`${file.name}（未识别到文字）`);', 'failed.push(L.noTextFile(file.name));'],
  ['failed.push(`${file.name}（${friendlyError(fileErr, "识别失败")}）`);', 'failed.push(L.ocrFailFile(file.name, friendlyError(fileErr, L.ocrFail)));'],
  ['? `未能从任何文件中提取文字：${failed.join("；")}`', '? L.allFailedList(failed.join("；"))'],
  [': "未识别到文字。可能是扫描件清晰度不足，建议上传更高分辨率的图片，或选择更合适的语言。"', ': L.noTextHint'],
  ['setError(friendlyError(err, "识别失败，请检查文件是否有效。"));', 'setError(friendlyError(err, L.fallback));'],
  ['<p className="font-medium">💡 使用提示</p>', '<p className="font-medium">{L.tipTitle}</p>'],
  ['<p className="mb-3 text-sm font-medium text-gray-700">识别语言</p>', '<p className="mb-3 text-sm font-medium text-gray-700">{L.langLabel}</p>'],
  ['{progress || "处理中..."}', '{progress || L.processing}'],
  ['`识别 ${files.length} 个文件`', 'L.ocrN(files.length)'],
  ['"开始识别文字"', 'L.ocrOne'],
  ['取消识别', '{L.cancelBtn}'],
  ['>识别完成！</h3>', '>{L.doneTitle}</h3>'],
  ['{failures.length} 个文件未能识别', '{L.failedN(failures.length)}'],
  ['/> 已复制全部', '/> {L.copiedAll}'],
  ['/> 复制全部', '/> {L.copyAll}'],
  ['/> 下载全部 TXT', '/> {L.downloadTxt}'],
  ['处理下一个文件', '{L.nextFile}'],
  ['/> 已复制', '/> {L.copied}'],
  ['/> 复制', '/> {L.copy}'],
  ['导出为文本 PDF', '{L.exportPdf}'],
];

let applied = 0;
const missed = [];
// L 块保护
const LSTART = "  const L = {";
const LEND = "\n  };\n";
const ls = c.indexOf(LSTART);
const le = c.indexOf(LEND, ls);
let lBlock = c.slice(ls, le + LEND.length);
let rest = c.slice(0, ls) + "\u0000LB\u0000" + c.slice(le + LEND.length);

for (const [from, to] of replaces) {
  if (!rest.includes(from)) { missed.push(from.slice(0, 55)); continue; }
  rest = rest.split(from).join(to);
  applied++;
}
c = rest.replace("\u0000LB\u0000", lBlock);

// 6. formatResults 调用处传 isZh
c = c.split("formatResults(results)").join("formatResults(results, isZh)");
c = c.split("formatResults(allResults)").join("formatResults(allResults, isZh)");

fs.writeFileSync(P, c);
console.log(`ocr-text: ${applied}/${replaces.length} applied`);
if (missed.length) { console.log("MISSED:"); missed.forEach(m => console.log("  - " + m)); }

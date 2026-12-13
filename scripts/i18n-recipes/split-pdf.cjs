/** split-pdf 双语配方 */
const L = `  const locale = useLocale();
  const isZh = locale === "zh";
  const L = {
    noFile: isZh ? "请先选择一个要拆分的 PDF 文件。" : "Select a PDF file to split first.",
    invalidPdf: (n: string) => (isZh ? \`"\${n}" 不是有效的 PDF 文件。\` : \`"\${n}" is not a valid PDF file.\`),
    analyzing: isZh ? "正在分析 PDF 文件..." : "Analyzing the PDF…",
    manyPages: (n: number) =>
      isZh ? \`该文件共 \${n} 页，拆分时间较长，请耐心等待...\` : \`\${n} pages — splitting will take a moment, please wait…\`,
    splitting: isZh ? "正在拆分 PDF 文件..." : "Splitting the PDF…",
    splittingN: (cur: number, total: number) => (isZh ? \`正在拆分第 \${cur}/\${total} 页...\` : \`Splitting page \${cur}/\${total}…\`),
    pageFail: isZh ? "拆分失败，无法读取 PDF 页面。" : "Split failed: could not read PDF pages.",
    genResults: isZh ? "正在生成结果..." : "Building the output…",
    outName: (base: string, i: number) => (isZh ? \`\${base}-第\${i}页.pdf\` : \`\${base}-page-\${i}.pdf\`),
    fallback: isZh ? "拆分失败，请确保文件是有效的 PDF 格式且未被损坏。" : "Split failed. Make sure the file is a valid, undamaged PDF.",
    tipTitle: isZh ? "💡 使用提示" : "💡 Tips",
    tipBody: isZh
      ? "上传一个 PDF 文件，工具会自动将其每一页拆分为独立的 PDF 文件。如果文件页数较多，处理时间可能会稍长，请耐心等待。"
      : "Upload one PDF and every page becomes an independent PDF file. Large documents take a little longer, please wait.",
    processing: isZh ? "处理中..." : "Processing…",
    splitBtn: isZh ? "拆分 PDF" : "Split PDF",
  };
`;

module.exports = {
  anchor: `  const [files, setFiles] = useState<File[]>([]);`,
  L,
  importLine: {
    find: `import { getToolBySlug } from "@/config/tools";`,
    add: `\nimport { useLocale } from "next-intl";`,
  },
  replaces: [
    [`setError("请先选择一个要拆分的 PDF 文件。");`, `setError(L.noFile);`],
    ['throw new Error(`"${file.name}" 不是有效的 PDF 文件。`);', `throw new Error(L.invalidPdf(file.name));`],
    [`setProgress("正在分析 PDF 文件...");`, `setProgress(L.analyzing);`],
    ['setProgress(`该文件共 ${pageCount} 页，拆分时间较长，请耐心等待...`);', `setProgress(L.manyPages(pageCount));`],
    [`setProgress("正在拆分 PDF 文件...");`, `setProgress(L.splitting);`],
    ['setProgress(`正在拆分第 ${cur}/${total} 页...`);', `setProgress(L.splittingN(cur, total));`],
    [`throw new Error("拆分失败，无法读取 PDF 页面。");`, `throw new Error(L.pageFail);`],
    [`setProgress("正在生成结果...");`, `setProgress(L.genResults);`],
    ['name: `${baseName}-第${i + 1}页.pdf`,', `name: L.outName(baseName, i + 1),`],
    ['err.message || "拆分失败，请确保文件是有效的 PDF 格式且未被损坏。"', `err.message || L.fallback`],
    [`<p className="font-medium">💡 使用提示</p>`, `<p className="font-medium">{L.tipTitle}</p>`],
    [`{progress || "处理中..."}`, `{progress || L.processing}`],
    [`"拆分 PDF"`, `L.splitBtn`],
  ],
};

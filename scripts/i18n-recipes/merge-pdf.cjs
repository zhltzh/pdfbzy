/** merge-pdf 双语配方 */
const L = `  const locale = useLocale();
  const isZh = locale === "zh";
  const L = {
    needTwo: isZh ? "请至少选择 2 个 PDF 文件进行合并。" : "Select at least 2 PDF files to merge.",
    reading: isZh ? "正在读取文件..." : "Reading files…",
    readingN: (i: number, n: number) => (isZh ? \`正在读取文件 \${i}/\${n}...\` : \`Reading file \${i}/\${n}…\`),
    merging: isZh ? "正在合并 PDF 文件..." : "Merging PDFs…",
    invalidPdf: (n: string) => (isZh ? \`"\${n}" 不是有效的 PDF 文件。\` : \`"\${n}" is not a valid PDF file.\`),
    emptyOut: isZh ? "合并后的文件为空，请重试。" : "The merged file is empty. Please retry.",
    fallback: isZh ? "合并失败，请确保所有文件都是有效的 PDF 格式。" : "Merge failed. Make sure every file is a valid PDF.",
    outName: isZh ? "合并文档.pdf" : "merged.pdf",
    tipTitle: isZh ? "💡 使用提示" : "💡 Tips",
    tipBody: isZh
      ? "将多个 PDF 文件拖拽到下方区域，或点击选择文件，然后点击\u201c合并\u201d按钮即可。合并后文件按上传顺序排列。最少需要 2 个文件。"
      : "Drag PDFs into the area below or click to choose files, then hit Merge. Files are merged in upload order. You need at least 2 files.",
    needTwoRich: isZh ? "请至少上传 <strong>2 个</strong> PDF 文件才能合并" : "Upload at least <strong>2</strong> PDF files to merge",
    currentN: (n: number) => (isZh ? \`（当前 \${n} 个）\` : \`(currently \${n})\`),
    processing: isZh ? "处理中..." : "Processing…",
    mergeN: (n: number) => (isZh ? \`合并 \${n} 个 PDF 文件\` : \`Merge \${n} PDF files\`),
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
    [`setError("请至少选择 2 个 PDF 文件进行合并。");`, `setError(L.needTwo);`],
    [`setProgress("正在读取文件...");`, `setProgress(L.reading);`],
    ['setProgress(`正在读取文件 ${i + 1}/${files.length}...`);', `setProgress(L.readingN(i + 1, files.length));`],
    [`setProgress("正在合并 PDF 文件...");`, `setProgress(L.merging);`],
    ['throw new Error(`"${file.name}" 不是有效的 PDF 文件。`);', `throw new Error(L.invalidPdf(file.name));`],
    [`throw new Error("合并后的文件为空，请重试。");`, `throw new Error(L.emptyOut);`],
    ['err.message || "合并失败，请确保所有文件都是有效的 PDF 格式。"', `err.message || L.fallback`],
    ['"合并文档.pdf"', `L.outName`],
    [`<p className="font-medium">💡 使用提示</p>`, `<p className="font-medium">{L.tipTitle}</p>`],
    [
      `将多个 PDF 文件拖拽到下方区域，或点击选择文件，然后点击"合并"按钮即可。
              合并后文件按上传顺序排列。最少需要 2 个文件。`,
      `{L.tipBody}`,
    ],
    [`请至少上传 <strong>2 个</strong> PDF 文件才能合并`, `{L.needTwoRich}`],
    [`（当前 {files.length} 个）`, `{L.currentN(files.length)}`],
    [`{progress || "处理中..."}`, `{progress || L.processing}`],
    ['`合并 ${files.length} 个 PDF 文件`', `L.mergeN(files.length)`],
  ],
};

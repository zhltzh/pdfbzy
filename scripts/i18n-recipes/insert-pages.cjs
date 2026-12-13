/** insert-pages 双语配方 */
const L = `  const locale = useLocale();
  const isZh = locale === "zh";
  const L = {
    mainReadFail: isZh ? "无法读取主 PDF 文件，请确认文件格式是否正确。" : "Could not read the main PDF. Please check the file format.",
    srcReadFail: isZh ? "无法读取源 PDF 文件，请确认文件格式是否正确。" : "Could not read the source PDF. Please check the file format.",
    setCount: isZh ? "请设置要插入的空白页数量。" : "Set the number of blank pages to insert.",
    needSrc: isZh ? "请上传源 PDF 文件并选择要导入的页面。" : "Upload the source PDF and pick the pages to import.",
    invalidMain: (n: string) => (isZh ? \`"\${n}" 不是有效的 PDF 文件。\` : \`"\${n}" is not a valid PDF file.\`),
    inserting: isZh ? "正在插入页面..." : "Inserting pages…",
    invalidSrc: (n: string) => (isZh ? \`"\${n}" 不是有效的 PDF 文件。\` : \`"\${n}" is not a valid PDF file.\`),
    emptyOut: isZh ? "处理后的文件为空，请重试。" : "The output file is empty. Please retry.",
    outName: (base: string) => (isZh ? \`\${base}-已插入.pdf\` : \`\${base}-inserted.pdf\`),
    fallback: isZh ? "插入失败，请确保文件是有效的 PDF 格式。" : "Insert failed. Make sure the files are valid PDFs.",
    uploadMain: isZh ? "上传主文档" : "Upload the main document",
    readFailHint: isZh
      ? "无法读取该 PDF 文件，请确认文件格式正确或未被加密。请移除后重新上传。"
      : "Could not read this PDF — it may be encrypted or invalid. Remove it and upload again.",
    insertPos: isZh ? "选择插入位置" : "Insert position",
    posStart: isZh ? "文档开头" : "Start of document",
    posAfter: isZh ? "指定页之后" : "After a specific page",
    posEnd: isZh ? "文档结尾" : "End of document",
    afterPage: isZh ? "在第" : "Insert after page",
    afterPageSuffix: isZh ? "页之后（共 {mainTotalPages} 页）" : " ({mainTotalPages} pages total)",
    insertContent: isZh ? "选择插入内容" : "Insert content",
    blankPages: isZh ? "空白页" : "Blank pages",
    fromPdf: isZh ? "从其他 PDF 导入" : "From another PDF",
    blankCount: isZh ? "插入空白页数量（1-100）" : "Number of blank pages (1-100)",
    followSize: isZh ? "尺寸跟随主文档首页（约 " : "Sized to the main document's first page (~ ",
    pickPages: isZh ? "选择要导入的页面" : "Select pages to import",
    processing: isZh ? "处理中..." : "Processing…",
    insertBtn: isZh ? "插入页面并下载" : "Insert pages & download",
  };
`;

module.exports = {
  anchor: `  const [mainFiles, setMainFiles] = useState<File[]>([]);`,
  altAnchor: `  const [files, setFiles] = useState<File[]>([]);`,
  L,
  importLine: {
    find: `import { getToolBySlug } from "@/config/tools";`,
    add: `\nimport { useLocale } from "next-intl";`,
  },
  replaces: [
    ['setError("无法读取主 PDF 文件，请确认文件格式是否正确。");', `setError(L.mainReadFail);`],
    ['setError("无法读取源 PDF 文件，请确认文件格式是否正确。");', `setError(L.srcReadFail);`],
    ['setError(insertType === "blank" ? "请设置要插入的空白页数量。" : "请上传源 PDF 文件并选择要导入的页面。");', 'setError(insertType === "blank" ? L.setCount : L.needSrc);'],
    ['throw new Error(`"${mainFile.name}" 不是有效的 PDF 文件。`);', `throw new Error(L.invalidMain(mainFile.name));`],
    ['setProgress("正在插入页面...");', `setProgress(L.inserting);`],
    ['throw new Error(`"${sourceFile.name}" 不是有效的 PDF 文件。`);', `throw new Error(L.invalidSrc(sourceFile.name));`],
    ['throw new Error("处理后的文件为空，请重试。");', `throw new Error(L.emptyOut);`],
    ['name: `${baseName}-已插入.pdf`,', 'name: L.outName(baseName),'],
    ['friendlyError(err, "插入失败，请确保文件是有效的 PDF 格式。")', 'friendlyError(err, L.fallback)'],
    ['label="选择要导入的页面"', 'label={L.pickPages}'],
    ['{progress || "处理中..."}', '{progress || L.processing}'],
    ['{ id: "start", name: "文档开头" }', '{ id: "start", name: L.posStart }'],
    ['{ id: "after", name: "指定页之后" }', '{ id: "after", name: L.posAfter }'],
    ['{ id: "end", name: "文档结尾" }', '{ id: "end", name: L.posEnd }'],
  ],
};

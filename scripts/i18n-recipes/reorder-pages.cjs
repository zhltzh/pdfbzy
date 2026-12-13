/** reorder-pages 双语配方 */
const L = `  const locale = useLocale();
  const isZh = locale === "zh";
  const L = {
    readFail: isZh ? "无法读取 PDF 文件，请确认文件格式是否正确。" : "Could not read the PDF. Please check the file format.",
    noFile: isZh ? "请先选择一个 PDF 文件。" : "Select a PDF file first.",
    unchanged: isZh ? "页面顺序未改变，请先调整顺序。" : "The order has not changed — move some pages first.",
    invalidPdf: (n: string) => (isZh ? \`"\${n}" 不是有效的 PDF 文件。\` : \`"\${n}" is not a valid PDF file.\`),
    reordering: isZh ? "正在重排页面..." : "Reordering pages…",
    emptyOut: isZh ? "处理后的文件为空，请重试。" : "The output file is empty. Please retry.",
    outName: (base: string) => (isZh ? \`\${base}-已重排.pdf\` : \`\${base}-reordered.pdf\`),
    fallback: isZh ? "重排失败，请确保文件是有效的 PDF 格式。" : "Reorder failed. Make sure the file is a valid PDF.",
    reorderTitle: isZh ? "调整页面顺序" : "Reorder pages",
    resetOrder: isZh ? "恢复原顺序" : "Reset order",
    pageInPlace: (n: number) => (isZh ? \`第 \${n} 页（原位）\` : \`Page \${n} (unchanged)\`),
    pageMoved: (n: number, i: number) => (isZh ? \`原第 \${n} 页 → 第 \${i} 位\` : \`Page \${n} → position \${i}\`),
    a11yFirst: (n: number) => (isZh ? \`将第 \${n} 页移到最前\` : \`Move page \${n} to the front\`),
    a11yUp: (n: number) => (isZh ? \`将第 \${n} 页上移\` : \`Move page \${n} up\`),
    a11yDown: (n: number) => (isZh ? \`将第 \${n} 页下移\` : \`Move page \${n} down\`),
    a11yLast: (n: number) => (isZh ? \`将第 \${n} 页移到最后\` : \`Move page \${n} to the end\`),
    hint: (n: number) =>
      isZh
        ? \`共 \${n} 页。可按住行拖拽调整顺序，也可使用右侧按钮精确移动。蓝色页码表示位置发生变化的页面。\`
        : \`\${n} pages. Drag rows to reorder, or use the buttons for precise moves. Blue numbers mark moved pages.\`,
    processing: isZh ? "处理中..." : "Processing…",
    applyBtn: isZh ? "应用新顺序" : "Apply new order",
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
    ['setError("无法读取 PDF 文件，请确认文件格式是否正确。");', `setError(L.readFail);`],
    ['setError("请先选择一个 PDF 文件。");', `setError(L.noFile);`],
    ['setError("页面顺序未改变，请先调整顺序。");', `setError(L.unchanged);`],
    ['throw new Error(`"${file.name}" 不是有效的 PDF 文件。`);', `throw new Error(L.invalidPdf(file.name));`],
    ['setProgress("正在重排页面...");', `setProgress(L.reordering);`],
    ['throw new Error("处理后的文件为空，请重试。");', `throw new Error(L.emptyOut);`],
    ['name: `${baseName}-已重排.pdf`,', 'name: L.outName(baseName),'],
    ['friendlyError(err, "重排失败，请确保文件是有效的 PDF 格式。")', 'friendlyError(err, L.fallback)'],
    ['调整页面顺序', '{L.reorderTitle}'],
    ['>恢复原顺序', '>{L.resetOrder}'],
    ['`第 ${pageNum} 页（原位）`', 'L.pageInPlace(pageNum)'],
    ['`原第 ${pageNum} 页 → 第 ${index + 1} 位`', 'L.pageMoved(pageNum, index + 1)'],
    ['aria-label={`将第 ${pageNum} 页移到最前`}', 'aria-label={L.a11yFirst(pageNum)}'],
    ['aria-label={`将第 ${pageNum} 页上移`}', 'aria-label={L.a11yUp(pageNum)}'],
    ['aria-label={`将第 ${pageNum} 页下移`}', 'aria-label={L.a11yDown(pageNum)}'],
    ['aria-label={`将第 ${pageNum} 页移到最后`}', 'aria-label={L.a11yLast(pageNum)}'],
    ['{progress || "处理中..."}', '{progress || L.processing}'],
    ['>应用新顺序</button>', '>{L.applyBtn}</button>'],
  ],
};

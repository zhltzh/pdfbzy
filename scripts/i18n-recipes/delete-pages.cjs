/** delete-pages 双语配方 */
const L = `  const locale = useLocale();
  const isZh = locale === "zh";
  const L = {
    readFail: isZh ? "无法读取 PDF 文件，请确认文件格式是否正确。" : "Could not read the PDF. Please check the file format.",
    noFile: isZh ? "请先选择一个 PDF 文件。" : "Select a PDF file first.",
    noPages: isZh ? "请选择要删除的页面。" : "Select the pages to delete.",
    deleteAll: isZh ? "不能删除所有页面！至少需要保留一页。" : "You cannot delete every page — at least one must remain.",
    invalidPdf: (n: string) => (isZh ? \`"\${n}" 不是有效的 PDF 文件。\` : \`"\${n}" is not a valid PDF file.\`),
    deleting: isZh ? "正在删除页面..." : "Deleting pages…",
    emptyOut: isZh ? "处理后的文件为空，请重试。" : "The output file is empty. Please retry.",
    outName: (base: string) => (isZh ? \`\${base}-已删页.pdf\` : \`\${base}-pages-removed.pdf\`),
    fallback: isZh ? "删除失败，请确保文件是有效的 PDF 格式。" : "Delete failed. Make sure the file is a valid PDF.",
    warnTitle: isZh ? "删除操作不可撤销" : "Deletion cannot be undone",
    warnBody: isZh
      ? "删除的页面将永久从 PDF 中移除。建议在操作前备份原始文件。"
      : "Deleted pages are permanently removed from the PDF. Back up the original first.",
    selectLabel: isZh ? "选择要删除的页面" : "Select pages to delete",
    totalPages: (n: number) => (isZh ? \`共 \${n} 页\` : \`\${n} pages\`),
    selectedN: (n: number) => (isZh ? \`已选 \${n} 页\` : \`\${n} selected\`),
    selectAll: isZh ? "全选" : "Select all",
    clearAll: isZh ? "取消全部" : "Clear",
    processing: isZh ? "处理中..." : "Processing…",
    placeholder: isZh ? "请选择要删除的页面" : "Select pages to delete",
    cannotAll: isZh ? "不能删除所有页面" : "Can't delete all pages",
    deleteN: (n: number) => (isZh ? \`删除选中的 \${n} 页\` : \`Delete \${n} selected page\${n > 1 ? "s" : ""}\`),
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
    ['setError("请选择要删除的页面。");', `setError(L.noPages);`],
    ['setError("不能删除所有页面！至少需要保留一页。");', `setError(L.deleteAll);`],
    ['throw new Error(`"${file.name}" 不是有效的 PDF 文件。`);', `throw new Error(L.invalidPdf(file.name));`],
    ['setProgress("正在删除页面...");', `setProgress(L.deleting);`],
    ['throw new Error("处理后的文件为空，请重试。");', `throw new Error(L.emptyOut);`],
    ['name: `${baseName}-已删页.pdf`,', 'name: L.outName(baseName),'],
    ['friendlyError(err, "删除失败，请确保文件是有效的 PDF 格式。")', 'friendlyError(err, L.fallback)'],
    ['<p className="font-medium">删除操作不可撤销</p>', '<p className="font-medium">{L.warnTitle}</p>'],
    ['label="选择要删除的页面"', 'label={L.selectLabel}'],
    ['{progress || "处理中..."}', '{progress || L.processing}'],
    ['"请选择要删除的页面"', 'L.placeholder'],
    ['"不能删除所有页面"', 'L.cannotAll'],
  ],
};

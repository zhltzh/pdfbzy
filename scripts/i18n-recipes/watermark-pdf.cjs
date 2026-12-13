/** watermark-pdf 双语配方 */
const L = `  const locale = useLocale();
  const isZh = locale === "zh";
  const L = {
    opVeryLight: isZh ? "极浅" : "Very light",
    opLight: isZh ? "浅（推荐）" : "Light (recommended)",
    opMedium: isZh ? "中等" : "Medium",
    opStrong: isZh ? "明显" : "Strong",
    noFile: isZh ? "请先上传需要添加水印的 PDF 文件。" : "Upload the PDFs that need a watermark first.",
    noText: isZh ? "请输入水印文字内容。" : "Enter the watermark text first.",
    generating: isZh ? "正在生成水印并处理文档..." : "Generating the watermark…",
    markingFile: (n: string) => (isZh ? \`正在为 \${n} 添加水印...\` : \`Watermarking \${n}…\`),
    pageN: (cur: number, total: number) => (isZh ? \`第 \${cur}/\${total} 页...\` : \`page \${cur}/\${total}…\`),
    emptyOut: isZh ? "生成的文件为空" : "Output is empty",
    allFailed: isZh ? "所有文件都处理失败。" : "All files failed.",
    someFailed: (n: number, names: string) =>
      isZh ? \`\${n} 个文件处理失败：\${names}。其余已成功。\` : \`\${n} file\${n > 1 ? "s" : ""} failed: \${names}. The rest succeeded.\`,
    join: isZh ? "、" : ", ",
    cancelled: isZh ? "取消" : "cancel",
    fallback: isZh ? "处理失败，请检查 PDF 文件是否有效。" : "Processing failed. Please check that the PDFs are valid.",
    tipTitle: isZh ? "💡 使用提示" : "💡 Tips",
    tipBody: isZh
      ? "支持中文水印文字，自动应用到每一页。可调整透明度、旋转角度、字号，选择平铺或居中排版。"
      : "The watermark applies to every page automatically. Adjust opacity, rotation, font size, and tiled or centered layout.",
    textLabel: isZh ? "水印文字" : "Watermark text",
    textPh: isZh ? "输入水印内容，如：机密、草稿、版权所有" : "e.g. CONFIDENTIAL, DRAFT, © Your Company",
    layoutLabel: isZh ? "排版方式" : "Layout",
    tiled: isZh ? "平铺铺满" : "Tiled",
    centered: isZh ? "居中显示" : "Centered",
    opacity: isZh ? "透明度" : "Opacity",
    rotate: (n: number) => (isZh ? \`旋转角度：\${n}°\` : \`Rotation: \${n}°\`),
    fontSize: (n: number) => (isZh ? \`字号：\${n}px\` : \`Font size: \${n}px\`),
    processing: isZh ? "处理中..." : "Processing…",
    addBtn: isZh ? "添加水印" : "Add watermark",
    cancel: isZh ? "取消处理" : "Cancel",
    dropHint: isZh ? "沿用当前水印设置" : "Same watermark settings",
  };
`;

module.exports = {
  anchor: `  const [text, setText] = useState("机密");`,
  L,
  importLine: {
    find: `import { getToolBySlug } from "@/config/tools";`,
    add: `\nimport { useLocale } from "next-intl";`,
  },
  replaces: [
    ['setError("请先上传需要添加水印的 PDF 文件。");', `setError(L.noFile);`],
    ['setError("请输入水印文字内容。");', `setError(L.noText);`],
    ['setProgress("正在生成水印并处理文档...");', `setProgress(L.generating);`],
    ['setProgress(`${prefix}正在为 ${file.name} 添加水印...`);', 'setProgress(`${prefix}${L.markingFile(file.name)}`);'],
    ['setProgress(`${prefix}第 ${cur}/${total} 页...`);', 'setProgress(`${prefix}${L.pageN(cur, total)}`);'],
    ['throw new Error("生成的文件为空")', `throw new Error(L.emptyOut)`],
    ['throw new Error("所有文件都处理失败。");', `throw new Error(L.allFailed);`],
    ['`${failed.length} 个文件处理失败：${failed.join("、")}。其余已成功。`', 'L.someFailed(failed.length, failed.join(L.join))'],
    ['friendlyError(err, "处理失败，请检查 PDF 文件是否有效。")', 'friendlyError(err, L.fallback)'],
    ['<p className="font-medium">💡 使用提示</p>', '<p className="font-medium">{L.tipTitle}</p>'],
    ['{progress || "处理中..."}', '{progress || L.processing}'],
    ['"添加水印"', 'L.addBtn'],
    ['取消处理', '{L.cancel}'],
    ['dropHint="沿用当前水印设置"', 'dropHint={L.dropHint}'],
  ],
};

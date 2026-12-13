/** create-blank-pdf 双语配方 */
const L = `  const locale = useLocale();
  const isZh = locale === "zh";
  const L = {
    generating: isZh ? "正在生成空白 PDF..." : "Generating the blank PDF…",
    emptyOut: isZh ? "生成的文件为空，请重试。" : "The generated file is empty. Please retry.",
    outName: (count: number, size: string, orientation: string) =>
      isZh
        ? \`空白PDF-\${count}页-\${size}\${orientation === "landscape" ? "-横向" : ""}.pdf\`
        : \`blank-pdf-\${count}p-\${size.toLowerCase()}\${orientation === "landscape" ? "-landscape" : ""}.pdf\`,
    fallback: isZh ? "生成失败，请重试。" : "Generation failed. Please retry.",
    paperSize: isZh ? "纸张尺寸" : "Page size",
    orientation: isZh ? "页面方向" : "Orientation",
    portrait: isZh ? "纵向" : "Portrait",
    landscape: isZh ? "横向" : "Landscape",
    portraitDesc: isZh ? "高 > 宽" : "height > width",
    landscapeDesc: isZh ? "宽 > 高" : "width > height",
    pageCount: isZh ? "页数（1-100）" : "Pages (1-100)",
    dim: (n: string) => n,
    processing: isZh ? "生成中..." : "Generating…",
    create: isZh ? "创建空白 PDF" : "Create blank PDF",
  };
`;

module.exports = {
  anchor: `  const [paperSize, setPaperSize] = useState<string>("a4");`,
  L,
  importLine: {
    find: `import { getToolBySlug } from "@/config/tools";`,
    add: `\nimport { useLocale } from "next-intl";`,
  },
  replaces: [
    ['setProgress("正在生成空白 PDF...");', `setProgress(L.generating);`],
    ['throw new Error("生成的文件为空，请重试。");', `throw new Error(L.emptyOut);`],
    ['`空白PDF-${count}页-${currentSize.name}${orientation === "landscape" ? "-横向" : ""}.pdf`', 'L.outName(count, currentSize.name, orientation)'],
    ['friendlyError(err, "生成失败，请重试。")', 'friendlyError(err, L.fallback)'],
    ['{progress || "生成中..."}', '{progress || L.processing}'],
  ],
};

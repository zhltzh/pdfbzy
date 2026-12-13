/** jpg-to-pdf 双语配方 */
const L = `  const locale = useLocale();
  const isZh = locale === "zh";
  const L = {
    noFile: isZh ? "请先选择要转换的图片。" : "Select images to convert first.",
    reading: isZh ? "正在读取图片..." : "Reading images…",
    badFormat: (n: string) =>
      isZh
        ? \`"\${n}" 不是支持的图片格式（仅支持 JPG 和 PNG）。\`
        : \`"\${n}" is not a supported image format (JPG and PNG only).\`,
    converting: (n: number) => (isZh ? \`正在将 \${n} 张图片转换为 PDF...\` : \`Converting \${n} image\${n > 1 ? "s" : ""} to PDF…\`),
    emptyPdf: isZh ? "生成的 PDF 为空，请重试。" : "The generated PDF is empty. Please retry.",
    fallback: isZh ? "转换失败，请确保文件是有效的图片格式且未被损坏。" : "Conversion failed. Make sure the file is a valid, undamaged image.",
    tipTitle: isZh ? "💡 使用提示" : "💡 Tips",
    tipBody: isZh
      ? "支持 JPG 和 PNG 格式的图片，每张图片会转换为 PDF 中的一页。你可以上传多张图片合并为一个 PDF 文件。"
      : "Accepts JPG and PNG images — each image becomes one page of the PDF. Upload several to combine them into a single file.",
    preview: (n: number) => (isZh ? \`图片预览（\${n} 张）\` : \`Image preview (\${n})\`),
    altImg: isZh ? "图片" : "Image",
    processing: isZh ? "处理中..." : "Processing…",
    convert: (n: number) => (isZh ? \`将 \${n} 张图片转换为 PDF\` : \`Convert \${n} image\${n > 1 ? "s" : ""} to PDF\`),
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
    [`setError("请先选择要转换的图片。");`, `setError(L.noFile);`],
    [`setProgress("正在读取图片...");`, `setProgress(L.reading);`],
    ['throw new Error(`"${f.name}" 不是支持的图片格式（仅支持 JPG 和 PNG）。`);', `throw new Error(L.badFormat(f.name));`],
    ['setProgress(`正在将 ${files.length} 张图片转换为 PDF...`);', `setProgress(L.converting(files.length));`],
    [`throw new Error("生成的 PDF 为空，请重试。");`, `throw new Error(L.emptyPdf);`],
    ['friendlyError(err, "转换失败，请确保文件是有效的图片格式且未被损坏。")', 'friendlyError(err, L.fallback)'],
    [`<p className="font-medium">💡 使用提示</p>`, `<p className="font-medium">{L.tipTitle}</p>`],
    [`{progress || "处理中..."}`, `{progress || L.processing}`],
    ['`将 ${files.length} 张图片转换为 PDF`', `L.convert(files.length)`],
    ['alt={`图片 ${i + 1}`}', 'alt={`${L.altImg} ${i + 1}`}'],
  ],
};

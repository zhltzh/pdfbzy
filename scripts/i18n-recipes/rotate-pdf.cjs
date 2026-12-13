/** rotate-pdf 双语配方 */
const L = `  const locale = useLocale();
  const isZh = locale === "zh";
  const L = {
    noFile: isZh ? "请先选择一个 PDF 文件。" : "Select a PDF file first.",
    dirCw: isZh ? "顺时针90度" : "90° clockwise",
    dir180: isZh ? "旋转180度" : "180°",
    dirCcw: isZh ? "逆时针90度" : "90° counter-clockwise",
    rotating: (n: string, r: number) => (isZh ? \`正在旋转 \${n} (\${r}°)...\` : \`Rotating \${n} (\${r}°)…\`),
    notPdf: isZh ? "不是有效 PDF" : "Not a valid PDF",
    emptyOut: isZh ? "处理后为空" : "Output is empty",
    allFailed: isZh ? "所有文件都旋转失败。" : "All files failed to rotate.",
    someFailed: (n: number, names: string) =>
      isZh ? \`\${n} 个文件旋转失败：\${names}。其余已成功。\` : \`\${n} file\${n > 1 ? "s" : ""} failed: \${names}. The rest succeeded.\`,
    join: isZh ? "、" : ", ",
    fallback: isZh ? "旋转失败，请确保文件是有效的 PDF 格式。" : "Rotation failed. Make sure the file is a valid PDF.",
    tipTitle: isZh ? "💡 使用提示" : "💡 Tips",
    tipBody: isZh
      ? "上传 PDF 文件后，选择需要旋转的角度，点击\u201c旋转 PDF\u201d按钮即可。所有页面将会统一旋转。"
      : "Upload a PDF, pick the rotation angle and hit Rotate PDF. All pages rotate together.",
    angle: isZh ? "选择旋转角度" : "Choose rotation",
    a90cw: isZh ? "90° 顺时针" : "90° clockwise",
    a180: isZh ? "180° 旋转" : "180°",
    a90ccw: isZh ? "90° 逆时针" : "90° counter-clockwise",
    processing: isZh ? "处理中..." : "Processing…",
    rotateN: (n: number) => (isZh ? \`旋转 \${n} 个 PDF\` : \`Rotate \${n} PDF\${n > 1 ? "s" : ""}\`),
    rotateOne: isZh ? "旋转 PDF" : "Rotate PDF",
    dropHint: isZh ? "沿用当前旋转角度" : "Same rotation angle",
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
    [`setError("请先选择一个 PDF 文件。");`, `setError(L.noFile);`],
    [`? "顺时针90度"`, `? L.dirCw`],
    [`? "旋转180度"`, `? L.dir180`],
    [`: "逆时针90度";`, `: L.dirCcw;`],
    ['setProgress(`${prefix}正在旋转 ${file.name} (${rotation}°)...`);', "setProgress(`${prefix}${L.rotating(file.name, rotation)}`);"],
    [`throw new Error("不是有效 PDF")`, `throw new Error(L.notPdf)`],
    [`throw new Error("处理后为空")`, `throw new Error(L.emptyOut)`],
    [`throw new Error("所有文件都旋转失败。");`, `throw new Error(L.allFailed);`],
    ['`${failed.length} 个文件旋转失败：${failed.join("、")}。其余已成功。`', 'L.someFailed(failed.length, failed.join(L.join))'],
    ['friendlyError(err, "旋转失败，请确保文件是有效的 PDF 格式。")', 'friendlyError(err, L.fallback)'],
    [`<p className="font-medium">💡 使用提示</p>`, `<p className="font-medium">{L.tipTitle}</p>`],
    [`选择旋转角度`, `{L.angle}`],
    [`{ value: 90, label: "90° 顺时针" }`, `{ value: 90, label: L.a90cw }`],
    [`{ value: 180, label: "180° 旋转" }`, `{ value: 180, label: L.a180 }`],
    [`{ value: 270, label: "90° 逆时针" }`, `{ value: 270, label: L.a90ccw }`],
    [`{progress || "处理中..."}`, `{progress || L.processing}`],
    ['files.length > 1 ? `旋转 ${files.length} 个 PDF` : "旋转 PDF"', 'files.length > 1 ? L.rotateN(files.length) : L.rotateOne'],
    ['dropHint="沿用当前旋转角度"', 'dropHint={L.dropHint}'],
  ],
};

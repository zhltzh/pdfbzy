/** pdf-info 双语配方 */
const L = `  const locale = useLocale();
  const isZh = locale === "zh";
  const L = {
    notSet: isZh ? "未设置" : "Not set",
    unknown: isZh ? "未知" : "Unknown",
    labelPages: isZh ? "页数" : "Pages",
    pages: (n: number) => (isZh ? \`\${n} 页\` : \`\${n} pages\`),
    labelSize: isZh ? "文件大小" : "File size",
    labelVersion: isZh ? "PDF 版本" : "PDF version",
    labelTitle: isZh ? "标题" : "Title",
    labelAuthor: isZh ? "作者" : "Author",
    labelSubject: isZh ? "主题" : "Subject",
    labelKeywords: isZh ? "关键词" : "Keywords",
    labelCreator: isZh ? "创建应用程序" : "Created with",
    labelProducer: isZh ? "PDF 生产者" : "Producer",
    labelCreated: isZh ? "创建时间" : "Created",
    labelModified: isZh ? "修改时间" : "Modified",
    readingN: (i: number) => (isZh ? \`正在读取第 \${i}/\${merged.length} 个文件...\` : \`Reading file \${i}/\${merged.length}…\`),
    encrypted: (n: string) =>
      isZh
        ? \`「\${n}」已加密，请先使用「解密 PDF」工具移除密码保护后再查看信息。\`
        : \`\${n} is password-protected. Unlock it with the Unlock PDF tool first.\`,
    unreadable: (n: string) =>
      isZh ? \`无法读取「\${n}」，请确认文件格式是否正确或文件是否已损坏。\` : \`Could not read \${n} — the file may be damaged or invalid.\`,
    reportHeader: (n: number) => (isZh ? \`PDF 信息报告\\n共 \${n} 个文件\\n\\n\` : \`PDF Info Report\\n\${n} file(s)\\n\\n\`),
    processing: isZh ? "正在读取 PDF 信息..." : "Reading PDF info…",
    readCount: (n: number) => (isZh ? \`已读取 \${n} 个文件\` : \`\${n} file\${n > 1 ? "s" : ""} read\`),
    exportTxt: isZh ? "导出信息为 TXT" : "Export as TXT",
    totalPages: isZh ? "总页数" : "Total pages",
    metaDetail: isZh ? "元数据详情" : "Metadata details",
    copyA11y: (l: string) => (isZh ? \`复制\${l}\` : \`Copy \${l}\`),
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
    ['if (!d) return "未设置";', 'if (!d) return L.notSet;'],
    ['label: "页数",', 'label: L.labelPages,'],
    ['value: `${info.pageCount} 页`,', 'value: L.pages(info.pageCount),'],
    ['label: "文件大小",', 'label: L.labelSize,'],
    ['label: "PDF 版本",', 'label: L.labelVersion,'],
    ['value: info.pdfVersion || "未知",', 'value: info.pdfVersion || L.unknown,'],
    ['label: "标题",', 'label: L.labelTitle,'],
    ['value: info.title || "未设置",', 'value: info.title || L.notSet,'],
    ['label: "作者",', 'label: L.labelAuthor,'],
    ['value: info.author || "未设置",', 'value: info.author || L.notSet,'],
    ['label: "主题",', 'label: L.labelSubject,'],
    ['value: info.subject || "未设置",', 'value: info.subject || L.notSet,'],
    ['label: "关键词",', 'label: L.labelKeywords,'],
    ['value: info.keywords || "未设置",', 'value: info.keywords || L.notSet,'],
    ['label: "创建应用程序",', 'label: L.labelCreator,'],
    ['value: info.creator || "未设置",', 'value: info.creator || L.notSet,'],
    ['label: "PDF 生产者",', 'label: L.labelProducer,'],
    ['value: info.producer || "未设置",', 'value: info.producer || L.notSet,'],
    ['label: "创建时间",', 'label: L.labelCreated,'],
    ['label: "修改时间",', 'label: L.labelModified,'],
    ['`正在读取第 ${files.length + i + 1}/${merged.length} 个文件...`', 'L.readingN(files.length + i + 1)'],
    ['`「${file.name}」已加密，请先使用「解密 PDF」工具移除密码保护后再查看信息。`', 'L.encrypted(file.name)'],
    ['`无法读取「${file.name}」，请确认文件格式是否正确或文件是否已损坏。`', 'L.unreadable(file.name)'],
    ['{progress || "正在读取 PDF 信息..."}', '{progress || L.processing}'],
    ['导出信息为 TXT', '{L.exportTxt}'],
    ['>总页数</p>', '>{L.totalPages}</p>'],
    ['>文件大小</p>', '>{L.labelSize}</p>'],
    ['>PDF 版本</p>', '>{L.labelVersion}</p>'],
    ['元数据详情', '{L.metaDetail}'],
    ['{row.value !== "未设置" && (', '{row.value !== L.notSet && ('],
    ['aria-label={`复制${row.label}`}', 'aria-label={L.copyA11y(row.label)}'],
  ],
};

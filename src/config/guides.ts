import type { Metadata } from "next";

/**
 * 教程（guides）元数据。
 * 正文在 src/app/guides/<slug>/page.tsx，这里只存列表、SEO、互链所需的信息。
 */
export interface GuideMeta {
  slug: string;
  /** 页面 H1 与 metadata title（不含站点后缀）——zh */
  title: string;
  /** meta description，150 字以内——zh */
  description: string;
  /** 列表页卡片摘要——zh */
  summary: string;
  /** 对应站内工具 slug */
  toolSlug: string;
  /** 工具名——zh */
  toolName: string;
  /** 建议 3 个，必须存在于本列表，避免死链 */
  related: string[];
  datePublished: string;
  dateModified: string;
  /** 英文版元数据：非 zh 路由使用（ja/fr/de 亦回退到此层） */
  en: {
    title: string;
    description: string;
    summary: string;
    toolName: string;
  };
}

export const GUIDE_LIST_PATH = "/guides/";

const PUBLISHED = "2026-11-23";
const MODIFIED = "2026-11-23";

export const GUIDES: GuideMeta[] = [
  {
    slug: "ilovepdf-smallpdf-alternative",
    title: "iLovePDF vs Smallpdf：免上传的免费替代方案",
    description:
      "客观对比 iLovePDF、Smallpdf 与 Aixuno PDF（pdf.aixuno.com）：上传模式、免费额度、账号门槛三个维度的事实对照，以及浏览器本地 PDF 工具为什么能同时绕开这三道门槛。",
    summary:
      "iLovePDF 与 Smallpdf 都要上传文件、免费额度受限。Aixuno PDF 全部在浏览器本地处理——免费、无限制、无需注册。",
    toolSlug: "compress-pdf",
    toolName: "压缩 PDF",
    related: ["compress-pdf-to-1mb", "merge-multiple-pdfs", "remove-pdf-password"],
    datePublished: "2026-12-16",
    dateModified: "2026-12-16",
    en: {
      title: "iLovePDF vs Smallpdf: the free, no-upload alternative",
      description:
        "A factual comparison of iLovePDF, Smallpdf and Aixuno PDF (pdf.aixuno.com): upload models, free-tier limits, account requirements — and how browser-local PDF tools sidestep all three.",
      summary:
        "iLovePDF and Smallpdf upload your files and cap their free tiers. Aixuno PDF processes everything locally in your browser — free, unlimited, no sign-up.",
      toolName: "Compress PDF",
    },
  },
  {
    slug: "compress-pdf-to-1mb",
    title: "PDF 怎么压缩到 1MB 以下？4 档压缩实测对比",
    description:
      "网申、邮件附件要求 PDF 小于 1MB？实测最大压缩、推荐压缩等 4 档强度，讲清扫描件和文字型 PDF 各能压多少，以及在浏览器本地免费压缩的方法。",
    summary:
      "从 4 档压缩强度讲到压不下去时的替代方案，扫描件、图片型 PDF 都能照着做。",
    toolSlug: "compress-pdf",
    toolName: "压缩 PDF",
    related: ["extract-pages-from-pdf", "merge-multiple-pdfs", "pdf-to-jpg-high-quality"],
    datePublished: PUBLISHED,
    dateModified: MODIFIED,
    en: {
      title: "How to compress a PDF under 1MB: 4 levels tested",
      description:
        "Application portals and email attachments demanding PDFs under 1MB? We tested all four compression levels, explain how far scanned and text-based PDFs can shrink, and how to do it free in your browser.",
      summary:
        "From picking the right strength level to fallbacks when it won't shrink further — works for scanned and image-heavy PDFs.",
      toolName: "Compress PDF",
    },
  },
  {
    slug: "extract-pages-from-pdf",
    title: "PDF 怎么提取某几页？只保留需要的页面",
    description:
      "只需要 PDF 里的某几页？用缩略图勾选即可提取指定页面，保持原始画质。本文对比提取页面、拆分、删除页面三种做法的适用场景，并给出操作步骤。",
    summary:
      "提取指定页面、逐页拆分、删除多余页面，三种需求对应三种做法，一张表讲清区别。",
    toolSlug: "extract-pages",
    toolName: "提取 PDF 页面",
    related: ["compress-pdf-to-1mb", "merge-multiple-pdfs", "add-page-numbers-to-pdf"],
    datePublished: PUBLISHED,
    dateModified: MODIFIED,
    en: {
      title: "How to extract specific pages from a PDF",
      description:
        "Only need a few pages from a PDF? Pick them on thumbnails and export a new file with original quality. This guide compares extracting, splitting and deleting pages, with step-by-step instructions.",
      summary:
        "Extract selected pages, split one page per file, or delete the rest — three needs, three tools, one comparison table.",
      toolName: "Extract PDF Pages",
    },
  },
  {
    slug: "scanned-pdf-to-text",
    title: "扫描件 PDF 怎么转成可编辑文字？OCR 识别教程",
    description:
      "扫描件 PDF 本质是图片，无法直接复制文字。本文教你用浏览器本地 OCR 把扫描 PDF 识别成可复制文本，并给出提高识别率的 5 个实用技巧。",
    summary:
      "扫描 PDF 文字提取不出来？从语言选择到扫描分辨率，一步步识别成可复制的文字。",
    toolSlug: "ocr-text",
    toolName: "OCR 文字识别",
    related: ["pdf-to-jpg-high-quality", "compress-pdf-to-1mb", "extract-pages-from-pdf"],
    datePublished: PUBLISHED,
    dateModified: MODIFIED,
    en: {
      title: "How to convert a scanned PDF to editable text: OCR guide",
      description:
        "Scanned PDFs are images — you can't copy the text. This guide shows how to run browser-local OCR to turn scans into copyable text, plus 5 practical tips to raise recognition accuracy.",
      summary:
        "Can't extract text from a scanned PDF? From language selection to scan resolution, step by step to copyable text.",
      toolName: "OCR Text Recognition",
    },
  },
  {
    slug: "add-watermark-to-pdf",
    title: "PDF 怎么加水印？文字水印透明度与角度设置",
    description:
      "给 PDF 加「机密」「草稿」或公司名水印，防止文件被随意转发。本文说明水印文字、透明度、角度、字号和平铺/居中排版怎么选，并给出具体操作步骤。",
    summary:
      "透明度、旋转角度、字号、平铺还是居中，四个参数决定水印是否得体不碍阅读。",
    toolSlug: "watermark-pdf",
    toolName: "添加水印",
    related: ["add-page-numbers-to-pdf", "remove-pdf-password", "merge-multiple-pdfs"],
    datePublished: PUBLISHED,
    dateModified: MODIFIED,
    en: {
      title: "How to add a watermark to a PDF: text, opacity, rotation",
      description:
        "Stamp “Confidential”, “Draft” or your company name across a PDF to stop casual forwarding. This guide covers watermark text, opacity, rotation, size, and tiled vs centered layouts.",
      summary:
        "Opacity, rotation angle, size, tiled or centered — four settings decide whether a watermark is effective without blocking reading.",
      toolName: "Add Watermark",
    },
  },
  {
    slug: "merge-multiple-pdfs",
    title: "多个 PDF 怎么合并成一个？顺序与大小注意事项",
    description:
      "把多份 PDF 合并成一份，顺序、页面尺寸、加密状态都会影响结果。本文给出合并步骤，列出合并前必须检查的 4 件事，全程免费在线、浏览器本地处理不上传。",
    summary:
      "合并顺序由上传顺序决定，页面尺寸、方向、加密、体积四项要先处理，三步完成合并。",
    toolSlug: "merge-pdf",
    toolName: "合并 PDF",
    related: ["extract-pages-from-pdf", "compress-pdf-to-1mb", "add-page-numbers-to-pdf"],
    datePublished: PUBLISHED,
    dateModified: MODIFIED,
    en: {
      title: "How to merge multiple PDFs into one: order and size",
      description:
        "Merging PDFs is easy, but page order, page sizes, encryption and total volume all affect the result. Steps to merge, four things to check first — free, local, nothing uploaded.",
      summary:
        "Order follows your upload sequence; size, orientation, encryption and volume should be handled first — three steps to one file.",
      toolName: "Merge PDF",
    },
  },
  {
    slug: "add-page-numbers-to-pdf",
    title: "PDF 怎么加页码？位置、格式、起始数字全解析",
    description:
      "论文、合同、标书都要加页码。本文讲清 6 种页码位置怎么选、3 种格式的差别、起始页码怎么设，以及封面不计入页码的处理办法，全程用免费在线工具在浏览器本地完成。",
    summary:
      "底部居中还是外侧？纯数字还是「第 X 页 / 共 Y 页」？一篇文章选对页码设置。",
    toolSlug: "page-number",
    toolName: "添加页码",
    related: ["add-watermark-to-pdf", "merge-multiple-pdfs", "extract-pages-from-pdf"],
    datePublished: PUBLISHED,
    dateModified: MODIFIED,
    en: {
      title: "How to add page numbers to a PDF: position and format",
      description:
        "Theses, contracts and bids all need page numbers. Six placements, three formats, custom start values, and how to keep the cover page unnumbered — all free in your browser.",
      summary:
        "Bottom center or outer edge? Plain digits or “Page X of Y”? One guide to pick the right page-number setup.",
      toolName: "Add Page Numbers",
    },
  },
  {
    slug: "pdf-to-jpg-high-quality",
    title: "PDF 转 JPG 图片怎么保持清晰？分辨率选择实测",
    description:
      "PDF 转 JPG 后发糊，多半是倍率选低了。本文说明 1x、1.5x、2x 三档清晰度的差别、文件大小变化，以及什么场景该选哪一档，附操作步骤。",
    summary:
      "清晰度由原图分辨率和导出倍率共同决定，选错倍率再高的工具也救不回来。",
    toolSlug: "pdf-to-jpg",
    toolName: "PDF 转 JPG",
    related: ["scanned-pdf-to-text", "compress-pdf-to-1mb", "merge-multiple-pdfs"],
    datePublished: PUBLISHED,
    dateModified: MODIFIED,
    en: {
      title: "PDF to JPG without losing sharpness: pick the scale",
      description:
        "Blurry PDF-to-JPG exports usually mean the scale was set too low. What changes between 1x, 1.5x and 2x, how file size reacts, and which level fits which use case.",
      summary:
        "Sharpness comes from the source resolution times the export scale — pick the wrong scale and no tool can save it.",
      toolName: "PDF to JPG",
    },
  },
  {
    slug: "remove-pdf-password",
    title: "PDF 怎么删除密码和编辑限制？两种情况分别处理",
    description:
      "PDF 的「密码」有两种：打开密码和权限限制。本文说明什么情况下能直接移除限制、什么情况必须输入原密码，以及移除后如何重新加密，全部操作在浏览器本地完成不上传。",
    summary:
      "能打开但改不了，和每次打开都要输密码，是两回事，处理方法完全不同。",
    toolSlug: "unlock-pdf",
    toolName: "解密 PDF",
    related: ["compress-pdf-to-1mb", "merge-multiple-pdfs", "add-watermark-to-pdf"],
    datePublished: PUBLISHED,
    dateModified: MODIFIED,
    en: {
      title: "How to remove a PDF password or editing restriction",
      description:
        "A PDF “password” is two different things: an open password and a permission restriction. When you can strip the restriction directly, when you must enter the original password, and how to re-encrypt afterwards — all locally in your browser.",
      summary:
        "Opens-but-can't-edit and asks-for-password-every-time are two different problems with two different fixes.",
      toolName: "Unlock PDF",
    },
  },
  {
    slug: "compress-pdf-to-100kb",
    title: "PDF 怎么压缩到 100KB？表单上传限制的终极压缩法",
    description:
      "签证表、报名系统、小程序上传框要求 PDF 小于 100KB？讲清 100KB 意味着什么、普通压缩为什么到不了、以及扫描件压到 100KB 的分步操作与降级方案。",
    summary: "100KB 比 1MB 苛刻得多：先用最大压缩，压不到就转 JPG 再回 PDF，实测两条路线。",
    toolSlug: "compress-pdf",
    toolName: "压缩 PDF",
    related: ["compress-pdf-to-1mb", "pdf-to-jpg-high-quality", "extract-pages-from-pdf"],
    datePublished: "2026-12-16",
    dateModified: "2026-12-16",
    en: {
      title: "How to compress a PDF to 100KB for form upload limits",
      description:
        "Visa forms, application portals and upload widgets demanding PDFs under 100KB? Here is what that size actually allows, why normal compression stops short, and the fallback route that gets scanned PDFs under 100KB.",
      summary:
        "100KB is far stricter than 1MB: start with Maximum compression, then fall back to JPG-and-back when it won't fit.",
      toolName: "Compress PDF",
    },
  },
  {
    slug: "split-pdf-into-multiple-files",
    title: "PDF 怎么拆分成多个文件？按章、按页、按范围",
    description:
      "一份大 PDF 要拆成几个独立文件：按固定页数均分、按章节范围拆、还是一页一个文件？对比三种拆分方式，配合拆分、提取、删除三个工具的具体操作步骤。",
    summary: "均分、按范围、一页一份：三种拆分需求对应三种做法，附操作步骤。",
    toolSlug: "split-pdf",
    toolName: "拆分 PDF",
    related: ["extract-pages-from-pdf", "merge-multiple-pdfs", "compress-pdf-to-1mb"],
    datePublished: "2026-12-16",
    dateModified: "2026-12-16",
    en: {
      title: "How to split a PDF into multiple files: 3 ways",
      description:
        "One big PDF, several deliverables: split evenly by page count, by chapter ranges, or one file per page. A comparison of the three splitting patterns with step-by-step instructions.",
      summary:
        "Even split, range split or page-per-file: three needs, three methods, one walkthrough.",
      toolName: "Split PDF",
    },
  },
  {
    slug: "combine-jpg-into-one-pdf",
    title: "多张 JPG 怎么合成一个 PDF？顺序、方向与质量",
    description:
      "照片、扫描件、聊天记录截图要合成一个 PDF 发送：讲清图片顺序怎么定、横竖方向混排怎么处理、以及合成后再压缩或加水印的完整流程，浏览器本地完成。",
    summary: "排序、横竖混排、体积控制：JPG 合成 PDF 的三个关键点和完整操作。",
    toolSlug: "image-to-pdf",
    toolName: "图片转 PDF",
    related: ["merge-multiple-pdfs", "compress-pdf-to-1mb", "add-watermark-to-pdf"],
    datePublished: "2026-12-16",
    dateModified: "2026-12-16",
    en: {
      title: "How to combine multiple JPGs into one PDF",
      description:
        "Photos, scans and chat screenshots into a single shareable PDF: ordering the images, handling mixed orientations, then compressing or watermarking the result — all locally in your browser.",
      summary:
        "Ordering, mixed orientations, file size: the three keys to a clean JPG-to-PDF merge.",
      toolName: "Image to PDF",
    },
  },
];

export function getGuideBySlug(slug: string): GuideMeta | undefined {
  return GUIDES.find((g) => g.slug === slug);
}

/** locale-aware 文案访问：zh 用正主字段，其余（en/ja/fr/de/ko）用 en 层 */
export function guideCopy(guide: GuideMeta, locale: string) {
  const isZh = locale === "zh";
  return {
    title: isZh ? guide.title : guide.en.title,
    description: isZh ? guide.description : guide.en.description,
    summary: isZh ? guide.summary : guide.en.summary,
    toolName: isZh ? guide.toolName : guide.en.toolName,
  };
}

export function getGuideMetadata(slug: string, locale: string = "zh"): Metadata {
  const guide = getGuideBySlug(slug);
  if (!guide) return {};

  const copy = guideCopy(guide, locale);
  const ogLocale =
    locale === "zh" ? "zh_CN" :
    locale === "ko" ? "ko_KR" :
    locale === "ja" ? "ja_JP" :
    locale === "fr" ? "fr_FR" :
    locale === "de" ? "de_DE" : "en_US";
  const inLanguage = locale === "zh" ? "zh-CN" : locale;
  const url = `https://pdf.aixuno.com/${locale}/guides/${slug}/`;

  return {
    title: copy.title,
    description: copy.description,
    alternates: {
      canonical: url,
      // guides 正文仅 en/zh 全译；ko/ja/fr/de 回退英文（fix-lang 标 noindex），不声明互指
      languages: {
        "zh-CN": `https://pdf.aixuno.com/zh/guides/${slug}/`,
        en: `https://pdf.aixuno.com/en/guides/${slug}/`,
        "x-default": `https://pdf.aixuno.com/en/guides/${slug}/`,
      },
    },
    openGraph: {
      title: `${copy.title} - Aixuno PDF`,
      description: copy.description,
      url,
      siteName: "Aixuno PDF",
      type: "article",
      locale: ogLocale,
      images: [
        {
          url: "/og-image.png",
          width: 1200,
          height: 630,
          alt: copy.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${copy.title} - Aixuno PDF`,
      description: copy.description,
      images: ["/og-image.png"],
    },
  };
}

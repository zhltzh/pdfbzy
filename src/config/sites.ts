export type AixunoSiteId = "markdown" | "image" | "compress" | "pdf" | "bg" | "scan" | "idphoto" | "restore" | "watermark";

export type AixunoSite = {
  id: AixunoSiteId;
  href: string;
  label: string;
  labelEn: string;
  labelKo: string;
};

/** Shared Aixuno network. Links always point at the root path of each site. */
export const AIXUNO_SITES: AixunoSite[] = [
<<<<<<< HEAD
  { id: "markdown", href: "https://aixuno.com/", label: "Markdown 转换" },
  { id: "image", href: "https://image.aixuno.com/", label: "Pixkit 图片批量处理" },
  { id: "compress", href: "https://compress.aixuno.com/", label: "文件压缩" },
  { id: "pdf", href: "https://pdf.aixuno.com/", label: "PDF 工具" },
  { id: "bg", href: "https://bg.aixuno.com/", label: "AI 抠图" },
  { id: "scan", href: "https://scan.aixuno.com/", label: "文档扫描" },
  { id: "idphoto", href: "https://idphoto.aixuno.com/", label: "证件照制作" },
  { id: "restore", href: "https://restore.aixuno.com/", label: "老照片修复" },
  { id: "watermark", href: "https://watermark.aixuno.com/", label: "视频去水印" },
=======
  { id: "markdown", href: "https://aixuno.com/", label: "Markdown 转换", labelEn: "Markdown", labelKo: "마크다운 변환" },
  { id: "image", href: "https://image.aixuno.com/", label: "Pixkit 图片", labelEn: "Pixkit Images", labelKo: "Pixkit 이미지 도구" },
  { id: "compress", href: "https://compress.aixuno.com/", label: "文件压缩", labelEn: "File Compress", labelKo: "파일 압축" },
  { id: "pdf", href: "https://pdf.aixuno.com/", label: "PDF 工具", labelEn: "PDF Tools", labelKo: "PDF 도구" },
  { id: "bg", href: "https://bg.aixuno.com/", label: "AI 抠图", labelEn: "AI Cutout", labelKo: "AI 배경 제거" },
  { id: "scan", href: "https://scan.aixuno.com/", label: "文档扫描", labelEn: "Doc Scanner", labelKo: "문서 스캔" },
  { id: "restore", href: "https://restore.aixuno.com/", label: "老照片修复", labelEn: "Photo Restore", labelKo: "옛날사진 복원" },
  { id: "watermark", href: "https://watermark.aixuno.com/", label: "视频去水印", labelEn: "Watermark Remover", labelKo: "영상 워터마크 제거" },
>>>>>>> 9641cb4 (feat(i18n/brand/seo): next-intl [locale] migration (en/zh/ko, in progress — CI build may not pass yet, Pages keeps serving last good build); rebrand PDFBzy→Aixuno PDF sitewide; regenerate brand og-image; IndexNow auto-ping + site-group key)
];

export const CURRENT_SITE: AixunoSiteId = "pdf";

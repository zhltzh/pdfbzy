import type { Metadata } from "next";
import { getToolBySlug } from "./tools";
import { getToolContent } from "./tool-content";
import { toolText } from "@/lib/i18n-tool";

/**
 * Generate the full SEO metadata (title/description/canonical/OG) for a tool
 * page in the requested locale.
 */
export function getToolMetadata(slug: string, locale: string): Metadata {
  const tool = getToolBySlug(slug);
  if (!tool) return {};

  const copy = toolText(tool, locale);
  const content = getToolContent(slug);
  const desc = content?.shortIntro || copy.metaDescription;
  const isZh = locale === "zh";
  const isKo = locale === "ko";
  const base = `https://pdf.aixuno.com/${locale}`;
  const canonical = `${base}/${slug}`;
  const ogTitle = isZh
    ? `${copy.name} - 免费在线工具 | Aixuno PDF`
    : isKo
    ? `${copy.name} - 무료 온라인 도구 | Aixuno PDF`
    : `${copy.name} — Free Online Tool | Aixuno PDF`;

  return {
    title: copy.name,
    description: desc,
    alternates: {
      canonical,
      languages: {
        en: `https://pdf.aixuno.com/en/${slug}`,
        "zh-CN": `https://pdf.aixuno.com/zh/${slug}`,
        ko: `https://pdf.aixuno.com/ko/${slug}`,
        "x-default": `https://pdf.aixuno.com/en/${slug}`,
      },
    },
    openGraph: {
<<<<<<< HEAD
      title: `${tool.name} - 免费在线工具 | Aixuno PDF`,
      description: desc,
      url: `https://pdf.aixuno.com/${slug}`,
=======
      title: ogTitle,
      description: desc,
      url: canonical,
>>>>>>> 9641cb4 (feat(i18n/brand/seo): next-intl [locale] migration (en/zh/ko, in progress — CI build may not pass yet, Pages keeps serving last good build); rebrand PDFBzy→Aixuno PDF sitewide; regenerate brand og-image; IndexNow auto-ping + site-group key)
      siteName: "Aixuno PDF",
      type: "website",
      locale: isZh ? "zh_CN" : isKo ? "ko_KR" : "en_US",
      images: [
        {
          url: "/og-image.png",
          width: 1200,
          height: 630,
<<<<<<< HEAD
          alt: `Aixuno PDF ${tool.name} - 免费在线 PDF 工具`,
=======
          alt: isZh
            ? `Aixuno PDF ${copy.name} - 免费在线 PDF 工具`
            : `Aixuno PDF ${copy.name} - Free Online PDF Tool`,
>>>>>>> 9641cb4 (feat(i18n/brand/seo): next-intl [locale] migration (en/zh/ko, in progress — CI build may not pass yet, Pages keeps serving last good build); rebrand PDFBzy→Aixuno PDF sitewide; regenerate brand og-image; IndexNow auto-ping + site-group key)
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
<<<<<<< HEAD
      title: `${tool.name} - 免费在线工具 | Aixuno PDF`,
=======
      title: ogTitle,
>>>>>>> 9641cb4 (feat(i18n/brand/seo): next-intl [locale] migration (en/zh/ko, in progress — CI build may not pass yet, Pages keeps serving last good build); rebrand PDFBzy→Aixuno PDF sitewide; regenerate brand og-image; IndexNow auto-ping + site-group key)
      description: desc,
      images: ["/og-image.png"],
    },
  };
}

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
  const isZh = locale === "zh";
  const isKo = locale === "ko";
  // zh pages use the richer zh shortIntro; en/ko pages must use their own
  // localized metaDescription — falling back to the zh shortIntro would put
  // Chinese text on en/ko pages.
  const desc = isZh
    ? content?.shortIntro || copy.metaDescription
    : copy.metaDescription;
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
        ja: `https://pdf.aixuno.com/ja/${slug}`,
        fr: `https://pdf.aixuno.com/fr/${slug}`,
        de: `https://pdf.aixuno.com/de/${slug}`,
        "x-default": `https://pdf.aixuno.com/en/${slug}`,
      },
    },
    openGraph: {

      title: ogTitle,
      description: desc,
      url: canonical,
      siteName: "Aixuno PDF",
      type: "website",
      locale:
        isZh ? "zh_CN" :
        isKo ? "ko_KR" :
        locale === "ja" ? "ja_JP" :
        locale === "fr" ? "fr_FR" :
        locale === "de" ? "de_DE" : "en_US",
      images: [
        {
          url: "/og-image.png",
          width: 1200,
          height: 630,

          alt: isZh
            ? `Aixuno PDF ${copy.name} - 免费在线 PDF 工具`
            : `Aixuno PDF ${copy.name} - Free Online PDF Tool`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",

      title: ogTitle,
      description: desc,
      images: ["/og-image.png"],
    },
  };
}

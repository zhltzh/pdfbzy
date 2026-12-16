import { MetadataRoute } from "next";
import { BUILT_TOOL_SLUGS } from "@/config/built-tools";
import { GUIDES } from "@/config/guides";

const LOCALES = ["en", "zh", "ko", "ja", "fr", "de"] as const;

function languages(path: string): Record<string, string> {
  const base = "https://pdf.aixuno.com";
  const url = (alt: string) =>
    path === "/" ? `${base}/${alt}/` : `${base}/${alt}${path}`;
  return {
    en: url("en"),
    "zh-CN": url("zh"),
    ko: url("ko"),
    ja: url("ja"),
    fr: url("fr"),
    de: url("de"),
    "x-default": url("en"),
  };
}

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://pdf.aixuno.com";
  // 固定最后修改时间，保证静态导出的 sitemap 内容确定；内容变更时手动更新
  const lastModified = new Date("2026-11-26");

  // 静态页面：首页、工具目录、法务页与教程列表已六语本地化（zh 中文正文，其余英文正文）
  const localizedPaths = [
    { path: "/", changeFrequency: "daily" as const, priority: 1.0 },
    { path: "/tools/", changeFrequency: "daily" as const, priority: 0.9 },
    { path: "/about/", changeFrequency: "monthly" as const, priority: 0.4 },
    { path: "/privacy/", changeFrequency: "monthly" as const, priority: 0.4 },
    { path: "/terms/", changeFrequency: "monthly" as const, priority: 0.3 },
    { path: "/contact/", changeFrequency: "monthly" as const, priority: 0.4 },
    { path: "/guides/", changeFrequency: "weekly" as const, priority: 0.8 },
  ];

  const localizedPages = localizedPaths.flatMap(({ path, changeFrequency, priority }) =>
    LOCALES.map((locale) => ({
      url: path === "/" ? `${baseUrl}/${locale}/` : `${baseUrl}/${locale}${path}`,
      lastModified,
      changeFrequency,
      priority,
      alternates: { languages: languages(path) },
    }))
  );

  // 工具页面（仅已实现的工具，双语言）
  const toolPages = BUILT_TOOL_SLUGS.flatMap((slug) =>
    LOCALES.map((locale) => ({
      url: `${baseUrl}/${locale}/${slug}/`,
      lastModified,
      changeFrequency: "weekly" as const,
      priority: 0.85,
      alternates: { languages: languages(`/${slug}/`) },
    }))
  );

  // 教程页面：zh 中文正文，其余语言英文正文，六语全收
  const guidePages = GUIDES.flatMap((guide) =>
    LOCALES.map((locale) => ({
      url: `${baseUrl}/${locale}/guides/${guide.slug}/`,
      lastModified: new Date(guide.dateModified),
      changeFrequency: "monthly" as const,
      priority: 0.7,
      alternates: { languages: languages(`/guides/${guide.slug}/`) },
    }))
  );

  return [...localizedPages, ...toolPages, ...guidePages];
}

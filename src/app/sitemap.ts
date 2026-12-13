import { MetadataRoute } from "next";
import { BUILT_TOOL_SLUGS } from "@/config/built-tools";
import { GUIDES } from "@/config/guides";

const LOCALES = ["en", "zh", "ko"] as const;

function languages(path: string): Record<string, string> {
  const base = "https://pdf.aixuno.com";
  const url = (alt: string) =>
    path === "/" ? `${base}/${alt}/` : `${base}/${alt}${path}`;
  return {
    en: url("en"),
    "zh-CN": url("zh"),
    ko: url("ko"),
    "x-default": url("en"),
  };
}

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://pdf.aixuno.com";
  // 固定最后修改时间，保证静态导出的 sitemap 内容确定；内容变更时手动更新
  const lastModified = new Date("2026-11-26");

  // 静态页面（双语言，hreflang 互指）
  const staticPaths = [
    { path: "/", changeFrequency: "daily" as const, priority: 1.0 },
    { path: "/tools/", changeFrequency: "daily" as const, priority: 0.9 },
    { path: "/about/", changeFrequency: "monthly" as const, priority: 0.4 },
    { path: "/privacy/", changeFrequency: "monthly" as const, priority: 0.4 },
    { path: "/terms/", changeFrequency: "monthly" as const, priority: 0.3 },
    { path: "/contact/", changeFrequency: "monthly" as const, priority: 0.4 },
    { path: "/guides/", changeFrequency: "weekly" as const, priority: 0.8 },
  ];

  const staticPages = staticPaths.flatMap(({ path, changeFrequency, priority }) =>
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

  // 教程页面：中文已发布，英文长文待批次 A2；先只收录 zh
  const guidePages = GUIDES.map((guide) => ({
    url: `${baseUrl}/zh/guides/${guide.slug}/`,
    lastModified: new Date(guide.dateModified),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticPages, ...toolPages, ...guidePages];
}

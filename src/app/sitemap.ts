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

  // 静态页面：首页与工具目录已三语本地化（hreflang 互指）
  const localizedPaths = [
    { path: "/", changeFrequency: "daily" as const, priority: 1.0 },
    { path: "/tools/", changeFrequency: "daily" as const, priority: 0.9 },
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

  // 未翻译的静态页（about/privacy/terms/contact/guides 列表）内容为中文，
  // 仅收录 zh，en/ko 副本通过页面 canonical 收敛到 zh，不重复提交
  const zhOnlyPaths = [
    { path: "/about/", priority: 0.4 },
    { path: "/privacy/", priority: 0.4 },
    { path: "/terms/", priority: 0.3 },
    { path: "/contact/", priority: 0.4 },
    { path: "/guides/", changeFrequency: "weekly" as const, priority: 0.8 },
  ];

  const zhOnlyPages = zhOnlyPaths.map(({ path, priority }) => ({
    url: `${baseUrl}/zh${path}`,
    lastModified,
    changeFrequency: "monthly" as const,
    priority,
  }));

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

  return [...localizedPages, ...zhOnlyPages, ...toolPages, ...guidePages];
}

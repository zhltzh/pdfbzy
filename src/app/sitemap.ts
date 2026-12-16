import { MetadataRoute } from "next";
import { BUILT_TOOL_SLUGS } from "@/config/built-tools";
import { GUIDES } from "@/config/guides";

const LOCALES = ["en", "zh", "ko"] as const;
// Guides 正文仅 en/zh 完整翻译；ko/ja/fr/de 是英文回退（noindex，见 scripts/fix-lang.cjs）
const GUIDE_LOCALES = ["en", "zh"] as const;

function languages(path: string, locales: readonly string[] = LOCALES): Record<string, string> {
  const base = "https://pdf.aixuno.com";
  const url = (alt: string) =>
    path === "/" ? `${base}/${alt}/` : `${base}/${alt}${path}`;
  const map: Record<string, string> = {};
  for (const alt of locales) {
    map[alt === "zh" ? "zh-CN" : alt] = url(alt);
  }
  map["x-default"] = url("en");
  return map;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://pdf.aixuno.com";
  // 固定最后修改时间，保证静态导出的 sitemap 内容确定；内容变更时手动更新
  const lastModified = new Date("2026-11-26");

  // 静态页面：首页、工具目录与教程列表已三语本地化；法务页仅 en/zh 全译
  // （ko 法务页为英文克隆，fix-lang 标 noindex，不进 sitemap）
  const localizedPaths: { path: string; changeFrequency: "daily" | "weekly" | "monthly"; priority: number; locales?: readonly string[] }[] = [
    { path: "/", changeFrequency: "daily", priority: 1.0 },
    { path: "/tools/", changeFrequency: "daily", priority: 0.9 },
    { path: "/about/", changeFrequency: "monthly", priority: 0.4, locales: ["en", "zh"] },
    { path: "/privacy/", changeFrequency: "monthly", priority: 0.4, locales: ["en", "zh"] },
    { path: "/terms/", changeFrequency: "monthly", priority: 0.3, locales: ["en", "zh"] },
    { path: "/contact/", changeFrequency: "monthly", priority: 0.4, locales: ["en", "zh"] },
    { path: "/guides/", changeFrequency: "weekly", priority: 0.8 },
  ];

  const localizedPages = localizedPaths.flatMap(({ path, changeFrequency, priority, locales }) =>
    (locales ?? LOCALES).map((locale) => ({
      url: path === "/" ? `${baseUrl}/${locale}/` : `${baseUrl}/${locale}${path}`,
      lastModified,
      changeFrequency,
      priority,
      alternates: { languages: languages(path, locales ?? LOCALES) },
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

  // 教程页面：仅 en/zh 全译收录；ko/ja/fr/de guide 回退英文（fix-lang 标 noindex）
  const guidePages = GUIDES.flatMap((guide) =>
    GUIDE_LOCALES.map((locale) => ({
      url: `${baseUrl}/${locale}/guides/${guide.slug}/`,
      lastModified: new Date(guide.dateModified),
      changeFrequency: "monthly" as const,
      priority: 0.7,
      alternates: { languages: languages(`/guides/${guide.slug}/`, GUIDE_LOCALES) },
    }))
  );

  return [...localizedPages, ...toolPages, ...guidePages];
}

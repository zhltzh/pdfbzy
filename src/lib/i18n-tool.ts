import { useLocale } from "next-intl";
import type { ToolDefinition, ToolCategory } from "@/config/tools";
import { toolEn, categoriesEn } from "@/config/tools.en";
import { toolKo, categoriesKo } from "@/config/tools.ko";

/**
 * Locale-aware accessor for tool/category metadata.
 * Chinese comes from the canonical config, English from tools.en.ts,
 * Korean from tools.ko.ts.
 */
export function toolText(tool: ToolDefinition, locale: string) {
  if (locale === "en") return toolEn(tool);
  if (locale === "ko") return toolKo(tool);
  return {
    name: tool.name,
    shortName: tool.shortName,
    description: tool.description,
    metaDescription: tool.metaDescription,
    keywords: tool.keywords,
  };
}

export function categoryText(cat: ToolCategory, locale: string) {
  if (locale === "en") {
    const en = categoriesEn[cat.id];
    if (en) return en;
  }
  if (locale === "ko") {
    const ko = categoriesKo[cat.id];
    if (ko) return ko;
  }
  return { name: cat.name, description: cat.description };
}

/** Client-side hook variant. */
export function useToolText(tool: ToolDefinition) {
  const locale = useLocale();
  return toolText(tool, locale);
}

import { useLocale } from "next-intl";
import type { ToolDefinition, ToolCategory } from "@/config/tools";
import { toolEn, categoriesEn } from "@/config/tools.en";
import { toolKo, categoriesKo } from "@/config/tools.ko";

/**
 * Locale-aware accessor for tool/category metadata.
 * Chinese comes from the canonical config, English from tools.en.ts,
 * Korean from tools.ko.ts; ja/fr/de fall back to English (readable
 * for those users, unlike the Chinese canonical layer).
 */
export function toolText(tool: ToolDefinition, locale: string) {
  if (locale === "zh") {
    return {
      name: tool.name,
      shortName: tool.shortName,
      description: tool.description,
      metaDescription: tool.metaDescription,
      keywords: tool.keywords,
    };
  }
  if (locale === "ko") return toolKo(tool);
  return toolEn(tool);
}

export function categoryText(cat: ToolCategory, locale: string) {
  if (locale === "zh") {
    return { name: cat.name, description: cat.description };
  }
  if (locale === "ko") {
    const ko = categoriesKo[cat.id];
    if (ko) return ko;
    return { name: cat.name, description: cat.description };
  }
  const en = categoriesEn[cat.id];
  if (en) return en;
  return { name: cat.name, description: cat.description };
}

/** Client-side hook variant. */
export function useToolText(tool: ToolDefinition) {
  const locale = useLocale();
  return toolText(tool, locale);
}

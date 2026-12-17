"use client";

import { useState } from "react";
import { Menu, X, FileText, ChevronRight } from "lucide-react";
import { useLocale } from "next-intl";
import { cn } from "@/lib/utils";
import { categories, availableTools } from "@/config/tools";
import { BUILT_TOOL_SLUGS } from "@/config/built-tools";
import { categoryText, toolText } from "@/lib/i18n-tool";
import { Link, usePathname } from "@/i18n/navigation";

// 只展示已实现（有页面）的工具，避免导航到 404
const builtTools = availableTools.filter(
  (t) => BUILT_TOOL_SLUGS.includes(t.slug as (typeof BUILT_TOOL_SLUGS)[number])
);

// ThemeToggle ships with phase P4 (token migration). Until components read
// the shared CSS variables, switching data-theme has no visual effect, so the
// control stays hidden to avoid a dead button.

const LANG_OPTIONS = [
  { id: "zh", label: "中文" },
  { id: "en", label: "EN" },
  { id: "ko", label: "한국어" },
  { id: "ja", label: "日本語" },
  { id: "fr", label: "FR" },
  { id: "de", label: "DE" },
] as const;

function LanguageSwitch() {
  const locale = useLocale();
  const pathname = usePathname();
  const current = LANG_OPTIONS.find((l) => l.id === locale) ?? LANG_OPTIONS[1];
  return (
    <div className="group relative">
      <button
        type="button"
        aria-haspopup="true"
        className="flex items-center gap-1.5 rounded-lg border border-gray-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-gray-700 transition-colors hover:border-primary hover:text-primary"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" className="h-3.5 w-3.5">
          <circle cx="12" cy="12" r="10" />
          <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
        </svg>
        {current.label}
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" className="h-3 w-3">
          <path d="M6 9l6 6 6-6" />
        </svg>
      </button>
      <div className="invisible absolute right-0 top-[calc(100%+8px)] z-50 min-w-[130px] rounded-xl border border-gray-200 bg-white p-1.5 opacity-0 shadow-[0_12px_32px_rgba(0,0,0,0.14)] transition-opacity group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
        {LANG_OPTIONS.map((l) =>
          l.id === locale ? (
            <span
              key={l.id}
              aria-current="true"
              lang={l.id}
              className="block cursor-default rounded-lg bg-primary/10 px-3 py-2 text-xs font-bold text-primary"
            >
              {l.label}
            </span>
          ) : (
            <Link
              key={l.id}
              href={pathname}
              locale={l.id}
              lang={l.id}
              className="block rounded-lg px-3 py-2 text-xs font-medium text-gray-700 transition-colors hover:bg-gray-100 hover:text-gray-900"
            >
              {l.label}
            </Link>
          ),
        )}
      </div>
    </div>
  );
}

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const locale = useLocale();
  const isZh = locale === "zh";
  const t = {
    tools:
      isZh ? "所有工具" :
      locale === "ko" ? "모든 도구" :
      locale === "ja" ? "すべてのツール" :
      locale === "fr" ? "Tous les outils" :
      locale === "de" ? "Alle Tools" : "All Tools",
    guides:
      isZh ? "教程" :
      locale === "ko" ? "가이드" :
      locale === "ja" ? "ガイド" :
      locale === "fr" ? "Guides" :
      locale === "de" ? "Anleitungen" : "Guides",
    viewAll: (n: number) =>
      isZh ? `查看全部 ${n} 个工具` :
      locale === "ko" ? `전체 ${n}개 도구 보기` :
      locale === "ja" ? `すべての ${n} 個のツールを見る` :
      locale === "fr" ? `Voir les ${n} outils` :
      locale === "de" ? `Alle ${n} Tools ansehen` : `View all ${n} tools`,
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-white">
              <FileText className="h-5 w-5" />
            </div>
            <span className="text-xl font-bold text-gray-900">
              PDF<span className="text-primary">Bzy</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex md:items-center md:gap-1">
            {categories.map((cat) => {
              const catTools = builtTools.filter(
                (t) => t.category === cat.id
              );
              const catLabel = categoryText(cat, locale).name;
              return (
                <div key={cat.id} className="relative group">
                  <Link
                    href={{ pathname: "/tools", hash: cat.id }}
                    className="inline-flex items-center px-3 py-2 text-sm font-medium text-gray-600 hover:text-primary rounded-md hover:bg-gray-50 transition-colors"
                  >
                    {catLabel}
                  </Link>
                  <div className="absolute left-0 top-full z-50 hidden group-hover:block pt-2">
                    <div className="w-64 rounded-lg border bg-white p-2 shadow-lg">
                      {catTools.slice(0, 6).map((tool) => {
                        const copy = toolText(tool, locale);
                        return (
                          <Link
                            key={tool.id}
                            href={`/${tool.slug}` as never}
                            className="flex items-center gap-2 rounded-md px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 hover:text-primary transition-colors"
                          >
                            <tool.icon className="h-4 w-4" />
                            {copy.name}
                          </Link>
                        );
                      })}
                      {catTools.length > 6 && (
                        <Link
                          href={{ pathname: "/tools", hash: cat.id }}
                          className="mt-1 flex items-center gap-2 rounded-md border-t border-gray-100 px-3 py-2 text-sm font-medium text-primary hover:bg-gray-50 transition-colors"
                        >
                          {t.viewAll(catTools.length)}
                          <ChevronRight className="h-3.5 w-3.5" />
                        </Link>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
            <Link
              href="/tools"
              className="inline-flex items-center px-3 py-2 text-sm font-medium text-gray-600 hover:text-primary rounded-md hover:bg-gray-50 transition-colors"
            >
              {t.tools}
            </Link>
            <Link
              href="/guides"
              className="inline-flex items-center px-3 py-2 text-sm font-medium text-gray-600 hover:text-primary rounded-md hover:bg-gray-50 transition-colors"
            >
              {t.guides}
            </Link>
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-2">
            <LanguageSwitch />
            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="inline-flex items-center justify-center rounded-md p-2 text-gray-600 hover:bg-gray-100 md:hidden"
              aria-label="Menu"
            >
              {isMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={cn(
          "md:hidden border-t overflow-hidden transition-all duration-200",
          isMenuOpen ? "max-h-screen" : "max-h-0"
        )}
      >
        <div className="space-y-1 px-4 py-3">
          {categories.map((cat) => {
            const catTools = builtTools.filter(
              (t) => t.category === cat.id
            );
            if (catTools.length === 0) return null;
            return (
              <div key={cat.id}>
                <Link
                  href={{ pathname: "/tools", hash: cat.id }}
                  className="block px-3 py-2 text-sm font-medium text-gray-700 hover:text-primary"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {categoryText(cat, locale).name}
                </Link>
                <div className="pl-4 space-y-0.5">
                  {catTools.map((tool) => {
                    const copy = toolText(tool, locale);
                    return (
                      <Link
                        key={tool.id}
                        href={`/${tool.slug}` as never}
                        className="flex items-center gap-2 px-3 py-1.5 text-sm text-gray-500 hover:text-primary"
                        onClick={() => setIsMenuOpen(false)}
                      >
                        <tool.icon className="h-3.5 w-3.5" />
                        {copy.name}
                      </Link>
                    );
                  })}
                </div>
              </div>
            );
          })}
          <Link
            href="/tools"
            className="block px-3 py-2 text-sm font-medium text-primary"
            onClick={() => setIsMenuOpen(false)}
          >
            {t.tools} →
          </Link>
          <Link
            href="/guides"
            className="block px-3 py-2 text-sm font-medium text-gray-700 hover:text-primary"
            onClick={() => setIsMenuOpen(false)}
          >
            {isZh ? "PDF 教程" : locale === "ko" ? "PDF 가이드" : "PDF Guides"}
          </Link>
        </div>
      </div>
    </header>
  );
}

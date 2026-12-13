import { useLocale } from "next-intl";
import { FileText } from "lucide-react";
import { categories, availableTools } from "@/config/tools";
import { BUILT_TOOL_SLUGS } from "@/config/built-tools";
import { ShareLinks } from "@/components/share-links";
import { AIXUNO_SITES, CURRENT_SITE } from "@/config/sites";
import { categoryText, toolText } from "@/lib/i18n-tool";
import { Link } from "@/i18n/navigation";

const CURRENT_SITE_ID = CURRENT_SITE;

// 已构建的工具（避免链接到未开发页面）
const builtTools = availableTools.filter((t) =>
  BUILT_TOOL_SLUGS.includes(t.slug as (typeof BUILT_TOOL_SLUGS)[number])
);

export function Footer() {
  const locale = useLocale();
  const isZh = locale === "zh";
  const siteLabel = (site: (typeof AIXUNO_SITES)[number]) =>
    locale === "zh" ? site.label : locale === "ko" ? site.labelKo : site.labelEn;

  return (
    <footer className="border-t bg-gray-50">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-white">
                <FileText className="h-4 w-4" />
              </div>
              <span className="text-lg font-bold text-gray-900">
                PDF<span className="text-primary">Bzy</span>
              </span>
            </Link>
            <p className="mt-3 text-sm text-gray-500">
              {isZh
                ? "免费在线 PDF 工具平台。合并、拆分、转换、编辑、签名 PDF，全部免费，无需注册。"
                : locale === "ko"
                  ? "무료 온라인 PDF 도구 플랫폼. PDF 병합, 분할, 변환, 편집, 서명까지 모두 무료, 가입 불필요."
                  : "Free online PDF tools. Merge, split, convert, edit and sign PDFs — always free, no sign-up."}
            </p>
          </div>

          {/* Categories */}
          {categories.map((cat) => {
            const catTools = builtTools.filter(
              (t) => t.category === cat.id
            );
            return (
              <div key={cat.id}>
                <h3 className="text-sm font-semibold text-gray-900">
                  {categoryText(cat, locale).name}
                </h3>
                <ul className="mt-3 space-y-2">
                  {catTools.map((tool) => (
                    <li key={tool.id}>
                      <Link
                        href={`/${tool.slug}` as never}
                        className="text-sm text-gray-500 hover:text-primary transition-colors"
                      >
                        {toolText(tool, locale).name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        {/* 站群导航 */}
        <div className="mt-8 border-t pt-6">
          <div className="text-xs font-semibold uppercase tracking-widest text-gray-400">
            {isZh ? "Aixuno 工具生态" : locale === "ko" ? "Aixuno 도구 생태계" : "Aixuno Tools"}
          </div>
          <nav aria-label={isZh ? "Aixuno 站群" : locale === "ko" ? "Aixuno 사이트 모음" : "Aixuno network"} className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm">
            {AIXUNO_SITES.map((site) =>
              site.id === CURRENT_SITE_ID ? (
                <span key={site.id} aria-current="page" className="font-semibold text-gray-900">
                  {siteLabel(site)}
                </span>
              ) : (
                <a
                  key={site.id}
                  href={site.href}
                  className="text-gray-500 transition-colors hover:text-primary"
                >
                  {siteLabel(site)}
                </a>
              )
            )}
          </nav>
        </div>

        {/* 底部信息 */}
        <div className="mt-8 border-t pt-8">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm">
              <Link href="/about" className="text-gray-500 hover:text-primary transition-colors">
                {isZh ? "关于我们" : locale === "ko" ? "소개" : "About"}
              </Link>
              <Link href="/privacy" className="text-gray-500 hover:text-primary transition-colors">
                {isZh ? "隐私政策" : locale === "ko" ? "개인정보처리방침" : "Privacy Policy"}
              </Link>
              <Link href="/terms" className="text-gray-500 hover:text-primary transition-colors">
                {isZh ? "使用条款" : locale === "ko" ? "서비스 이용약관" : "Terms of Service"}
              </Link>
              <Link href="/contact" className="text-gray-500 hover:text-primary transition-colors">
                {isZh ? "联系我们" : locale === "ko" ? "문의하기" : "Contact"}
              </Link>
              <Link href="/guides" className="text-gray-500 hover:text-primary transition-colors">
                {isZh ? "PDF 教程" : locale === "ko" ? "PDF 가이드" : "PDF Guides"}
              </Link>
            </div>
            <p className="text-center text-sm text-gray-400">
              &copy; {new Date().getFullYear()} Aixuno PDF. All rights reserved.
            </p>
          </div>
        </div>

        <div className="mt-6 border-t border-gray-200 pt-6">
          <ShareLinks />
        </div>
      </div>
    </footer>
  );
}

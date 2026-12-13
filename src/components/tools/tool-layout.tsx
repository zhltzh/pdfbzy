"use client";

import { ReactNode, useState } from "react";
import {
  CheckCircle,
  Clock,
  Shield,
  ChevronRight,
} from "lucide-react";
import { useLocale } from "next-intl";
import { tools, type ToolDefinition } from "@/config/tools";
import { getToolContent } from "@/config/tool-content";
import { toolText, categoryText } from "@/lib/i18n-tool";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

interface ToolLayoutProps {
  tool: ToolDefinition;
  children: ReactNode;
  faqItems?: { q: string; a: string }[];
  relatedTools?: ToolDefinition[];
}

export function ToolLayout({
  tool,
  children,
  faqItems: customFaqItems,
  relatedTools: customRelatedTools,
}: ToolLayoutProps) {
  const [showFaq, setShowFaq] = useState(false);
  const locale = useLocale();
  const isZh = locale === "zh";
  const copy = toolText(tool, locale);
  // ko：UI 文案用韩语；长文 content 目前仅有中文（与 en 行为一致，A2 批次后补全）
  const localePrefix = locale === "zh" ? "/zh" : locale === "ko" ? "/ko" : "";

  // Tool long-form content (intro/steps/faq) currently ships in Chinese only.
  // Render it only for the Chinese locale until English content lands (batch A2).
  const content = isZh ? (getToolContent(tool.slug) ?? null) : null;
  const faqItems = customFaqItems ?? content?.faq ?? [];
  const relatedTools = customRelatedTools ?? (content?.relatedTools ?? [])
    .map((slug) => tools.find((t) => t.slug === slug))
    .filter((t): t is ToolDefinition => !!t);

  const T = {
    home: locale === "zh" ? "首页" : locale === "ko" ? "홈" : "Home",
    tools: locale === "zh" ? "PDF 工具" : locale === "ko" ? "PDF 도구" : "PDF Tools",
    free: locale === "zh" ? "完全免费" : locale === "ko" ? "완전 무료" : "Free",
    local: locale === "zh" ? "本地处理，不上传服务器" : locale === "ko" ? "로컬 처리, 서버로 업로드 없음" : "Local processing, nothing uploaded",
    noSignup: locale === "zh" ? "无需注册，即刻使用" : locale === "ko" ? "가입 불필요, 바로 사용" : "No sign-up, instant use",
    about: locale === "zh" ? `关于 ${copy.name}` : locale === "ko" ? `${copy.name} 소개` : `About ${copy.name}`,
    howTo: locale === "zh" ? `如何使用${copy.name}` : locale === "ko" ? `${copy.name} 사용 방법` : `How to use ${copy.name}`,
    faq: locale === "zh" ? "常见问题" : locale === "ko" ? "자주 묻는 질문" : "FAQ",
    related: locale === "zh" ? "相关工具" : locale === "ko" ? "관련 도구" : "Related tools",
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* 面包屑导航 + JSON-LD */}
      <div className="border-b bg-white/80 backdrop-blur-sm">
        <div className="mx-auto max-w-5xl px-4 py-3 sm:px-6 lg:px-8">
          <nav className="flex items-center gap-1.5 text-sm text-gray-500">
            <Link href="/" className="hover:text-primary transition-colors">
              {T.home}
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <Link
              href="/tools"
              className="hover:text-primary transition-colors"
            >
              {T.tools}
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="text-gray-900 font-medium">{copy.name}</span>
          </nav>

          {/* 面包屑 JSON-LD */}
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "BreadcrumbList",
                itemListElement: [
                  { "@type": "ListItem", position: 1, name: T.home, item: `https://pdf.aixuno.com${localePrefix}` },
                  { "@type": "ListItem", position: 2, name: T.tools, item: `https://pdf.aixuno.com${localePrefix}/tools` },
                  { "@type": "ListItem", position: 3, name: copy.name, item: `https://pdf.aixuno.com${localePrefix}/${tool.slug}` },
                ],
              }),
            }}
          />
        </div>
      </div>

      {/* 工具标题区 */}
      <div className="border-b bg-white">
        <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4">
            <div
              className={cn(
                "flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br shadow-sm",
                tool.color
              )}
            >
              <tool.icon className="h-7 w-7 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
                {copy.name}
              </h1>
              <p className="mt-1 text-gray-500">{copy.description}</p>
            </div>
          </div>

          {/* 信任标识 */}
          <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-gray-400">
            <span className="flex items-center gap-1">
              <CheckCircle className="h-3.5 w-3.5 text-green-500" />
              {T.free}
            </span>
            <span className="flex items-center gap-1">
              <Shield className="h-3.5 w-3.5 text-green-500" />
              {T.local}
            </span>
            <span className="flex items-center gap-1">
              <Clock className="h-3.5 w-3.5 text-green-500" />
              {T.noSignup}
            </span>
            {content?.schema?.estimatedTime && (
              <span className="flex items-center gap-1">
                <Clock className="h-3.5 w-3.5 text-green-500" />
                {isZh ? `约 ${content.schema.estimatedTime}` : `~${content.schema.estimatedTime}`}
              </span>
            )}
          </div>

          {/* SoftwareApplication JSON-LD */}
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "SoftwareApplication",
<<<<<<< HEAD
                name: `Aixuno PDF ${tool.name} 在线工具`,
                url: `https://pdf.aixuno.com/${tool.slug}`,
=======
                name: locale === "zh" ? `Aixuno PDF ${copy.name} 在线工具` : `Aixuno PDF ${copy.name}`,
                url: `https://pdf.aixuno.com${localePrefix}/${tool.slug}`,
>>>>>>> 9641cb4 (feat(i18n/brand/seo): next-intl [locale] migration (en/zh/ko, in progress — CI build may not pass yet, Pages keeps serving last good build); rebrand PDFBzy→Aixuno PDF sitewide; regenerate brand og-image; IndexNow auto-ping + site-group key)
                applicationCategory: "UtilitiesApplication",
                operatingSystem: "Any",
                offers: { "@type": "Offer", price: "0", priceCurrency: isZh ? "CNY" : "USD" },
                ...(content?.schema?.estimatedTime
                  ? { featureList: `${isZh ? "处理时间约" : "Takes about"} ${content.schema.estimatedTime}` }
                  : {}),
              }),
            }}
          />
        </div>
      </div>

      {/* 主体内容 */}
      <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
        {/* 工具操作区 */}
        <div className="rounded-2xl border bg-white p-6 shadow-sm sm:p-8">
          {children}
        </div>

        {/* 工具介绍（中文长文，英文批次 A2 落地前隐藏） */}
        {content && (
          <div className="mt-10">
            <h2 className="text-xl font-bold text-gray-900">{T.about}</h2>
            <div className="mt-4 prose prose-gray max-w-none">
              <p className="text-gray-600 leading-relaxed whitespace-pre-line">
                {content.fullIntro}
              </p>
            </div>
          </div>
        )}

        {/* 使用步骤 */}
        {content && (
          <div className="mt-10">
            <h2 className="text-xl font-bold text-gray-900">{T.howTo}</h2>
            <div className="mt-6 grid gap-6 sm:grid-cols-3">
              {content.steps.map((item) => (
                <div
                  key={item.step}
                  className="relative rounded-xl border bg-white p-5 text-center"
                >
                  <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary font-bold text-lg">
                    {item.step}
                  </div>
                  <h3 className="mt-3 font-semibold text-gray-900">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm text-gray-500">{item.description}</p>
                </div>
              ))}
            </div>

            {/* HowTo JSON-LD */}
            <script
              type="application/ld+json"
              dangerouslySetInnerHTML={{
                __html: JSON.stringify({
                  "@context": "https://schema.org",
                  "@type": "HowTo",
                  name: isZh ? `如何使用 ${copy.name}` : `How to use ${copy.name}`,
                  description: copy.description,
                  inLanguage: isZh ? "zh-CN" : "en-US",
                  totalTime: content.schema?.estimatedTime,
                  step: content.steps.map((item) => ({
                    "@type": "HowToStep",
                    position: item.step,
                    name: item.title,
                    text: item.description,
                  })),
                }),
              }}
            />
          </div>
        )}

        {/* FAQ（自定义 FAQ 支持双语跟随页面；默认内容仅中文） */}
        {faqItems.length > 0 && (
          <div className="mt-10">
            <button
              onClick={() => setShowFaq(!showFaq)}
              className="flex items-center gap-2 text-xl font-bold text-gray-900"
            >
              {T.faq}
              <ChevronRight
                className={cn(
                  "h-5 w-5 transition-transform",
                  showFaq && "rotate-90"
                )}
              />
            </button>
            {showFaq && (
              <div className="mt-4 space-y-4">
                {faqItems.map((item, i) => (
                  <div
                    key={i}
                    className="rounded-xl border bg-white p-5 animate-fade-in"
                  >
                    <h3 className="font-semibold text-gray-900">{item.q}</h3>
                    <p className="mt-2 text-sm text-gray-600">{item.a}</p>
                  </div>
                ))}
              </div>
            )}

            {/* FAQ JSON-LD */}
            <script
              type="application/ld+json"
              dangerouslySetInnerHTML={{
                __html: JSON.stringify({
                  "@context": "https://schema.org",
                  "@type": "FAQPage",
                  mainEntity: faqItems.map((item) => ({
                    "@type": "Question",
                    name: item.q,
                    acceptedAnswer: {
                      "@type": "Answer",
                      text: item.a,
                    },
                  })),
                }),
              }}
            />
          </div>
        )}

        {/* 相关工具 */}
        {relatedTools.length > 0 && (
          <div className="mt-10">
            <h2 className="text-xl font-bold text-gray-900">{T.related}</h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {relatedTools.map((t) => {
                const rt = toolText(t, locale);
                return (
                  <Link
                    key={t.id}
                    href={`/${t.slug}` as never}
                    className={cn(
                      "flex items-center gap-3 rounded-xl border bg-white p-4 shadow-sm transition-all",
                      "hover:shadow-md hover:-translate-y-0.5"
                    )}
                  >
                    <div
                      className={cn(
                        "flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-br",
                        t.color
                      )}
                    >
                      <t.icon className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <p className="font-medium text-gray-900 text-sm">
                        {rt.name}
                      </p>
                      <p className="text-xs text-gray-500">{rt.description}</p>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

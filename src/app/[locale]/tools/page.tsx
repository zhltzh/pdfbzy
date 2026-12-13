import type { Metadata } from "next";
import Link from "next/link";
import { categories, availableTools, type ToolDefinition } from "@/config/tools";
import { BUILT_TOOL_SLUGS, BUILT_TOOL_COUNT } from "@/config/built-tools";
import { ArrowRight } from "lucide-react";
import { categoryText, toolText } from "@/lib/i18n-tool";

const builtTools = availableTools.filter((t) =>
  BUILT_TOOL_SLUGS.includes(t.slug as (typeof BUILT_TOOL_SLUGS)[number])
);

const COPY = {
  zh: {
    metaTitle: `所有 PDF 在线工具 - ${BUILT_TOOL_COUNT}+ 种免费 PDF 处理工具`,
    metaDesc: `Aixuno PDF 提供 ${BUILT_TOOL_COUNT}+ 种免费在线 PDF 工具，包括合并、拆分、压缩、转换、编辑、签名等功能。全部免费使用，无需注册，浏览器本地处理。`,
    h1: "所有 PDF 在线工具",
    lead: "免费在线处理 PDF 文件，全部工具无需注册、无需上传服务器，即用即走",
    badges: [`${builtTools.length}+ 种工具`, "🔒 浏览器本地处理", "🆓 完全免费", "⚡ 无需注册"],
    emptyTitle: "没有找到需要的工具？",
    emptyBody: "我们正在持续增加新工具。如果你有特定的 PDF 处理需求，欢迎向我们反馈。",
    more: "更多工具开发中...",
  },
  ko: {
    metaTitle: `모든 온라인 PDF 도구 - ${BUILT_TOOL_COUNT}가지가 넘는 무료 PDF 도구`,
    metaDesc: `Aixuno PDF는 병합, 분할, 압축, 변환, 편집, 서명 등 ${BUILT_TOOL_COUNT}가지가 넘는 무료 온라인 PDF 도구를 제공합니다. 모두 무료, 가입 불필요, 브라우저 로컬 처리.`,
    h1: "모든 온라인 PDF 도구",
    lead: "PDF 파일을 무료로 온라인에서 처리하세요. 가입도, 서버 업로드도 없이 바로 사용합니다",
    badges: [`${builtTools.length}개 이상의 도구`, "🔒 브라우저 로컬 처리", "🆓 완전 무료", "⚡ 가입 불필요"],
    emptyTitle: "찾는 도구가 없나요?",
    emptyBody: "새 도구를 계속 추가하고 있습니다. 필요한 PDF 처리 기능이 있다면 제안해 주세요.",
    more: "새 도구를 준비 중입니다...",
  },
  en: {
    metaTitle: `All Online PDF Tools - ${BUILT_TOOL_COUNT}+ Free PDF Utilities`,
    metaDesc: `Aixuno PDF offers ${BUILT_TOOL_COUNT}+ free online PDF tools: merge, split, compress, convert, edit and sign. Always free, no sign-up, processed locally in your browser.`,
    h1: "All online PDF tools",
    lead: "Work on PDF files online for free — no sign-up, nothing uploaded, instant use",
    badges: [`${builtTools.length}+ tools`, "🔒 Processed locally", "🆓 Completely free", "⚡ No sign-up"],
    emptyTitle: "Can't find the tool you need?",
    emptyBody: "New tools ship regularly. If you have a specific PDF task in mind, tell us about it.",
    more: "More tools on the way...",
  },
} as const;

type PageLocale = keyof typeof COPY;

export async function generateMetadata({
  params,
}: {
  params: { locale: string };
}): Promise<Metadata> {
  const copy = COPY[(params.locale as PageLocale) in COPY ? (params.locale as PageLocale) : "zh"];
  const canonical = `https://pdf.aixuno.com/${params.locale}/tools`;
  return {
    title: { absolute: copy.metaTitle },
    description: copy.metaDesc,
    alternates: {
      canonical,
      languages: {
        en: "https://pdf.aixuno.com/en/tools",
        "zh-CN": "https://pdf.aixuno.com/zh/tools",
        ko: "https://pdf.aixuno.com/ko/tools",
        "x-default": "https://pdf.aixuno.com/en/tools",
      },
    },
    openGraph: {
      title: copy.metaTitle,
      description: copy.metaDesc,
      url: canonical,
      images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Aixuno PDF" }],
    },
  };
}

function ToolCard({ tool, locale }: { tool: ToolDefinition; locale: string }) {
  const copy = toolText(tool, locale);
  return (
    <Link
      href={`/${tool.slug}`}
      className="group flex items-center gap-4 rounded-2xl border bg-white p-5 shadow-sm transition-all hover:shadow-lg hover:-translate-y-0.5"
    >
      <div
        className={`flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${tool.color} text-white shadow-sm`}
      >
        <tool.icon className="h-6 w-6" />
      </div>
      <div className="min-w-0 flex-1">
        <h3 className="font-semibold text-gray-900 group-hover:text-primary transition-colors">
          {copy.name}
        </h3>
        <p className="mt-0.5 text-sm text-gray-400 line-clamp-1">
          {copy.description}
        </p>
      </div>
      <ArrowRight className="h-5 w-5 flex-shrink-0 text-gray-200 group-hover:text-primary transition-all group-hover:translate-x-0.5" />
    </Link>
  );
}

export default function ToolsPage({
  params,
}: {
  params: { locale: string };
}) {
  const locale = params.locale;
  const copy = COPY[(locale as PageLocale) in COPY ? (locale as PageLocale) : "zh"];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* 头部 */}
      <div className="border-b bg-white">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl font-bold text-gray-900 sm:text-4xl">
            {copy.h1}
          </h1>
          <p className="mt-3 text-lg text-gray-500 max-w-2xl mx-auto">
            {copy.lead}
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-4 text-sm text-gray-400">
            {copy.badges.map((b, i) => (
              <span key={i} className="flex items-center gap-1">{b}</span>
            ))}
          </div>
        </div>
      </div>

      {/* 分类工具网格 */}
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        {categories.map((cat) => {
          const catTools = builtTools.filter(
            (t) => t.category === cat.id
          );
          if (catTools.length === 0) return null;
          const catCopy = categoryText(cat, locale);
          return (
            <div key={cat.id} className="mb-14 last:mb-0" id={cat.id}>
              <div className="mb-5">
                <h2 className="text-xl font-bold text-gray-900">
                  {catCopy.name}
                </h2>
                <p className="text-sm text-gray-400">{catCopy.description}</p>
              </div>
              <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
                {catTools.map((tool) => (
                  <ToolCard key={tool.id} tool={tool} locale={locale} />
                ))}
              </div>
            </div>
          );
        })}

        {/* 底部提示 */}
        <div className="mt-16 rounded-2xl bg-gradient-to-r from-blue-50 to-purple-50 border p-8 text-center">
          <h3 className="text-xl font-bold text-gray-900">{copy.emptyTitle}</h3>
          <p className="mt-2 text-gray-500">
            {copy.emptyBody}
          </p>
          <div className="mt-6 inline-flex items-center gap-2 text-sm text-primary font-medium">
            {copy.more}
          </div>
        </div>
      </div>
    </div>
  );
}

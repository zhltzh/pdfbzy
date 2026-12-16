import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight, ArrowRight, BookOpen } from "lucide-react";
import { GUIDES, guideCopy } from "@/config/guides";

type Props = { params: { locale: string } };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const isZh = params.locale === "zh";
  const url = `https://pdf.aixuno.com/${params.locale}/guides/`;
  const title = isZh ? "PDF 使用教程 - 免费在线 PDF 工具" : "PDF Guides — Free Online PDF Tools";
  const description = isZh
    ? "Aixuno PDF 出品的 PDF 使用教程：压缩到 1MB、提取页面、扫描件转文字、加水印、合并、加页码、转 JPG、删除密码，每篇都给出可直接照做的步骤和对应免费工具。"
    : "Practical PDF guides from Aixuno PDF: compress under 1MB, extract pages, OCR scanned files, add watermarks, merge, number pages, convert to JPG, remove passwords — every guide pairs steps with a free tool.";
  return {
    title: { absolute: title },
    description,
    alternates: {
      canonical: url,
      languages: {
        "zh-CN": "https://pdf.aixuno.com/zh/guides/",
        en: "https://pdf.aixuno.com/en/guides/",
        ko: "https://pdf.aixuno.com/ko/guides/",
        ja: "https://pdf.aixuno.com/ja/guides/",
        fr: "https://pdf.aixuno.com/fr/guides/",
        de: "https://pdf.aixuno.com/de/guides/",
        "x-default": "https://pdf.aixuno.com/en/guides/",
      },
    },
    openGraph: {
      title: `${title} | Aixuno PDF`,
      description,
      url,
      siteName: "Aixuno PDF",
      type: "website",
      locale:
        params.locale === "zh" ? "zh_CN" :
        params.locale === "ko" ? "ko_KR" :
        params.locale === "ja" ? "ja_JP" :
        params.locale === "fr" ? "fr_FR" :
        params.locale === "de" ? "de_DE" : "en_US",
      images: [{ url: "/og-image.png", width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | Aixuno PDF`,
      description,
      images: ["/og-image.png"],
    },
  };
}

export default function GuidesPage({ params }: Props) {
  const isZh = params.locale === "zh";
  const L = (zh: string, en: string) => (isZh ? zh : en);

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* 面包屑 */}
      <div className="border-b bg-white/80 backdrop-blur-sm">
        <div className="mx-auto max-w-5xl px-4 py-3 sm:px-6">
          <nav className="flex items-center gap-1.5 text-sm text-gray-500">
            <Link href="/" className="transition-colors hover:text-primary">
              {L("首页", "Home")}
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="font-medium text-gray-900">{L("教程", "Guides")}</span>
          </nav>
        </div>
      </div>

      {/* 头部 */}
      <div className="border-b bg-white">
        <div className="mx-auto max-w-5xl px-4 py-10 text-center sm:px-6 sm:py-12">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
            <BookOpen className="h-6 w-6" />
          </div>
          <h1 className="mt-4 text-2xl font-bold text-gray-900 sm:text-3xl">
            {L("PDF 使用教程", "PDF Guides")}
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-[15px] leading-7 text-gray-500">
            {L(
              "每个问题都给出可直接照做的步骤，并配好对应的免费在线工具。全部在浏览器本地处理，文件不上传服务器。",
              "Every guide gives steps you can follow right away, with a matching free tool. Everything runs locally in your browser — your files never touch a server."
            )}
          </p>
          <div className="mt-4 flex flex-wrap items-center justify-center gap-4 text-sm text-gray-400">
            <span>{L(`${GUIDES.length} 篇实操教程`, `${GUIDES.length} practical guides`)}</span>
            <span>{L("每篇 3–5 个常见问题", "3–5 FAQs per guide")}</span>
            <span>{L("全部免费", "All free")}</span>
          </div>
        </div>
      </div>

      {/* 教程卡片 */}
      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-12">
        <div className="grid gap-4 sm:grid-cols-2">
          {GUIDES.map((guide) => {
            const copy = guideCopy(guide, params.locale);
            return (
              <Link
                key={guide.slug}
                href={`/guides/${guide.slug}/`}
                className="group flex flex-col rounded-2xl border bg-white p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-lg"
              >
                <h2 className="text-base font-semibold leading-6 text-gray-900 transition-colors group-hover:text-primary">
                  {copy.title}
                </h2>
                <p className="mt-2 flex-1 text-sm leading-6 text-gray-500">
                  {copy.summary}
                </p>
                <div className="mt-4 flex items-center justify-between text-xs text-gray-400">
                  <span>
                    {L("对应工具：", "Tool: ")}
                    {copy.toolName}
                  </span>
                  <span className="inline-flex items-center gap-1 font-medium text-primary">
                    {L("阅读", "Read")}
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>

        {/* 底部引导 */}
        <div className="mt-12 rounded-2xl border bg-white p-6 text-center">
          <h2 className="text-lg font-bold text-gray-900">
            {L("想直接开始处理文件？", "Ready to work on your files?")}
          </h2>
          <p className="mt-2 text-sm text-gray-500">
            {L(
              "教程里提到的所有工具都是免费的，无需注册，打开即可使用。",
              "Every tool mentioned in these guides is free, needs no sign-up, and opens ready to use."
            )}
          </p>
          <Link
            href="/tools"
            className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary/90"
          >
            {L("浏览全部 PDF 工具", "Browse all PDF tools")}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}

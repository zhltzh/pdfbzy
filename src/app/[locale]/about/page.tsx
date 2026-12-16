import type { Metadata } from "next";
import Link from "next/link";
import { BUILT_TOOL_COUNT } from "@/config/built-tools";

type Props = { params: { locale: string } };

const COPY = {
  zh: {
    title: "关于我们",
    description: `Aixuno PDF 是一个免费在线 PDF 工具平台，提供合并、拆分、转换、编辑、签名等 ${BUILT_TOOL_COUNT}+ 种 PDF 处理工具。所有工具在浏览器本地运行，无需注册，保护用户隐私。`,
    h1: "关于 Aixuno PDF",
    beliefsH2: "我们的理念",
    beliefs: [
      ["完全免费", "所有工具永久免费使用，无水印、无次数限制。"],
      ["隐私优先", "所有处理在浏览器本地完成，文件绝不离开你的设备。"],
      ["无需注册", "打开网页即可使用，流程简洁高效。"],
      ["持续更新", "不断新增工具，满足用户多样化的 PDF 处理需求。"],
    ],
    techH2: "技术架构",
    tech: `Aixuno PDF 使用先进的浏览器端 PDF 引擎（pdf-lib、PDF.js、Ghostscript WASM、Tesseract OCR），在客户端本地完成全部处理逻辑，包括合并拆分、压缩、转换、加密解密、文字识别等。这意味着你的文档隐私得到最大程度保护，同时处理速度快、无需等待上传下载。`,
    contactH2: "联系我们",
    contactPre: "如有任何问题、建议或合作意向，欢迎通过",
    contactLink: "联系我们页面",
    contactPost: "与我们取得联系。",
    bodyStart: "是一个专注于 PDF 处理的在线工具平台。我们的使命是让 PDF 处理变得简单、免费、安全，让每个人都能在浏览器中轻松完成各种 PDF 操作，无需安装任何软件。",
  },
  en: {
    title: "About Us",
    description: `Aixuno PDF is a free online PDF toolkit offering ${BUILT_TOOL_COUNT}+ tools: merge, split, convert, edit and sign PDFs. Everything runs locally in your browser — no sign-up, full privacy.`,
    h1: "About Aixuno PDF",
    beliefsH2: "What we believe",
    beliefs: [
      ["Completely free", "Every tool is free forever — no watermarks, no usage caps."],
      ["Privacy first", "All processing happens locally in your browser; your files never leave your device."],
      ["No sign-up", "Open the page and start working — the flow is deliberately simple."],
      ["Always improving", "New tools ship continuously to cover more PDF workflows."],
    ],
    techH2: "How it works",
    tech: `Aixuno PDF runs on advanced in-browser PDF engines (pdf-lib, PDF.js, a WebAssembly build of Ghostscript, Tesseract OCR), executing every step client-side: merging, splitting, compressing, converting, encrypting and recognizing text. That architecture maximizes document privacy while keeping processing fast — no upload or download waits.`,
    contactH2: "Contact us",
    contactPre: "Questions, feedback or partnership ideas — reach us through the ",
    contactLink: "contact page",
    contactPost: ".",
    bodyStart: "is an online platform focused on one job: processing PDFs. Our mission is to make PDF work simple, free and safe — anyone can get every common PDF task done in a browser, with nothing to install.",
  },
} as const;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const isZh = params.locale === "zh";
  const copy = isZh ? COPY.zh : COPY.en;
  const canonical = `https://pdf.aixuno.com/${params.locale}/about/`;
  return {
    title: copy.title,
    description: copy.description,
    alternates: {
      canonical,
      languages: {
        "zh-CN": "https://pdf.aixuno.com/zh/about/",
        en: "https://pdf.aixuno.com/en/about/",
        ko: "https://pdf.aixuno.com/ko/about/",
        ja: "https://pdf.aixuno.com/ja/about/",
        fr: "https://pdf.aixuno.com/fr/about/",
        de: "https://pdf.aixuno.com/de/about/",
        "x-default": "https://pdf.aixuno.com/en/about/",
      },
    },
    openGraph: {
      title: copy.title,
      description: copy.description,
      url: canonical,
      siteName: "Aixuno PDF",
      type: "website",
      locale:
        params.locale === "zh" ? "zh_CN" :
        params.locale === "ko" ? "ko_KR" :
        params.locale === "ja" ? "ja_JP" :
        params.locale === "fr" ? "fr_FR" :
        params.locale === "de" ? "de_DE" : "en_US",
      images: [{ url: "/og-image.png", width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title: copy.title,
      description: copy.description,
      images: ["/og-image.png"],
    },
  };
}

export default function AboutPage({ params }: Props) {
  const isZh = params.locale === "zh";
  const copy = isZh ? COPY.zh : COPY.en;

  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold text-gray-900">{copy.h1}</h1>
      <div className="mt-8 space-y-6 text-gray-600 leading-relaxed">
        <p><strong>Aixuno PDF</strong> {copy.bodyStart}</p>
        <h2 className="text-xl font-semibold text-gray-900">{copy.beliefsH2}</h2>
        <ul className="list-disc pl-6 space-y-2">
          {copy.beliefs.map(([term, desc]) => (
            <li key={term}>
              <strong>{term}</strong>
              {isZh ? `：${desc}` : `: ${desc}`}
            </li>
          ))}
        </ul>
        <h2 className="text-xl font-semibold text-gray-900">{copy.techH2}</h2>
        <p>{copy.tech}</p>
        <h2 className="text-xl font-semibold text-gray-900">{copy.contactH2}</h2>
        <p>
          {copy.contactPre}{" "}
          <Link href="/contact" className="text-primary hover:underline">
            {copy.contactLink}
          </Link>{" "}
          {copy.contactPost}
        </p>
      </div>
    </div>
  );
}

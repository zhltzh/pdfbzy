import type { Metadata } from "next";
import Link from "next/link";

type Props = { params: { locale: string } };

const COPY = {
  zh: {
    title: "隐私政策",
    description:
      "Aixuno PDF 隐私政策：所有 PDF 处理均在浏览器本地完成，文件不上传服务器，关闭页面即销毁；我们不收集、存储或分享你的文档数据，无需注册即可使用全部工具。",
    updated: "更新日期：2026 年 8 月",
    sections: [
      ["1. 我们收集什么", [
        "Aixuno PDF 的核心原则是【本地处理】。我们的 PDF 工具全部在您的浏览器中运行，您的文件和文档内容【永远不会上传到我们的服务器】，因此我们不会收集您的文档数据。",
        "我们本身不设置任何数据采集功能。您在上传文件、使用工具的过程中，不涉及注册、登录、表单填写等个人信息的收集。",
      ]],
      ["2. 文件数据如何处理", [
        "您在 Aixuno PDF 上传的文件仅在你的浏览器内存中处理。关闭或刷新页面后，文件数据立即销毁，不留存、不复制、不备份。",
      ]],
      ["3. 网站日志与部署平台", [
        "本站为纯静态网站，托管平台或网络服务商可能会按其默认配置保留基础的服务器访问日志（如 IP 地址、请求时间、访问页面）以保障服务安全与稳定。我们本身不采集、不使用这些日志，也不会将其用于任何形式的文档内容分析。",
      ]],
      ["4. 第三方服务", [
        "部分工具在首次使用时需从第三方 CDN 加载识别语言包等公共资源，这些请求仅包含通用资源地址，不包含您的文件或文档内容。我们未接入任何访客统计或广告追踪服务。",
      ]],
      ["5. 政策更新", [
        "我们可能不时更新本隐私政策。重大变更会在此页面公告，请定期查看。继续使用本网站即表示您同意更新后的政策。",
      ]],
    ],
    contactHref: "/contact",
    contactLabel: "联系页面",
  },
  en: {
    title: "Privacy Policy",
    description:
      "Aixuno PDF privacy policy: every tool runs locally in your browser, files are never uploaded and vanish when you close the tab. We collect no document data — no account required.",
    updated: "Last updated: August 2026",
    sections: [
      ["1. What we collect", [
        "The core principle of Aixuno PDF is 【local processing】. All our PDF tools run inside your browser, and your files and document contents 【never reach our servers】 — so there is no document data for us to collect in the first place.",
        "We run no data-collection features of our own. Uploading files and using tools involves no registration, login or form-filling, and no personal information is gathered.",
      ]],
      ["2. How file data is handled", [
        "Files you work with are processed only in your browser's memory. Closing or refreshing the page destroys the data immediately — nothing is retained, copied or backed up.",
      ]],
      ["3. Site logs and hosting", [
        "This site is fully static. The hosting platform or network providers may keep basic server access logs (IP address, request time, pages visited) under their default policies for security and stability. We neither collect nor use those logs, and never analyze document contents with them.",
      ]],
      ["4. Third-party services", [
        "Some tools load public resources (e.g. OCR language packs) from third-party CDNs on first use. Those requests contain only generic resource URLs — never your files or document contents. We integrate no visitor analytics and no ad tracking.",
      ]],
      ["5. Policy changes", [
        "We may update this policy from time to time. Material changes will be announced on this page — please check back periodically. Continued use of the site means you accept the updated policy.",
      ]],
    ],
    contactHref: "/contact",
    contactLabel: "contact page",
  },
} as const;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const isZh = params.locale === "zh";
  const copy = isZh ? COPY.zh : COPY.en;
  const canonical = `https://pdf.aixuno.com/${params.locale}/privacy/`;
  return {
    title: copy.title,
    description: copy.description,
    alternates: {
      canonical,
      languages: {
        "zh-CN": "https://pdf.aixuno.com/zh/privacy/",
        en: "https://pdf.aixuno.com/en/privacy/",
        ko: "https://pdf.aixuno.com/ko/privacy/",
        ja: "https://pdf.aixuno.com/ja/privacy/",
        fr: "https://pdf.aixuno.com/fr/privacy/",
        de: "https://pdf.aixuno.com/de/privacy/",
        "x-default": "https://pdf.aixuno.com/en/privacy/",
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

export default function PrivacyPage({ params }: Props) {
  const isZh = params.locale === "zh";
  const copy = isZh ? COPY.zh : COPY.en;
  const strong = (text: string) =>
    text.split(/【(.+?)】/).map((part, i) =>
      i % 2 === 1 ? <strong key={i}>{part}</strong> : <span key={i}>{part}</span>
    );

  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold text-gray-900">{copy.title}</h1>
      <p className="mt-2 text-sm text-gray-500">{copy.updated}</p>
      <div className="mt-8 space-y-6 text-gray-600 leading-relaxed">
        {copy.sections.map(([h2, paras]) => (
          <section key={h2}>
            <h2 className="text-xl font-semibold text-gray-900">{h2}</h2>
            {paras.map((p, i) => (
              <p key={i} className="mt-2">{strong(p)}</p>
            ))}
          </section>
        ))}
        <section>
          <h2 className="text-xl font-semibold text-gray-900">{isZh ? "6. 联系方式" : "6. Contact"}</h2>
          <p className="mt-2">
            {isZh ? "如有隐私相关问题，请通过我们的" : "For privacy questions, reach us via our "}
            <Link href={copy.contactHref} className="text-primary hover:underline">
              {copy.contactLabel}
            </Link>
            {isZh ? "与我们沟通。" : "."}
          </p>
        </section>
      </div>
    </div>
  );
}

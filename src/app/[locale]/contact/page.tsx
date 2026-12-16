import type { Metadata } from "next";

type Props = { params: { locale: string } };

const COPY = {
  zh: {
    title: "联系我们",
    description:
      "联系 Aixuno PDF 团队：工具建议、问题反馈或合作意向均可通过邮件提交，我们通常在几天内回复，欢迎告诉我们你想新增的 PDF 功能。",
    lead: "有任何问题、功能建议或合作意向？欢迎点击下方邮件地址给我们写信。",
    emailH2: "✉️ 电子邮件",
    emailNote: "用于一般咨询与反馈",
    ideaH2: "💡 功能建议",
    ideaBody: "希望新增某个 PDF 工具？告诉我们你的需求，我们会评估并优先开发。",
    ideaBtn: "提交功能建议",
    ideaSubject: "功能建议",
    privacyH2: "隐私保障",
    privacyBody:
      "请注意：请勿在邮件中发送包含敏感信息的 PDF 文件。使用 Aixuno PDF 工具时，文件仅在你的浏览器本地处理，我们会始终保护你的隐私。",
  },
  en: {
    title: "Contact Us",
    description:
      "Reach the Aixuno PDF team: tool suggestions, bug reports or partnership ideas via email — we usually reply within a few days and love hearing which PDF feature you want next.",
    lead: "Questions, feature ideas or partnership interests? Click the email address below and write to us.",
    emailH2: "✉️ Email",
    emailNote: "For general inquiries and feedback",
    ideaH2: "💡 Feature requests",
    ideaBody: "Want a PDF tool we don't have yet? Tell us what you need — we evaluate and prioritize by demand.",
    ideaBtn: "Send a feature request",
    ideaSubject: "Feature request",
    privacyH2: "Privacy note",
    privacyBody:
      "Please do not attach PDF files containing sensitive information. When you use Aixuno PDF tools, files are processed locally in your browser only — your privacy is always respected.",
  },
} as const;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const isZh = params.locale === "zh";
  const copy = isZh ? COPY.zh : COPY.en;
  const canonical = `https://pdf.aixuno.com/${params.locale}/contact/`;
  return {
    title: copy.title,
    description: copy.description,
    alternates: {
      canonical,
      languages: {
        "zh-CN": "https://pdf.aixuno.com/zh/contact/",
        en: "https://pdf.aixuno.com/en/contact/",
        ko: "https://pdf.aixuno.com/ko/contact/",
        ja: "https://pdf.aixuno.com/ja/contact/",
        fr: "https://pdf.aixuno.com/fr/contact/",
        de: "https://pdf.aixuno.com/de/contact/",
        "x-default": "https://pdf.aixuno.com/en/contact/",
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

export default function ContactPage({ params }: Props) {
  const isZh = params.locale === "zh";
  const copy = isZh ? COPY.zh : COPY.en;
  const mailto = "mailto:hello@aixuno.com";

  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold text-gray-900">{copy.title}</h1>
      <p className="mt-4 text-gray-600 leading-relaxed">{copy.lead}</p>
      <div className="mt-10 grid gap-6 sm:grid-cols-2">
        <div className="rounded-2xl border bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-gray-900">{copy.emailH2}</h2>
          <a href={mailto} className="mt-2 inline-block text-blue-600 hover:underline">
            hello@aixuno.com
          </a>
          <p className="mt-1 text-sm text-gray-400">{copy.emailNote}</p>
        </div>
        <div className="rounded-2xl border bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-gray-900">{copy.ideaH2}</h2>
          <p className="mt-2 text-gray-600">{copy.ideaBody}</p>
          <a
            href={`${mailto}?subject=${encodeURIComponent(copy.ideaSubject)}`}
            className="mt-3 inline-flex items-center gap-1.5 rounded-lg bg-primary/10 px-4 py-2 text-sm font-medium text-primary hover:bg-primary/20 transition-colors"
          >
            {copy.ideaBtn}
          </a>
        </div>
      </div>
      <div className="mt-8 rounded-2xl border border-blue-100 bg-blue-50 p-6">
        <h2 className="text-lg font-semibold text-blue-900">{copy.privacyH2}</h2>
        <p className="mt-2 text-sm text-blue-700">{copy.privacyBody}</p>
      </div>
    </div>
  );
}

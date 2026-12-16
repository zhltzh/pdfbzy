import type { Metadata } from "next";

type Props = { params: { locale: string } };

const COPY = {
  zh: {
    title: "使用条款",
    description:
      "Aixuno PDF 使用条款：免费在线 PDF 工具服务的使用规则、知识产权归属、可接受使用范围、免责声明与用户责任说明，使用本站工具即视为已阅读并同意。",
    updated: "更新日期：2026 年 8 月",
    sections: [
      ["1. 服务说明",
        "Aixuno PDF 提供免费的在线 PDF 处理工具，所有工具在用户浏览器本地运行。我们尽力保证服务的可用性和正确性，但不保证绝对无差错。"],
      ["2. 服务免费原则",
        "Aixuno PDF 的核心工具保持永久免费。我们保留未来推出增值服务的权利，但任何付费功能都会明确标注。"],
      ["3. 用户责任",
        "用户仅可处理自己拥有合法权利的文件。用户应对使用本服务处理文件的行为及其后果负全部责任，包括确保不侵犯他人版权、隐私和其他合法权益。"],
      ["4. 免责声明",
        "由于文件处理在本地区完成，Aixuno PDF 不存储任何用户文件，也不对因文件处理结果（包括但不限于处理错误、数据损坏）产生的损失承担责任。重要文件请务必保留原件并自行验证处理结果。"],
      ["5. 知识产权",
        "本网站的设计、代码、文案等知识产权归 Aixuno PDF 所有，未经许可不得复制或用于商业用途。"],
      ["6. 条款变更",
        "我们保留修改本条款的权利。变更后的条款自发布时生效，继续使用本网站即视为接受新条款。"],
    ],
  },
  en: {
    title: "Terms of Service",
    description:
      "Aixuno PDF terms of service: rules for using the free online PDF tools, intellectual property, acceptable use, disclaimers and user responsibility. Using the tools means you have read and agreed.",
    updated: "Last updated: August 2026",
    sections: [
      ["1. The service",
        "Aixuno PDF provides free online PDF tools, all running locally in the user's browser. We work hard to keep the service available and correct, but we cannot promise it is error-free."],
      ["2. Free forever (core tools)",
        "The core tools of Aixuno PDF stay free permanently. We reserve the right to introduce paid add-ons in the future, and any paid feature will be clearly labeled as such."],
      ["3. User responsibility",
        "You may only process files you have the legal right to use. You bear full responsibility for the act and consequences of processing files with this service, including making sure you do not infringe others' copyrights, privacy or other lawful rights."],
      ["4. Disclaimer",
        "Because processing happens locally, Aixuno PDF stores no user files and accepts no liability for losses arising from processing results (including but not limited to processing errors and data corruption). Always keep originals of important files and verify the results yourself."],
      ["5. Intellectual property",
        "The design, code and copy of this website belong to Aixuno PDF. Reproduction or commercial use without permission is not allowed."],
      ["6. Changes to these terms",
        "We reserve the right to modify these terms. Changes take effect upon publication, and continued use of the site constitutes acceptance of the new terms."],
    ],
  },
} as const;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const isZh = params.locale === "zh";
  const copy = isZh ? COPY.zh : COPY.en;
  const canonical = `https://pdf.aixuno.com/${params.locale}/terms/`;
  return {
    title: copy.title,
    description: copy.description,
    alternates: {
      canonical,
      languages: {
        "zh-CN": "https://pdf.aixuno.com/zh/terms/",
        en: "https://pdf.aixuno.com/en/terms/",
        ko: "https://pdf.aixuno.com/ko/terms/",
        ja: "https://pdf.aixuno.com/ja/terms/",
        fr: "https://pdf.aixuno.com/fr/terms/",
        de: "https://pdf.aixuno.com/de/terms/",
        "x-default": "https://pdf.aixuno.com/en/terms/",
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

export default function TermsPage({ params }: Props) {
  const isZh = params.locale === "zh";
  const copy = isZh ? COPY.zh : COPY.en;

  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold text-gray-900">{copy.title}</h1>
      <p className="mt-2 text-sm text-gray-500">{copy.updated}</p>
      <div className="mt-8 space-y-6 text-gray-600 leading-relaxed">
        {copy.sections.map(([h2, p]) => (
          <section key={h2}>
            <h2 className="text-xl font-semibold text-gray-900">{h2}</h2>
            <p className="mt-2">{p}</p>
          </section>
        ))}
      </div>
    </div>
  );
}

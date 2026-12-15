import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import { NextIntlClientProvider } from "next-intl";
import { routing } from "@/i18n/routing";
import { SiteNetwork } from "@/components/site-network";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { BUILT_TOOL_COUNT } from "@/config/built-tools";

const BASE = "https://pdf.aixuno.com";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: { locale: string };
}): Promise<Metadata> {
  const { locale } = params;
  const t = await getTranslations({ locale, namespace: "Meta" });
  const ogLocale = locale === "zh" ? "zh_CN" : locale === "ko" ? "ko_KR" : "en_US";
  const url = locale === "en" ? `${BASE}/en/` : locale === "ko" ? `${BASE}/ko/` : `${BASE}/zh/`;
  return {
    metadataBase: new URL(BASE),
    title: {
      default: t("title"),
      template: `%s - Aixuno PDF`,
    },
    description: t("description"),
    alternates: {
      canonical: url,
      languages: {
        en: `${BASE}/en/`,
        "zh-CN": `${BASE}/zh/`,
        ko: `${BASE}/ko/`,
        ja: `${BASE}/ja/`,
        fr: `${BASE}/fr/`,
        de: `${BASE}/de/`,
        "x-default": `${BASE}/en/`,
      },
    },
    openGraph: {
      title: t("title"),
      description: t("description"),
      siteName: "Aixuno PDF",
      type: "website",
      locale: ogLocale,
      url,
      images: [
        {
          url: "/og-image.png",
          width: 1200,
          height: 630,
          alt: "Aixuno PDF - Free Online PDF Tools",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: t("title"),
      description: t("description"),
      images: ["/og-image.png"],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: { locale: string };
}) {
  const { locale } = params;

  if (!routing.locales.includes(locale as (typeof routing.locales)[number])) {
    notFound();
  }

  setRequestLocale(locale);

  // Pass messages explicitly so client components work under static export.
  const messages = await getMessages();

  const isZh = locale === "zh";
  const isKo = locale === "ko";

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Aixuno PDF",
    url: BASE,
    description: isZh ? "免费在线 PDF 工具平台" : isKo ? "무료 온라인 PDF 도구 플랫폼" : "Free online PDF tools",
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${BASE}/search?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };

  const orgSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": "https://md.aixuno.com/#organization",
    name: "Aixuno",
    url: "https://md.aixuno.com/",
    logo: {
      "@type": "ImageObject",
      url: "https://md.aixuno.com/apple-touch-icon.png",
      width: 180,
      height: 180,
    },
    sameAs: ["https://github.com/zhltzh/pdfbzy"],
    subOrganization: {
      "@type": "Organization",
      name: "Aixuno PDF",
      url: `${BASE}/`,
    },
  };

  const appSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Aixuno PDF",
    operatingSystem: "All",
    applicationCategory: "UtilitiesApplication",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    description: isZh
      ? `免费在线 PDF 工具平台，提供合并、拆分、转换、编辑、签名等 ${BUILT_TOOL_COUNT}+ 种 PDF 处理工具。`
      : isKo
        ? `무료 온라인 PDF 도구 플랫폼. 병합, 분할, 변환, 편집, 서명 등 ${BUILT_TOOL_COUNT}가지가 넘는 PDF 처리 도구를 제공합니다.`
        : `Free online PDF tools: merge, split, convert, edit and sign PDFs with ${BUILT_TOOL_COUNT}+ browser-based utilities. Nothing is uploaded.`,
    featureList: isZh
      ? ["合并 PDF", "拆分 PDF", "压缩 PDF", "PDF 转图片", "图片转 PDF", "旋转与重排页面", "加密与解密", "添加水印与页码", "OCR 文字识别", "电子签名"]
      : isKo
        ? ["PDF 병합", "PDF 분할", "PDF 압축", "PDF → 이미지", "이미지 → PDF", "페이지 회전·재정렬", "암호 설정·해제", "워터마크·쪽수 추가", "OCR 텍스트 인식", "전자 서명"]
        : ["Merge PDF", "Split PDF", "Compress PDF", "PDF to image", "Image to PDF", "Rotate & reorder pages", "Protect & unlock", "Watermarks & page numbers", "OCR text recognition", "E-sign PDF"],
    isAccessibleForFree: true,
    screenshot: {
      "@type": "ImageObject",
      url: `${BASE}/screenshot.png`,
      width: 1280,
      height: 800,
    },
  };

  return (
    <NextIntlClientProvider messages={messages}>
      {/* html/body are owned by the root layout (app/layout.tsx). The lang
          attribute for the zh subtree is corrected post-build by
          scripts/fix-lang.cjs — SSG cannot pass locale params upward. */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }}
      />
      <div className="flex min-h-screen flex-col">
        <SiteNetwork />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </div>
      {isZh && (
        <script
          dangerouslySetInnerHTML={{
            __html: `var _hmt=_hmt||[];(function(){var hm=document.createElement("script");hm.src="https://hm.baidu.com/hm.js?ef887868142b18a0c32bd9e20da7d91f";var s=document.getElementsByTagName("script")[0];s.parentNode.insertBefore(hm,s);})();`,
          }}
        />
      )}
    </NextIntlClientProvider>
  );
}

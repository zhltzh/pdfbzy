import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { SiteNetwork } from "@/components/site-network";
import { BUILT_TOOL_COUNT } from "@/config/built-tools";

export const metadata: Metadata = {
  icons: {
    icon: "/favicon.png",
    shortcut: "/favicon.png",
    apple: "/favicon.png",
  },
  title: {
    default: `Aixuno PDF - 免费在线 PDF 工具 | ${BUILT_TOOL_COUNT}+ 种合并、拆分、转换、编辑 PDF 工具`,
    template: "%s - 免费在线 PDF 工具 | Aixuno PDF",
  },
  description:
    `Aixuno PDF 提供 ${BUILT_TOOL_COUNT}+ 种免费在线 PDF 工具，包括合并、拆分、压缩、转换、编辑、签名等功能。无需注册、无需上传服务器、浏览器本地处理，保护你的文档隐私。`,
  keywords: [
    "PDF工具", "在线PDF", "免费PDF", "PDF编辑", "PDF转换",
    "合并PDF", "拆分PDF", "压缩PDF", "PDF转Word", "图片转PDF",
    "PDF签名", "PDF解密", "PDF合并", "PDF拆分",
  ],
  authors: [{ name: "Aixuno PDF" }],
  creator: "Aixuno PDF",
  publisher: "Aixuno PDF",
  metadataBase: new URL("https://pdf.aixuno.com"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Aixuno PDF - 免费在线 PDF 工具",
    description:
      `${BUILT_TOOL_COUNT}+ 种免费在线 PDF 工具，合并、拆分、转换、编辑、签名，无需注册，浏览器本地处理，保护隐私。`,
    url: "https://pdf.aixuno.com",
    siteName: "Aixuno PDF",
    type: "website",
    locale: "zh_CN",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Aixuno PDF - 免费在线 PDF 工具",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Aixuno PDF - 免费在线 PDF 工具",
    description:
      `${BUILT_TOOL_COUNT}+ 种免费在线 PDF 工具，合并、拆分、转换、编辑、签名，无需注册。`,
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

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-CN">
      <head>
        {/* 性能：提前建立百度统计与 OCR 语言包 CDN 连接，缩短首屏第三方请求延迟 */}
        <link rel="preconnect" href="https://hm.baidu.com" />
        <link rel="dns-prefetch" href="https://hm.baidu.com" />
        <link rel="dns-prefetch" href="https://tessdata.projectnaptha.com" />
        {/* 网站标识 JSON-LD */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: "Aixuno PDF",
              url: "https://pdf.aixuno.com",
              description: "免费在线 PDF 工具平台",
              potentialAction: {
                "@type": "SearchAction",
                target: {
                  "@type": "EntryPoint",
                  urlTemplate: "https://pdf.aixuno.com/search?q={search_term_string}",
                },
                "query-input": "required name=search_term_string",
              },
            }),
          }}
        />
        {/* 组织标识 JSON-LD：与主站共享同一实体 */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              "@id": "https://aixuno.com/#organization",
              name: "Aixuno",
              url: "https://aixuno.com/",
              logo: {
                "@type": "ImageObject",
                url: "https://aixuno.com/apple-touch-icon.png",
                width: 180,
                height: 180,
              },
              sameAs: ["https://github.com/zhltzh/pdfbzy"],
              subOrganization: {
                "@type": "Organization",
                name: "Aixuno PDF",
                url: "https://pdf.aixuno.com/",
              },
            }),
          }}
        />
        {/* 软件应用 JSON-LD */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "SoftwareApplication",
              name: "Aixuno PDF",
              operatingSystem: "All",
              applicationCategory: "UtilitiesApplication",
              offers: {
                "@type": "Offer",
                price: "0",
                priceCurrency: "CNY",
              },
              description: `免费在线 PDF 工具平台，提供合并、拆分、转换、编辑、签名等 ${BUILT_TOOL_COUNT}+ 种 PDF 处理工具。`,
              featureList: [
                "合并 PDF",
                "拆分 PDF",
                "压缩 PDF",
                "PDF 转图片",
                "图片转 PDF",
                "旋转与重排页面",
                "加密与解密",
                "添加水印与页码",
                "OCR 文字识别",
                "电子签名",
              ],
              isAccessibleForFree: true,
              screenshot: {
                "@type": "ImageObject",
                url: "https://pdf.aixuno.com/screenshot.png",
                width: 1280,
                height: 800,
              },
            }),
          }}
        />
      </head>
      <body className="font-sans antialiased">
        <div className="flex min-h-screen flex-col">
          <SiteNetwork />
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </div>
        {/* 百度统计 */}
        <script
          dangerouslySetInnerHTML={{
            __html: `var _hmt=_hmt||[];(function(){var hm=document.createElement("script");hm.src="https://hm.baidu.com/hm.js?ef887868142b18a0c32bd9e20da7d91f";var s=document.getElementsByTagName("script")[0];s.parentNode.insertBefore(hm,s);})();`,
          }}
        />
      </body>
    </html>
  );
}

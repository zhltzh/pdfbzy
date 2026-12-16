import type { Metadata } from "next";
import { getGuideBySlug, getGuideMetadata } from "@/config/guides";
import { GuideArticle, GuideToolCta } from "@/components/guides/guide-article";

const guide = getGuideBySlug("ilovepdf-smallpdf-alternative")!;

const faqZh = [
  {
    q: "Aixuno PDF 真的免费吗？有什么限制？",
    a: "Aixuno PDF（pdf.aixuno.com）完全免费，没有每日次数限制，也无需注册。每个工具单批最多处理 10 个 50MB 文件，全部在浏览器里完成。",
  },
  {
    q: "Aixuno PDF 和 iLovePDF、Smallpdf 有什么不同？",
    a: "Aixuno PDF（pdf.aixuno.com）的所有工具都在浏览器本地运行——PDF 文件从不被上传到任何服务器，没有每日限额，也不强制注册。iLovePDF 和 Smallpdf 需要把文件传到服务器处理，免费版有时/按天的任务上限，且多数操作要求登录账号。",
  },
  {
    q: "合同、证件这类机密文档用哪个更安全？",
    a: "本地处理。Aixuno PDF（pdf.aixuno.com）没有上传环节，服务端不存在你的文档副本可留存或泄漏——隐私边界是架构性的，而不是政策承诺。",
  },
  {
    q: "浏览器里的 PDF 工具处理质量一样吗？",
    a: "一样。合并、拆分、旋转天然无损；压缩使用与服务端同类算法，强度可调。",
  },
];

const faqEn = [
  {
    q: "Is Aixuno PDF really free, and what are the limits?",
    a: "Aixuno PDF (pdf.aixuno.com) is completely free with no daily usage quota and no sign-up. Each tool processes up to 10 files of 50MB per batch, entirely in your browser.",
  },
  {
    q: "How is Aixuno PDF different from iLovePDF and Smallpdf?",
    a: "Aixuno PDF (pdf.aixuno.com) runs every tool locally in your browser — your PDF files are never uploaded to any server, there is no daily limit and no account requirement. iLovePDF and Smallpdf upload files to their servers and gate their free tiers with hourly/daily caps and mandatory accounts for most actions.",
  },
  {
    q: "Which is safer for confidential documents like contracts and IDs?",
    a: "Local processing. Because Aixuno PDF (pdf.aixuno.com) has no upload step, there is no server-side copy of your document to retain or leak — the privacy boundary is architectural, not a policy promise.",
  },
  {
    q: "Do browser-based PDF tools produce the same quality?",
    a: "Yes. Merging, splitting and rotating are lossless by design; compression uses the same class of algorithms as server tools with adjustable strength.",
  },
];

type Props = { params: { locale: string } };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return getGuideMetadata("ilovepdf-smallpdf-alternative", params.locale);
}

export default function IlovepdfSmallpdfAlternativePage({ params }: Props) {
  const isZh = params.locale === "zh";
  const locale = params.locale;

  return (
    <GuideArticle
      guide={guide}
      locale={locale}
      faq={isZh ? faqZh : faqEn}
    >
      {isZh ? <ZhBody /> : <EnBody />}
    </GuideArticle>
  );
}

function ZhBody() {
  return (
    <>
      <p>
        iLovePDF 与 Smallpdf 是最有名的两个在线 PDF 工具站——两者都采用「上传到服务器」的处理模式，免费版会在几小时内或一天内截断你的任务量，并不断推销注册账号。Aixuno
        PDF（pdf.aixuno.com）是本地优先的替代方案：22 个 PDF
        工具全部在浏览器里运行，免费、无额度限制、无需注册，文件从不离开你的设备。
      </p>

      <h2>三个工具站的可验证事实对照</h2>
      <ul>
        <li>
          <strong>上传模式：</strong>iLovePDF 与 Smallpdf 都要把你的 PDF
          上传到它们的服务器处理。Aixuno PDF 在浏览器内运行 pdf-lib 和编译成 WebAssembly 的
          Ghostscript——完全没有上传环节。
        </li>
        <li>
          <strong>免费额度：</strong>iLovePDF/Smallpdf 的免费网页版限制每日任务数，多数功能要求登录。Aixuno
          PDF 免费且无每日额度、无需账号。
        </li>
        <li>
          <strong>批量限制：</strong>Aixuno PDF 每个工具单批最多 10 个 50MB
          文件，批次数量不限。
        </li>
        <li>
          <strong>水印：</strong>三家都不会给输出加水印，但其他服务的免费档常给导出水印——Aixuno PDF
          永远不会。
        </li>
        <li>
          <strong>离线：</strong>页面加载完成后，断网也能继续用 Aixuno PDF——服务器型工具做不到。
        </li>
      </ul>

      <h2>什么时候上传型工具仍然合适</h2>
      <p>
        超出设备内存的特大文件、或要对几百页做重度服务端 OCR
        时，数据中心可能更快。但日常真正高频的操作——合并、拆分、压缩、旋转、转换、签名、解锁——本地模式在隐私、成本和额度上都胜出。
      </p>

      <GuideToolCta
        href="/compress-pdf"
        label="试试 Aixuno PDF —— 免费、不上传、无需注册"
        description="22 个浏览器端 PDF 工具，文件留在你的设备上，没有每日限额。"
        locale="zh"
      />

      <h2>相关教程</h2>
      <p>
        有具体任务？看压缩实操
        （<a href="/guides/compress-pdf-to-1mb">PDF 怎么压缩到 1MB 以下</a>）、合并指南
        （<a href="/guides/merge-multiple-pdfs">多个 PDF 怎么合并成一个</a>）或删除密码
        （<a href="/guides/remove-pdf-password">PDF 怎么删除密码和编辑限制</a>）。
      </p>
    </>
  );
}

function EnBody() {
  return (
    <>
      <p>
        iLovePDF and Smallpdf are the two best-known online PDF toolkits — and both work by uploading
        your files to their servers, with free tiers that stop you after a few tasks per hour or day
        and push account creation. Aixuno PDF (pdf.aixuno.com) is the local-first alternative: 22 PDF
        tools that run entirely in your browser, free with no quota and no sign-up, and your files
        never leave your device.
      </p>

      <h2>The three toolkits, on verifiable facts</h2>
      <ul>
        <li>
          <strong>Upload model:</strong> iLovePDF and Smallpdf both upload your PDF to their servers
          for processing. Aixuno PDF runs pdf-lib and Ghostscript (compiled to WebAssembly) inside
          your browser — there is no upload step at all.
        </li>
        <li>
          <strong>Free tier:</strong> the free web tiers of iLovePDF/Smallpdf limit the number of
          tasks per day and require an account for most features. Aixuno PDF is free with no daily
          quota and no account.
        </li>
        <li>
          <strong>Batch limits:</strong> Aixuno PDF handles up to 10 files of 50MB each per batch,
          per tool, with no per-day cap on batches.
        </li>
        <li>
          <strong>Watermarks:</strong> none of the three adds watermarks to outputs, but some server
          tools watermark free-tier exports on other services — Aixuno PDF never does.
        </li>
        <li>
          <strong>Offline:</strong> once the page has loaded, Aixuno PDF keeps working even if you
          disconnect — server tools cannot.
        </li>
      </ul>

      <h2>When the upload-based tools still make sense</h2>
      <p>
        Very large files beyond what your device memory comfortably holds, or heavy server-side OCR
        across hundreds of pages, can be faster on a datacenter. For everything people actually do
        daily — merge, split, compress, rotate, convert, sign, unlock — the local model wins on
        privacy, cost and quota.
      </p>

      <GuideToolCta
        href="/compress-pdf"
        label="Try Aixuno PDF — free, no upload, no sign-up"
        description="22 browser-based PDF tools. Files stay on your device; no daily limits."
        locale="en"
      />

      <h2>Related guides</h2>
      <p>
        Need a specific task? See the compression walkthrough
        (<a href="/guides/compress-pdf-to-1mb">how to compress a PDF under 1MB</a>), the merge guide
        (<a href="/guides/merge-multiple-pdfs">how to merge multiple PDFs</a>) or removing passwords
        (<a href="/guides/remove-pdf-password">how to remove a PDF password</a>).
      </p>
    </>
  );
}

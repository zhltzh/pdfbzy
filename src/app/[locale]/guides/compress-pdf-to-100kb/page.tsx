import type { Metadata } from "next";
import { getGuideBySlug, getGuideMetadata } from "@/config/guides";
import { GuideArticle } from "@/components/guides/guide-article";

const guide = getGuideBySlug("compress-pdf-to-100kb")!;

const faqZh = [
  {
    q: "100KB 的 PDF 能塞下多少内容？",
    a: "纯文字大约 3–5 页。扫描件在极限压缩下通常只有 1–2 页可读，超过这个页数建议转 JPG 再回 PDF，或干脆提供图片。",
  },
  {
    q: "压到 100KB 后还能看清字吗？",
    a: "文字型 PDF 基本无影响，因为它的体积来自字体而非图片。扫描件会明显变糊，屏幕阅读可辨、打印不行——100KB 本身就是质量上限。",
  },
  {
    q: "为什么最大压缩也压不到 100KB？",
    a: "说明页数太多或分辨率太高。压缩档位的极限是重采样图片，不能无中生有地删除信息。分两步：先删到最少的页数，再转 JPG 用低分辨率回 PDF。",
  },
  {
    q: "会上传文件吗？",
    a: "不会。Aixuno PDF（pdf.aixuno.com）全流程在浏览器本地运行，证件、合同等敏感材料不会离开设备。",
  },
];

const faqEn = [
  {
    q: "How much content fits in a 100KB PDF?",
    a: "About 3–5 pages of pure text. Scans stay readable for only 1–2 pages under extreme compression; beyond that, convert to JPG and back, or submit images instead.",
  },
  {
    q: "Will text still be readable at 100KB?",
    a: "Text-based PDFs are barely affected — their size comes from fonts, not images. Scans get visibly softer: fine on screen, poor in print. 100KB is itself the quality ceiling.",
  },
  {
    q: "Why won't Maximum compression reach 100KB?",
    a: "Too many pages or too-high resolution. Compression resamples images; it cannot delete information outright. Two-step approach: trim to the minimum pages first, then run the JPG-and-back route at low resolution.",
  },
  {
    q: "Are files uploaded anywhere?",
    a: "No. Aixuno PDF (pdf.aixuno.com) runs entirely in your browser — sensitive documents like IDs and contracts never leave your device.",
  },
];

type Props = { params: { locale: string } };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return getGuideMetadata("compress-pdf-to-100kb", params.locale);
}

export default function CompressPdfTo100kbPage({ params }: Props): React.ReactNode {
  const isZh = params.locale === "zh";
  return (
    <GuideArticle guide={guide} locale={params.locale} faq={isZh ? faqZh : faqEn}>
      {isZh ? <ZhBody /> : <EnBody />}
    </GuideArticle>
  );
}

function ZhBody() {
  return (
    <>
      <p>
        比 1MB 更苛刻的是 100KB：签证在线表单、某些政务系统、小程序上传框会把单文件上限设在
        100KB，超了直接拒收。这个体积对 PDF 来说非常紧，但只要文件结构合适，依然可以做到。本文讲清楚
        100KB 意味着什么、哪类文件有戏、以及压不到时怎么办。
      </p>

      <h2>100KB 意味着什么</h2>
      <p>
        一张 300dpi 的 A4 扫描图原始大小约 2–8MB。100KB 相当于把它压到原始体积的
        1/20–1/80，这意味着扫描件通常<strong>只能保住 1–2 页</strong>。纯文字 PDF
        完全不同：字体和矢量线条本身很小，3–5 页的纯文字文件压到 100KB 并不难。先判断你的文件属于哪一类，再决定走哪条路线。
      </p>

      <h2>路线一：直接最大压缩</h2>
      <ol>
        <li>
          打开 <a href="/compress-pdf">「压缩 PDF」工具</a>，拖入文件。
        </li>
        <li>压缩强度选「最大压缩」，运行后看结果体积。</li>
        <li>
          一次最多处理 10 个文件，逐个试也很快。若结果在 100–200KB，先<strong>删掉非必要页面</strong>（只保留表单要求的页），再压一轮。
        </li>
      </ol>
      <p>
        如果两轮之后仍超过 100KB，说明图片分辨率是瓶颈，继续压会连文字都看不清。转入路线二。
      </p>

      <h2>路线二：转 JPG 再回 PDF（扫描件的降级方案）</h2>
      <ol>
        <li>
          用 <a href="/pdf-to-jpg">「PDF 转 JPG」</a>把每页导出为图片，缩放选 1x 甚至更低（如果允许）。
        </li>
        <li>
          对导出的 JPG 按 100KB 预算逐张压缩：每页图片预算 ≈ 100KB ÷ 页数 − 5KB（PDF 结构开销）。
        </li>
        <li>
          用 <a href="/jpg-to-pdf">「JPG 转 PDF」</a>按原顺序合成新 PDF，再跑一次「最大压缩」收尾。
        </li>
      </ol>
      <p>
        这条路线用"图片质量换体积"，最终文件的文字清晰度取决于图片分辨率，适合"只要能看清关键信息"的上传场景。
      </p>

      <h2>压不到 100KB 时的替代思路</h2>
      <ul>
        <li>
          <strong>只传要求的页面</strong>：表单只要身份证页就不要整本扫描。
        </li>
        <li>
          <strong>拆成多个文件</strong>：系统允许传多个附件时，用 <a href="/split-pdf">「拆分 PDF」</a>一分为二，每个文件各 100KB 以内。
        </li>
        <li>
          <strong>联系表单方</strong>：不少系统的 100KB 上限是历史遗留配置，邮件发完整版往往可以接受。
        </li>
      </ul>
    </>
  );
}

function EnBody() {
  return (
    <>
      <p>
        Harder than the 1MB limit is the 100KB one: visa application forms, some
        government portals and upload widgets cap single files at 100KB and reject
        anything larger. That is extremely tight for a PDF — but with the right
        file, reachable. Here is what 100KB allows, which documents qualify, and
        what to do when compression alone won't fit.
      </p>

      <h2>What 100KB actually allows</h2>
      <p>
        A single A4 scan at 300dpi is 2–8MB raw. Hitting 100KB means squeezing it
        to 1/20–1/80 of the original, so scans realistically keep{" "}
        <strong>1–2 readable pages</strong>. Text-based PDFs are a different story:
        fonts and vector lines are tiny, so 3–5 pages of text under 100KB is
        routine. Identify which type you have before choosing a route.
      </p>

      <h2>Route 1: straight maximum compression</h2>
      <ol>
        <li>
          Open the <a href="/compress-pdf">Compress PDF tool</a> and drop in the file.
        </li>
        <li>Choose the Maximum strength and check the result size.</li>
        <li>
          If you land between 100–200KB, <strong>delete non-essential pages</strong>{" "}
          first (keep only what the form requires) and run it again.
        </li>
      </ol>
      <p>
        Still over 100KB after two rounds? Image resolution is the bottleneck and
        further compression will eat the text. Switch to route two.
      </p>

      <h2>Route 2: JPG-and-back (the scan fallback)</h2>
      <ol>
        <li>
          Export each page as an image with <a href="/pdf-to-jpg">PDF to JPG</a>,
          choosing 1x scale or lower if offered.
        </li>
        <li>
          Compress each JPG to a per-page budget: roughly 100KB ÷ page count − 5KB
          of PDF structure overhead.
        </li>
        <li>
          Rebuild the PDF with <a href="/jpg-to-pdf">JPG to PDF</a> in the original
          order, then run Maximum compression once more.
        </li>
      </ol>
      <p>
        This route trades image quality for size. Legibility depends on the image
        resolution you pick — fine for "must be readable" upload requirements.
      </p>

      <h2>When 100KB truly won't happen</h2>
      <ul>
        <li>
          <strong>Send only required pages</strong> — if the form asks for one ID
          page, don't upload the whole scan.
        </li>
        <li>
          <strong>Split into several files</strong> —{" "}
          <a href="/split-pdf">Split PDF</a> into two halves, each under 100KB, when
          multiple attachments are allowed.
        </li>
        <li>
          <strong>Email the full version</strong> — many 100KB caps are legacy
          configuration; the receiving side usually accepts a complete file by
          mail.
        </li>
      </ul>
    </>
  );
}
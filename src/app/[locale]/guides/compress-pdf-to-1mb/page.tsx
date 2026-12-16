import type { Metadata } from "next";
import { getGuideBySlug, getGuideMetadata } from "@/config/guides";
import { GuideArticle, GuideToolCta } from "@/components/guides/guide-article";

const guide = getGuideBySlug("compress-pdf-to-1mb")!;

const faqZh = [
  {
    q: "压缩后的 PDF 会变模糊吗？",
    a: "最大压缩档会降低内嵌图片分辨率，屏幕阅读基本无感，放大看细节会变软。需要打印或核验原件时，选「打印质量」或「印刷品质」。",
  },
  {
    q: "文件会上传到服务器吗？隐私安全吗？",
    a: "不会。Aixuno PDF（pdf.aixuno.com）的压缩引擎在浏览器里运行，文件不离开你的设备，关掉页面即结束，适合合同、证件等敏感材料。",
  },
  {
    q: "为什么我的文字型 PDF 压不小？",
    a: "文字型 PDF 的体积主要来自字体和矢量内容，本身已经很紧凑。压缩算法主要针对图片，对这类文件提升有限，减少页数才是有效办法。",
  },
  {
    q: "能压到指定大小吗，比如刚好 1MB？",
    a: "工具按档位压缩，不按目标体积自动迭代。做法是先用最大压缩看结果，再通过删页、拆分微调，通常两三轮就能落到 1MB 以内。",
  },
  {
    q: "压缩需要注册或付费吗？",
    a: "不需要。无需注册、没有水印、没有次数限制，手机浏览器同样可用。",
  },
];

const faqEn = [
  {
    q: "Will compression make my PDF blurry?",
    a: "The Maximum level downscales embedded images. On-screen reading is mostly unaffected; fine details soften when you zoom in. For printing or verifying originals, choose “Print quality” or higher.",
  },
  {
    q: "Are files uploaded to a server? Is it private?",
    a: "No. Aixuno PDF (pdf.aixuno.com) runs its compression engine inside your browser — files never leave your device, and closing the tab ends everything. Safe for contracts and ID documents.",
  },
  {
    q: "Why won't my text-based PDF shrink?",
    a: "Text-based PDFs get their size from fonts and vector content, which are already compact. Compression targets images, so gains are limited — cutting pages is the effective lever there.",
  },
  {
    q: "Can I hit an exact target size, like exactly 1MB?",
    a: "The tool compresses by strength level, not by iterating to a target. Use Maximum first, then fine-tune by deleting pages or splitting — usually two or three rounds get you under 1MB.",
  },
  {
    q: "Does compression require sign-up or payment?",
    a: "No. No registration, no watermarks, no usage caps — and it works in mobile browsers too.",
  },
];

type Props = { params: { locale: string } };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return getGuideMetadata("compress-pdf-to-1mb", params.locale);
}

export default function CompressPdfTo1mbPage({ params }: Props) {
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
        把 PDF 压缩到 1MB 以下，是网申、政务系统上传附件、邮件发送简历时最常遇到的硬性要求。很多人第一反应是截图再拼回
        PDF，结果文字变糊、体积反而更大。其实只要选对压缩档位，大多数 PDF 都能在几分钟内降到 1MB
        以内，而且文字依然清晰。下面先讲清楚 PDF 为什么大，再给出可以直接照做的压缩步骤。
      </p>

      <h2>先搞清楚：PDF 的体积主要花在哪</h2>
      <p>
        PDF 大致分两类。一类是文字型 PDF（Word、WPS、LaTeX
        导出），正文是文字和矢量线条，通常只有几百 KB 到两三 MB。另一类是图片型 PDF（扫描件、手机拍照转
        PDF、PPT 导出、设计稿），每一页其实是一张或几张位图，体积轻松到几十 MB。
      </p>
      <p>
        压缩工具能做的，主要是降低内嵌图片的分辨率并重新编码。所以结论很明确：<strong>图片型 PDF 压缩效果明显，文字型 PDF 提升有限</strong>。如果一份
        10 页扫描件有 20MB，压到 1MB 完全可能；如果一份纯文字合同本身只有 900KB，就别指望再降一半——那不是算法不行，而是它已经接近下限。
      </p>

      <h2>4 档压缩强度，分别适合什么场景</h2>
      <p>
        站内「压缩 PDF」提供四档压缩强度，每一档对图片的重采样力度不同。下面是实测经验值，具体比例与原始图片密度有关，仅供估算：
      </p>
      <ul>
        <li>
          <strong>最大压缩（约减少 70%–85%）</strong>：网申、邮件附件、只需在屏幕上读清文字。文字边缘会略软，但不影响辨认。
        </li>
        <li>
          <strong>推荐压缩（约减少 45%–55%）</strong>：日常分享、微信发送、内部传阅，清晰度和体积比较均衡。
        </li>
        <li>
          <strong>打印质量（约减少 25%–35%）</strong>：需要打印出来看，图片细节保留得更多。
        </li>
        <li>
          <strong>印刷品质（约减少 10%–20%）</strong>：交给印刷厂或需要放大查看细节，体积仍然偏大。
        </li>
      </ul>
      <p>
        目标是 1MB 以下时，先试「最大压缩」。如果压完还有 1.5MB
        左右，说明原文件里的图片分辨率很高，换档位帮助不大，要往下看减页的思路。
      </p>

      <h2>具体操作步骤</h2>
      <ol>
        <li>
          打开
          <a href="/compress-pdf">「压缩 PDF」工具</a>
          。整个处理在浏览器本地完成，文件不会上传到服务器。
        </li>
        <li>把 PDF 拖进上传区，或点击选择文件。一次最多 10 个，单个文件上限 200MB。</li>
        <li>在「压缩强度」里选择档位，建议先选「最大压缩」看效果。</li>
        <li>
          点击「压缩 PDF」。首次使用需要加载约 15MB
          的压缩引擎，之后浏览器会缓存，第二次起几乎秒开。
        </li>
        <li>处理完成后下载结果，文件名保持原名，方便对照。</li>
      </ol>

      <GuideToolCta
        href="/compress-pdf"
        label="压缩 PDF（浏览器本地处理，免费无水印）"
        description="支持一次 10 个文件、单个 200MB，四档压缩强度可选，文件不上传服务器。"
        locale="zh"
      />

      <p>
        如果系统要求「不超过
        1MB」且上传后能预览，先压一版看体积；不达标再回来换档位或减少页数，比一开始就纠结参数快得多。
      </p>

      <h2>压完还是超过 1MB，按这个顺序处理</h2>
      <h3>1. 删掉不需要的页面</h3>
      <p>
        附件、空白页、重复的证明材料往往是体积大头。用
        <a href="/delete-pages">删除 PDF 页面</a>
        把无关页去掉，再压缩一次，通常能立竿见影。少一页扫描图，可能就少几百 KB。
      </p>
      <h3>2. 只保留需要的几页</h3>
      <p>
        如果只需要合同签字页或成绩单的某一页，直接
        <a href="/extract-pages">提取 PDF 页面</a>
        生成新文件，比整份压缩更彻底。提取是无损操作，画质不变，体积却只按保留的页数计算。
      </p>
      <h3>3. 拆成两个文件分别上传</h3>
      <p>
        有些系统允许上传多个附件。把一份 30 页的材料拆成「正文」和「附件」两个文件，各自压到 1MB
        以下，比硬压一份 30 页文档更现实。
      </p>
      <h3>4. 回到源头重新导出</h3>
      <p>
        如果是自己用 Word 或 WPS 导出的 PDF，可以在导出时选择「最小文件大小」，或先把文档里的高清图片压到
        150dpi 再导出。从源头控制，比事后压缩少一次画质损失。
      </p>
      <p>
        不建议把 PDF 转成 JPG 再拼回 PDF 来「减体积」。这样既会丢文字层，又常常因为图片重新编码而变得更大，还无法搜索和复制。
      </p>

      <h2>压缩会影响正常使用吗</h2>
      <p>
        最大压缩档下，正文小字可能出现轻微发虚，但正常阅读、打印 A4 都够用；扫描件里的印章、手写签名会损失一些细节。如果文件要用于提交原件核验、司法举证或印刷，请选「打印质量」以上，并接受体积偏大。压缩不会改变页数、页面尺寸和文字内容，也不会多出水印。
      </p>
    </>
  );
}

function EnBody() {
  return (
    <>
      <p>
        Getting a PDF under 1MB is a hard requirement you meet everywhere: application portals,
        government upload systems, emailing a résumé. Many people's first instinct is to screenshot
        the pages and stitch them back into a PDF — which blurs the text and often makes the file
        bigger. Pick the right compression level, though, and most PDFs drop below 1MB in minutes
        while the text stays sharp. First, why PDFs are big; then the exact steps to follow.
      </p>

      <h2>First, understand where the bytes go</h2>
      <p>
        PDFs fall into two camps. Text-based PDFs (exported from Word, WPS, LaTeX) contain text and
        vector lines — usually a few hundred KB to a couple of MB. Image-based PDFs (scans, phone
        photos converted to PDF, PowerPoint exports, design drafts) are bitmaps page by page, and
        easily reach tens of MB.
      </p>
      <p>
        What a compression tool can do is downscale the embedded images and re-encode them. So the
        conclusion is clear: <strong>image-based PDFs shrink dramatically; text-based PDFs barely
        move</strong>. A 20MB 10-page scan can genuinely reach 1MB; a 900KB plain-text contract
        won't halve — that's not the algorithm failing, it's already near its floor.
      </p>

      <h2>The four strength levels and when to use each</h2>
      <p>
        The “Compress PDF” tool offers four strength levels, each resampling images differently.
        These are observed ranges — exact ratios depend on how dense the original images are:
      </p>
      <ul>
        <li>
          <strong>Maximum (roughly 70%–85% smaller)</strong> — portal uploads, email attachments,
          on-screen reading. Text edges soften slightly but stay readable.
        </li>
        <li>
          <strong>Recommended (roughly 45%–55% smaller)</strong> — everyday sharing and internal
          circulation; the balance of clarity and size.
        </li>
        <li>
          <strong>Print quality (roughly 25%–35% smaller)</strong> — when the file will be printed
          and image detail matters.
        </li>
        <li>
          <strong>Press quality (roughly 10%–20% smaller)</strong> — for print shops or zoom-in
          inspection; the file stays relatively large.
        </li>
      </ul>
      <p>
        If your target is under 1MB, start with Maximum. If the result is still around
        1.5MB, the original images are very high-resolution and a different level won't help much —
        move on to the page-cutting strategies below.
      </p>

      <h2>Step by step</h2>
      <ol>
        <li>
          Open the
          <a href="/compress-pdf">Compress PDF tool</a>
          . Everything runs locally in your browser; nothing is uploaded.
        </li>
        <li>Drag your PDF in, or click to choose files. Up to 10 files at once, 200MB each.</li>
        <li>Under “Compression strength”, pick a level — Maximum is the best first try.</li>
        <li>
          Click “Compress PDF”. The first run downloads a ~15MB engine; your browser caches it, so
          later runs open almost instantly.
        </li>
        <li>Download the result — the file name is preserved for easy comparison.</li>
      </ol>

      <GuideToolCta
        href="/compress-pdf"
        label="Compress PDF (local in-browser, free, no watermark)"
        description="Up to 10 files per batch, 200MB each, four strength levels — nothing is uploaded."
        locale="en"
      />

      <p>
        If the system says “no larger than 1MB” and lets you preview after uploading, compress once
        and check the size; if it fails, come back and switch the level or cut pages. That's much
        faster than agonizing over settings up front.
      </p>

      <h2>Still over 1MB? Work down this list</h2>
      <h3>1. Delete pages you don't need</h3>
      <p>
        Appendices, blank pages and duplicated supporting documents are usually the bulk. Use
        <a href="/delete-pages">Delete PDF Pages</a>
        to drop them, then compress again — often a single win. One fewer scanned page can be
        several hundred KB.
      </p>
      <h3>2. Keep only the pages that matter</h3>
      <p>
        If you only need the signature page of a contract or one page of a transcript, use
        <a href="/extract-pages">Extract PDF Pages</a>
        to build a new file instead of compressing the whole document. Extraction is lossless —
        quality is untouched and size scales only with the pages you keep.
      </p>
      <h3>3. Split into two files and upload both</h3>
      <p>
        Some systems accept multiple attachments. Splitting a 30-page dossier into “main body” and
        “appendix”, each under 1MB, is more realistic than crushing the whole thing.
      </p>
      <h3>4. Re-export from the source</h3>
      <p>
        If the PDF came from Word or WPS, choose “minimum file size” at export time, or downsample
        the document's high-resolution images to 150dpi first. Controlling it at the source saves a
        round of quality loss.
      </p>
      <p>
        Don't convert the PDF to JPG images and stitch it back together to “save space”. You lose
        the text layer, the re-encoded images often end up bigger, and the result can't be searched
        or copied.
      </p>

      <h2>Does compression affect everyday use?</h2>
      <p>
        At the Maximum level, small body text may soften slightly — fine for normal reading and A4
        printing; stamps and handwritten signatures in scans lose some detail. If the file is for
        original-document verification, legal evidence, or professional printing, choose Print
        quality or above and accept the larger size. Compression never changes the page count, page
        dimensions or text content, and never adds watermarks.
      </p>
    </>
  );
}

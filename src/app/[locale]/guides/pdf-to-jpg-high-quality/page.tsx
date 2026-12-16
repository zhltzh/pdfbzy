import type { Metadata } from "next";
import { getGuideBySlug, getGuideMetadata } from "@/config/guides";
import { GuideArticle, GuideToolCta } from "@/components/guides/guide-article";

const guide = getGuideBySlug("pdf-to-jpg-high-quality")!;

const faqZh = [
  {
    q: "一次能转多少页？",
    a: "Aixuno PDF（pdf.aixuno.com）一次最多 10 个文件、单个 50MB；页数没有单独限制。页数越多处理越慢，输出文件也越多，建议先提取需要的页面再转换。",
  },
  {
    q: "转出来的 JPG 是黑白的吗？",
    a: "不是，默认保持原页面颜色。如果扫描件本身是灰度或黑白，输出也会保持原样。",
  },
  {
    q: "能只转其中几页吗？",
    a: "当前按整份文件转换。只需要某几页时，先用提取页面生成新 PDF，再转成 JPG。",
  },
  {
    q: "转成 JPG 后文字还能复制吗？",
    a: "不能，JPG 是图片。需要文字时用 OCR 识别，或保留原 PDF 文件。",
  },
  {
    q: "加密 PDF 能转吗？",
    a: "不能直接转。先用解密 PDF 移除打开密码，再转成图片。只有编辑限制的文件通常可以直接处理。",
  },
];

const faqEn = [
  {
    q: "How many pages can I convert at once?",
    a: "Aixuno PDF (pdf.aixuno.com) takes up to 10 files of 50MB each; pages aren't limited separately. More pages mean slower processing and more output files — extract just the pages you need first.",
  },
  {
    q: "Are the JPGs black and white?",
    a: "No — original page colors are preserved. If the scan itself is grayscale or B&W, the output stays that way.",
  },
  {
    q: "Can I convert only certain pages?",
    a: "Conversion runs on the whole file. For a few specific pages, build a new PDF with Extract Pages first, then convert.",
  },
  {
    q: "Is the text still copyable after converting to JPG?",
    a: "No — JPGs are images. For text, run OCR or keep the original PDF.",
  },
  {
    q: "Does it work on encrypted PDFs?",
    a: "Not directly. Remove the open password with Unlock PDF first; files with only edit restrictions usually convert fine.",
  },
];

type Props = { params: { locale: string } };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return getGuideMetadata("pdf-to-jpg-high-quality", params.locale);
}

export default function PdfToJpgHighQualityPage({ params }: Props) {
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
        把 PDF 转成 JPG，最常被抱怨的是「转出来很糊」。原因通常不是工具不行，而是导出倍率选低了，或者原文件里的图片本身分辨率就不高。下面说清楚清晰度由什么决定，以及标准、高清、超清三档分别该在什么场景用。
      </p>

      <h2>清晰度由两件事决定</h2>
      <h3>1. 原文件的分辨率</h3>
      <p>
        如果 PDF 是 72dpi 的网页截图拼成的，放大到超清也只是一张被拉大的模糊图。扫描件同理：150dpi
        扫描的 A4 页面，文字边缘本来就虚，任何导出倍率都补不回来。<strong>源头清晰，导出才有意义。</strong>
      </p>
      <h3>2. 导出时的渲染倍率</h3>
      <p>
        工具把每一页按倍率渲染成位图。1x 适合屏幕查看，1.5x 是清晰度和体积的平衡点，2x
        接近印刷级细节。像素数按倍率的平方增长：2x 的像素量是 1x 的 4 倍，是 1.5x 的约 1.8 倍，文件体积也相应变大。
      </p>

      <h2>三档清晰度怎么选</h2>
      <ul>
        <li>
          <strong>标准（1x）</strong>：微信发送、网页配图、快速预览。体积最小，手机上阅读文字仍然可辨认。
        </li>
        <li>
          <strong>高清（1.5x，推荐）</strong>：大多数场景的默认选择，发邮件、做 PPT 配图、存档都够用。
        </li>
        <li>
          <strong>超清（2x）</strong>：需要打印、放大查看细节，或作为 OCR 的输入。文件明显变大，处理时间也更长。
        </li>
      </ul>
      <p>
        一个实用判断：JPG 用来「看」，选 1x 或 1.5x；用来「再加工」（印刷、识别、放大），选 2x。不确定时先用 1.5x 转一页试试，满意再批量处理。
      </p>

      <h2>具体操作步骤</h2>
      <ol>
        <li>打开「PDF 转 JPG」工具。</li>
        <li>上传 PDF，最多 10 个文件，单个不超过 50MB。</li>
        <li>在「图片清晰度」里选择标准、高清（推荐）或超清。</li>
        <li>点击转换。每一页生成一张 JPG，文件名带页码，按页顺序编号。</li>
        <li>按需下载单张，或点「下载全部」打包成 ZIP。</li>
      </ol>

      <GuideToolCta
        href="/pdf-to-jpg"
        label="PDF 转 JPG（三档清晰度，本地转换）"
        description="每页输出一张 JPG，支持批量与打包下载，可调标准、高清、超清。"
        locale="zh"
      />

      <h2>为什么转出来还是糊</h2>
      <ul>
        <li>
          <strong>原 PDF 是低分辨率扫描件。</strong>先把原文件放大到 200% 看看，如果还是糊，源头就救不回来。
        </li>
        <li>
          <strong>PDF 里的图片被严重压缩过。</strong>从聊天软件转存的文件，图片本身已有压缩痕迹，再导出只会把损失固定下来。
        </li>
        <li>
          <strong>页面尺寸小但内容密集。</strong>A5 排版的复杂表格转成图片后，实际字号很小，建议直接用 2x。
        </li>
        <li>
          <strong>用看图软件二次压缩。</strong>下载后直接发微信会被再次压缩，重要图片建议以「文件」形式发送，而不是「图片」。
        </li>
      </ul>

      <h2>要透明背景或更小体积怎么办</h2>
      <p>
        JPG 不支持透明，而且是有损压缩。需要透明背景（logo、图标、贴纸）时，用
        <a href="/pdf-to-png">PDF 转 PNG</a>；需要控制体积时，选标准倍率，或转换后用图片压缩工具处理。PNG
        通常比同清晰度的 JPG 大，不适合几十页的批量场景。
      </p>

      <h2>转成图片后还能还原成 PDF 吗</h2>
      <p>
        可以。把 JPG 拖进
        <a href="/jpg-to-pdf">JPG 转 PDF</a>
        即可重新生成 PDF。但要注意：这样得到的是图片型 PDF，文字不可搜索、不可复制，体积也可能更大。如果只是想在手机上翻看，直接看原
        PDF 更合适；如果是给不能打开 PDF 的人看，单独发 JPG 更省事。
      </p>
      <p>
        另一个常见用途是把扫描页转成图片后做 OCR：这时务必选 2x，模糊的输入会直接拉低识别率。识别流程参见
        <a href="/guides/scanned-pdf-to-text/">扫描件 PDF 转文字教程</a>。
      </p>
    </>
  );
}

function EnBody() {
  return (
    <>
      <p>
        The number-one complaint about PDF-to-JPG conversion is “the output is blurry”. The cause
        is usually not the tool — it's a low export scale, or a source file whose embedded images
        were low-resolution to begin with. Here's what sharpness actually depends on, and when to
        use each of the three levels: Standard, HD and Ultra.
      </p>

      <h2>Sharpness comes from two things</h2>
      <h3>1. The source resolution</h3>
      <p>
        If the PDF was assembled from 72dpi web screenshots, exporting at Ultra just enlarges a
        blurry bitmap. Same for scans: a 150dpi A4 page has soft text edges to begin with, and no
        export scale fixes that. <strong>Only a sharp source makes exporting worthwhile.</strong>
      </p>
      <h3>2. The render scale at export</h3>
      <p>
        The tool rasterizes each page at your chosen scale. 1x suits screens, 1.5x is the
        sharpness/size balance, 2x approaches print-grade detail. Pixel count grows with the square
        of the scale: 2x holds 4× the pixels of 1x and about 1.8× those of 1.5x — and file size
        grows accordingly.
      </p>

      <h2>Choosing among the three levels</h2>
      <ul>
        <li>
          <strong>Standard (1x)</strong> — messaging apps, web illustrations, quick previews.
          Smallest files; body text still reads on a phone.
        </li>
        <li>
          <strong>HD (1.5x, recommended)</strong> — the default for most cases: email, slide decks,
          archiving.
        </li>
        <li>
          <strong>Ultra (2x)</strong> — printing, zoom-in inspection, or input for OCR. Files grow
          noticeably and processing takes longer.
        </li>
      </ul>
      <p>
        Rule of thumb: JPGs for viewing → 1x or 1.5x; JPGs for re-use (print, recognition,
        zooming) → 2x. Unsure? Convert a single page at 1.5x first, then batch once you're satisfied.
      </p>

      <h2>Step by step</h2>
      <ol>
        <li>Open the “PDF to JPG” tool.</li>
        <li>Upload PDFs — up to 10 files, 50MB each.</li>
        <li>Under “Image quality”, pick Standard, HD (recommended) or Ultra.</li>
        <li>Click Convert. Each page becomes one JPG, numbered by page order.</li>
        <li>Download individual images, or “Download all” as a ZIP.</li>
      </ol>

      <GuideToolCta
        href="/pdf-to-jpg"
        label="PDF to JPG (three quality levels, local conversion)"
        description="One JPG per page, batch support and ZIP download — Standard, HD or Ultra."
        locale="en"
      />

      <h2>Still blurry? Here's why</h2>
      <ul>
        <li>
          <strong>The source PDF is a low-resolution scan.</strong> Zoom the original to 200% — if
          it's still soft there, no export can save it.
        </li>
        <li>
          <strong>Images inside the PDF were heavily compressed.</strong> Files forwarded through
          chat apps already carry compression artifacts; exporting just cements the loss.
        </li>
        <li>
          <strong>Small pages, dense content.</strong> A complex A5 table becomes tiny effective
          text as an image — go straight to 2x.
        </li>
        <li>
          <strong>Second compression by viewers/messengers.</strong> Sending the download as a
          “photo” in a chat app recompresses it. Send important images as “files” instead.
        </li>
      </ul>

      <h2>Need transparency or a smaller size?</h2>
      <p>
        JPG supports neither transparency nor lossless encoding. For transparent backgrounds
        (logos, icons, stickers) use
        <a href="/pdf-to-png">PDF to PNG</a>
        ; to control size, pick Standard or compress after converting. PNG is usually larger than
        JPG at the same sharpness — a poor fit for dozens of pages.
      </p>

      <h2>Can the images go back into a PDF?</h2>
      <p>
        Yes — drop the JPGs into
        <a href="/jpg-to-pdf">JPG to PDF</a>
        . But the result is an image-based PDF: text is neither searchable nor copyable, and the
        file may be larger. If you just want comfortable reading on a phone, open the original PDF.
        If the recipient can't open PDFs at all, sending the JPGs separately is simpler.
      </p>
      <p>
        Another common flow: convert scanned pages to images for OCR. Always choose 2x here —
        blurry input drags recognition accuracy down directly. See the
        <a href="/guides/scanned-pdf-to-text/">scanned PDF to text guide</a> for the full process.
      </p>
    </>
  );
}

import type { Metadata } from "next";
import { getGuideBySlug, getGuideMetadata } from "@/config/guides";
import { GuideArticle, GuideToolCta } from "@/components/guides/guide-article";

const guide = getGuideBySlug("add-watermark-to-pdf")!;

const faqZh = [
  {
    q: "加水印后文件会变大吗？",
    a: "会略微增加，因为每页多了一层文字对象，通常只有几十 KB 级别，对发送和存储几乎没有影响。",
  },
  {
    q: "水印能去掉吗？",
    a: "工具不提供去水印功能。水印直接绘制在页面上，普通阅读器无法一键删除；但技术上仍可能被裁剪或覆盖，所以水印不能替代加密。",
  },
  {
    q: "能只给部分页面加水印吗？",
    a: "当前整份文件统一添加。只想标注其中几页时，先拆分或提取页面，处理后再合并回去。",
  },
  {
    q: "中文水印会乱码吗？",
    a: "不会。Aixuno PDF（pdf.aixuno.com）使用内置字体渲染中文水印，输入「机密」「内部资料」等词都能正常显示。",
  },
  {
    q: "加了水印还能打印和复制吗？",
    a: "能。水印只增加可见标识，不改变文件权限。如果要限制打印、复制，请使用加密 PDF 设置密码和权限。",
  },
];

const faqEn = [
  {
    q: "Does adding a watermark make the file bigger?",
    a: "Only slightly — one extra text object per page, typically tens of KB. It has virtually no effect on sharing or storage.",
  },
  {
    q: "Can the watermark be removed?",
    a: "The tool doesn't offer removal. Watermarks are drawn directly onto pages and no ordinary reader deletes them in one click; but technically they can still be cropped or covered, so a watermark is no substitute for encryption.",
  },
  {
    q: "Can I watermark only some pages?",
    a: "The whole file is stamped uniformly. To mark only certain pages, split or extract them first, process, then merge back.",
  },
  {
    q: "Will non-Latin watermark text garble?",
    a: "No. Aixuno PDF (pdf.aixuno.com) renders watermarks with a built-in font, so words like “Confidential” or “Internal” display correctly in any script.",
  },
  {
    q: "Can the file still be printed and copied with a watermark?",
    a: "Yes. A watermark only adds a visible mark; permissions are untouched. To restrict printing or copying, use encrypted PDF with a password and permissions.",
  },
];

type Props = { params: { locale: string } };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return getGuideMetadata("add-watermark-to-pdf", params.locale);
}

export default function AddWatermarkToPdfPage({ params }: Props) {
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
        给 PDF 加水印，最常见的目的是标明「机密」「草稿」或版权归属，让别人转发时留有出处。站内工具支持中文文字水印，可调透明度、旋转角度、字号，并选择平铺或居中排版。下面说明每个参数怎么选，以及水印能做到和做不到什么。
      </p>

      <h2>水印适合解决什么问题</h2>
      <ul>
        <li>内部流转文件标「机密」「禁止外传」，降低误转发风险。</li>
        <li>送审稿标「草稿」，避免被当成最终版使用。</li>
        <li>设计稿、方案标公司名或作者名，声明内容归属。</li>
        <li>证件复印件标「仅供办理 XX 使用」，限制被挪作他用。</li>
      </ul>
      <p>
        但要清楚一个前提：<strong>水印是画在页面上的内容，不是加密</strong>。懂工具的人仍可裁剪、覆盖，或用
        OCR 绕开。真正敏感的文件，应同时用
        <a href="/protect-pdf">加密 PDF</a>
        设置打开密码。
      </p>

      <h2>四个参数怎么选</h2>
      <h3>水印文字</h3>
      <p>
        越短越清楚，建议 2–8 个字，例如「机密」「内部资料」「草稿」「仅供面试使用」。支持中文。句子太长在平铺模式下会显得拥挤，必要时缩短文字或调小字号。
      </p>
      <h3>透明度</h3>
      <p>
        提供四档预设：极浅（约 8%）、浅（约 15%，推荐）、中等（约 30%）、明显（约 50%）。正文密集的合同用「极浅」或「浅」，不影响阅读；需要防止截图盗用时用「中等」。
      </p>
      <h3>旋转角度</h3>
      <p>
        默认 45 度斜向排布，覆盖率高又不完全遮挡行文，是最通用的选择。想要居中大字的视觉效果时，可以把角度调到 0–15 度，并切换为「居中」。
      </p>
      <h3>字号</h3>
      <p>
        默认 60px。A4 页面上，60–90 适合平铺；居中单条水印可调到 100–150，视觉更醒目。页面上正文特别小时，避免用过大的字号遮住关键字句。
      </p>
      <h3>平铺还是居中</h3>
      <p>
        平铺适合「机密」「草稿」这类需要反复出现的声明，覆盖更全面；居中适合一个醒目的公司名或「样稿」，页面更干净。两者可以按用途二选一。
      </p>

      <h2>具体操作步骤</h2>
      <ol>
        <li>打开「添加水印」工具。</li>
        <li>
          上传 PDF，一次最多 10 个、单个 200MB。同一套参数会应用到所有文件，适合批量处理同类材料。
        </li>
        <li>输入水印文字，默认是「机密」。</li>
        <li>依次调整透明度、旋转角度、字号，并选择平铺或居中排版。</li>
        <li>点击添加水印，处理完成后下载；多个文件可以打包下载。</li>
      </ol>

      <GuideToolCta
        href="/watermark-pdf"
        label="添加 PDF 水印（中文文字，四档透明度）"
        description="支持批量、可调角度与字号，水印叠加在每一页，原文字仍可复制。"
        locale="zh"
      />

      <h2>使用时的注意事项</h2>
      <ul>
        <li>
          <strong>水印会加到每一页</strong>，包括封面和空白页。如果不想覆盖封面，先用
          <a href="/extract-pages">提取页面</a>
          把封面拆出去，处理完再
          <a href="/merge-pdf">合并</a>。
        </li>
        <li>水印是叠加层，不改变原文字层，正文复制、搜索仍然正常。</li>
        <li>扫描件同样可以加水印，效果是覆盖在图片上方的文字。</li>
        <li>
          文件本身已加密时，需要先
          <a href="/unlock-pdf">解密</a>
          再加水印。
        </li>
        <li>需要 logo 图片水印时，当前工具只支持文字，可把品牌名写成文字替代。</li>
      </ul>

      <h2>水印和页码怎么搭配</h2>
      <p>
        正式材料经常同时需要「机密」标识和页码。建议把水印放在页面中部平铺、透明度调浅，页码放在页脚居中或靠右，互不干扰。先加水印再加页码，或反过来都可以，两者都是叠加操作，不会互相覆盖（除非位置重叠）。
      </p>
    </>
  );
}

function EnBody() {
  return (
    <>
      <p>
        Watermarking a PDF usually means marking it “Confidential”, “Draft” or claiming ownership,
        so forwarded copies stay traceable. The built-in tool supports text watermarks (any script
        included) with adjustable opacity, rotation and size, in tiled or centered layouts. Here's
        how to choose each setting — and what a watermark can and cannot do.
      </p>

      <h2>What watermarks are good for</h2>
      <ul>
        <li>Mark internal documents “Confidential — do not distribute” to reduce accidental forwarding.</li>
        <li>Tag review copies as “Draft” so they're never mistaken for the final version.</li>
        <li>Stamp company or author names on designs and proposals to claim ownership.</li>
        <li>Mark ID photocopies “For XX use only” to limit misuse.</li>
      </ul>
      <p>
        But keep one thing straight: <strong>a watermark is drawn content, not encryption</strong>.
        Someone with tools can crop, cover or OCR around it. For truly sensitive files, also set an
        open password with
        <a href="/protect-pdf">Protect PDF</a>.
      </p>

      <h2>Choosing the settings</h2>
      <h3>Watermark text</h3>
      <p>
        Shorter is clearer — 2–8 characters works best: “Confidential”, “Internal”, “Draft”, “For
        interview use only”. Long sentences crowd a tiled layout; shorten the text or reduce the
        font size instead.
      </p>
      <h3>Opacity</h3>
      <p>
        Four presets: Very light (~8%), Light (~15%, recommended), Medium (~30%), Strong (~50%).
        For text-dense contracts use Very light or Light so reading is unaffected; Medium when you
        need to discourage screenshot reuse.
      </p>
      <h3>Rotation</h3>
      <p>
        The default 45-degree diagonal covers well without fully blocking the text — the most
        universal choice. For a big centered look, drop the angle to 0–15 degrees and switch to
        “Centered”.
      </p>
      <h3>Font size</h3>
      <p>
        Default is 60px. On A4, 60–90 suits tiling; a single centered mark can go 100–150 for
        prominence. Avoid huge sizes over small body text — you'll bury key sentences.
      </p>
      <h3>Tiled or centered</h3>
      <p>
        Tiling fits recurring notices like “Confidential” with fuller coverage; centering suits one
        bold company name or “Specimen” and keeps the page clean. Pick by purpose.
      </p>

      <h2>Step by step</h2>
      <ol>
        <li>Open the “Add Watermark” tool.</li>
        <li>
          Upload your PDFs — up to 10 files, 200MB each. One set of settings applies to all of
          them, ideal for batches of similar material.
        </li>
        <li>Type the watermark text (default: “Confidential”).</li>
        <li>Adjust opacity, rotation and size, and pick tiled or centered layout.</li>
        <li>Click Add Watermark and download; multiple files can be packed into a ZIP.</li>
      </ol>

      <GuideToolCta
        href="/watermark-pdf"
        label="Add a PDF watermark (any-script text, four opacity presets)"
        description="Batch-ready, adjustable angle and size — stamped on every page, original text stays copyable."
        locale="en"
      />

      <h2>Things to watch</h2>
      <ul>
        <li>
          <strong>Every page gets stamped</strong>, covers and blanks included. To keep the cover
          clean, pull it out with
          <a href="/extract-pages">Extract Pages</a>
          first, then
          <a href="/merge-pdf">merge</a> back afterwards.
        </li>
        <li>The watermark is an overlay — the original text layer is untouched; copying and search still work.</li>
        <li>Scans can be watermarked too; the mark simply sits on top of the image.</li>
        <li>
          Encrypted files need
          <a href="/unlock-pdf">unlocking</a>
          before watermarking.
        </li>
        <li>Need a logo watermark? The tool supports text only — write the brand name instead.</li>
      </ul>

      <h2>Watermark plus page numbers</h2>
      <p>
        Formal documents often need both a “Confidential” mark and page numbers. Tile the watermark
        across the middle at low opacity, put numbers in the footer center or outer edge — they
        don't interfere. Order doesn't matter: both are overlays and never overwrite each other
        (unless positioned on top of one another).
      </p>
    </>
  );
}

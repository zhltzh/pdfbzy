import type { Metadata } from "next";
import { getGuideBySlug, getGuideMetadata } from "@/config/guides";
import { GuideArticle, GuideToolCta } from "@/components/guides/guide-article";

const guide = getGuideBySlug("add-page-numbers-to-pdf")!;

const faqZh = [
  {
    q: "加页码会改变文件内容吗？",
    a: "Aixuno PDF（pdf.aixuno.com）只在页面边缘叠加页码文字，正文内容、画质和文字层都不变，仍可复制和搜索。",
  },
  {
    q: "能只给部分页面加页码吗？",
    a: "当前整份文件统一添加。封面不想编号时，先用提取页面把正文单独导出，加完页码后再与封面合并。",
  },
  {
    q: "页码能加在页面外侧方便装订吗？",
    a: "可以，选择顶部靠左、顶部靠右、底部靠左或底部靠右。双面打印建议固定在同一侧，翻页时位置更稳定。",
  },
  {
    q: "原来的页码会消失吗？",
    a: "不会。新页码是叠加的，原有页码仍在。需要替换时，先用裁剪或删除页面的方式处理原页码区域，再添加新页码。",
  },
  {
    q: "手机能操作吗？",
    a: "能，选项都是点击式。不过批量处理多个文件时，建议用电脑操作更稳妥。",
  },
];

const faqEn = [
  {
    q: "Does adding page numbers change the file content?",
    a: "No. Aixuno PDF (pdf.aixuno.com) only overlays number text at the page edge — body content, quality and the text layer are untouched; copying and search still work.",
  },
  {
    q: "Can I number only some pages?",
    a: "The whole file is numbered uniformly. To keep a cover unnumbered, extract the body first with Extract Pages, number it, then merge the cover back.",
  },
  {
    q: "Can numbers go on the outer edge for binding?",
    a: "Yes — choose top-left, top-right, bottom-left or bottom-right. For duplex printing, keeping one fixed side makes numbers steadier while flipping.",
  },
  {
    q: "Do existing page numbers disappear?",
    a: "No — new numbers are an overlay; the old ones remain. To replace them, crop or delete the old number area first, then add the new numbers.",
  },
  {
    q: "Does it work on a phone?",
    a: "Yes, all settings are tap-based. For multi-file batches, a desktop is the more comfortable choice.",
  },
];

type Props = { params: { locale: string } };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return getGuideMetadata("add-page-numbers-to-pdf", params.locale);
}

export default function AddPageNumbersToPdfPage({ params }: Props) {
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
        PDF 加页码看起来是个小功能，但位置、格式、起始数字选错，打印装订后会很别扭。站内工具支持页眉页脚
        6 个位置、3 种页码格式，可以自定义起始页码和字号。下面把每个选项讲清楚，照着选即可。
      </p>

      <h2>页码位置怎么选</h2>
      <ul>
        <li>
          <strong>底部居中</strong>：最通用，适合屏幕阅读和普通打印，也是默认选项。
        </li>
        <li>
          <strong>底部靠右</strong>：适合左侧装订的文档，右手翻页时视线自然落在右下角。
        </li>
        <li>
          <strong>底部靠左</strong>：适合右侧装订，或需要避开右下角印章、签名的文件。
        </li>
        <li>
          <strong>顶部居中、顶部靠左、顶部靠右</strong>：适合页脚已有公司信息、免责声明的模板，把页码放到页眉不打架。
        </li>
      </ul>
      <p>
        双面打印时，页码最好固定在同一侧（例如底部靠右），不要做成奇偶页交替，否则翻页时位置会左右跳，装订后不好找。
      </p>

      <h2>3 种格式的差别</h2>
      <ul>
        <li>
          <strong>纯数字（1、2、3）</strong>：最简洁，适合页数不多、内部使用的文档。
        </li>
        <li>
          <strong>第 X 页</strong>：中文材料的常见写法，正式但不占地方。
        </li>
        <li>
          <strong>第 X 页 / 共 Y 页</strong>：信息最全，适合合同、标书、论文，方便对方确认有没有缺页、少页。
        </li>
      </ul>
      <p>
        页数超过 50 页时，「共 Y 页」能明显降低核对成本；只有几页的材料用纯数字更清爽。对外提交的正式文件，建议用带总页数的格式。
      </p>

      <h2>起始页码怎么理解</h2>
      <p>
        「起始页码」控制第一页显示的编号，而不是「从第几页开始加」。例如填 1，第一页显示 1；填 0，第一页显示
        0；填 5，第一页显示 5。工具会给每一页都加页码，只是编号从你设置的数字开始。
      </p>
      <p>
        如果你的文档有封面和目录，想让正文从 1 开始，当前版本的做法是：先用
        <a href="/extract-pages">提取页面</a>
        把正文单独导出，加完页码后再与封面、目录
        <a href="/merge-pdf">合并</a>。这本质上是「分别处理再合并」，不是真正的分节页码。页数少的材料，直接给封面也编号，或接受封面显示
        1，通常更省事。
      </p>

      <h2>字号怎么定</h2>
      <p>
        默认 12 号，可调范围 8–40。正文小四（约 12pt）的文档，页码用 10–12 比较协调；A3
        图纸、海报或展板可以用 16 以上。页码位于页面页边距内，不会覆盖正文；如果原文页脚已经排满内容，页码可能与之重叠，建议先检查一两页再批量处理。
      </p>

      <h2>具体操作步骤</h2>
      <ol>
        <li>打开「添加页码」工具。</li>
        <li>上传 PDF，一次最多 10 个，支持批量处理。</li>
        <li>选择位置（默认底部居中）和格式（默认纯数字）。</li>
        <li>设置起始页码和字号。</li>
        <li>点击添加，处理完成后下载；多个文件可打包下载，文件名带 -numbered 后缀。</li>
      </ol>

      <GuideToolCta
        href="/page-number"
        label="给 PDF 添加页码（6 种位置、3 种格式）"
        description="可自定义起始页码与字号，支持批量，扫描件也能直接叠加页码。"
        locale="zh"
      />

      <h2>这些情况要注意</h2>
      <ul>
        <li>扫描件也能加页码，页码是叠加的文字层，不影响原图清晰度。</li>
        <li>
          已加密的 PDF 需要先
          <a href="/unlock-pdf">解密</a>
          再处理。
        </li>
        <li>加了页码后再合并其他文件，页码会接不上。正确顺序是：先合并，最后加页码。</li>
        <li>
          需要页码和「机密」标识同时存在时，把
          <a href="/watermark-pdf">水印</a>
          放页面中部平铺、透明度调浅，页码放页脚，两者互不干扰。
        </li>
      </ul>

      <h2>页码加完后的检查清单</h2>
      <p>
        下载后至少翻三页：第一页、中间一页、最后一页。确认编号连续、位置一致、没有被正文遮挡，最后一页的总页数正确。批量处理多个文件时，抽查每个文件的第一页即可，重点看起始页码是否符合预期。
      </p>
    </>
  );
}

function EnBody() {
  return (
    <>
      <p>
        Numbering a PDF looks like a small feature, but get the position, format or start value
        wrong and the printed, bound document feels off. The built-in tool offers six
        header/footer positions, three number formats, and custom start values and font sizes.
        Here's every option explained — just pick and go.
      </p>

      <h2>Choosing the position</h2>
      <ul>
        <li>
          <strong>Bottom center</strong> — the most versatile choice for on-screen reading and
          everyday printing; also the default.
        </li>
        <li>
          <strong>Bottom right</strong> — suits documents bound on the left; the number sits where
          your eyes land when flipping with the right hand.
        </li>
        <li>
          <strong>Bottom left</strong> — for right-bound documents, or to avoid stamps and
          signatures in the bottom-right corner.
        </li>
        <li>
          <strong>Top center / top left / top right</strong> — for templates whose footers already
          carry company info or disclaimers; the header keeps numbers out of the way.
        </li>
      </ul>
      <p>
        For duplex printing, keep the number on one fixed side (e.g. bottom right). Alternating
        odd/even positions makes numbers jump left and right while flipping and hard to find after
        binding.
      </p>

      <h2>Three formats compared</h2>
      <ul>
        <li>
          <strong>Plain digits (1, 2, 3)</strong> — the cleanest look for short, internal
          documents.
        </li>
        <li>
          <strong>Page X</strong> — the common convention in formal Chinese documents; official
          without taking space.
        </li>
        <li>
          <strong>Page X of Y</strong> — the most informative; ideal for contracts, bids and
          theses, since the reader can confirm nothing is missing.
        </li>
      </ul>
      <p>
        Past ~50 pages, “of Y” saves real verification effort; for a few pages, plain digits look
        cleaner. For formal submissions, use a format with the total.
      </p>

      <h2>How the start value works</h2>
      <p>
        “Start number” controls the number shown on the first page — not “begin numbering from page
        N”. Enter 1 and page one shows 1; enter 0 and it shows 0; enter 5 and it shows 5. Every page
        gets numbered; the sequence just begins at your value.
      </p>
      <p>
        If the document has a cover and TOC and you want the body to start at 1, the current
        approach is: export the body separately with
        <a href="/extract-pages">Extract Pages</a>
        , number it, then merge it back with the cover and TOC via
        <a href="/merge-pdf">Merge PDF</a>
        . That's “process separately, then merge” — not true sectioned numbering. For short
        documents, numbering the cover too (or accepting “1” on the cover) is usually less hassle.
      </p>

      <h2>Choosing the font size</h2>
      <p>
        Default is 12, range 8–40. For a 12pt body, 10–12 looks balanced; A3 drawings, posters and
        boards can go 16+. Numbers live inside the page margin and won't cover body text — but if
        the original footer is already packed, overlap is possible, so inspect a page or two before
        batch processing.
      </p>

      <h2>Step by step</h2>
      <ol>
        <li>Open the “Add Page Numbers” tool.</li>
        <li>Upload PDFs — up to 10, batch supported.</li>
        <li>Choose position (default: bottom center) and format (default: plain digits).</li>
        <li>Set the start value and font size.</li>
        <li>Click Add; download when done. Multiple files download as a pack with -numbered suffixes.</li>
      </ol>

      <GuideToolCta
        href="/page-number"
        label="Add page numbers to a PDF (6 positions, 3 formats)"
        description="Custom start value and font size, batch support — works on scans too."
        locale="en"
      />

      <h2>Situations to watch</h2>
      <ul>
        <li>Scans can be numbered too — the number is an added text layer and never blurs the image.</li>
        <li>
          Encrypted PDFs must be
          <a href="/unlock-pdf">unlocked</a>
          first.
        </li>
        <li>Numbering before merging other files breaks the sequence. The right order: merge first, number last.</li>
        <li>
          To combine numbers with a “Confidential” mark, tile the
          <a href="/watermark-pdf">watermark</a>
          lightly across the middle and keep numbers in the footer — the two never collide.
        </li>
      </ul>

      <h2>Post-numbering checklist</h2>
      <p>
        After downloading, flip through at least three pages: the first, one in the middle and the
        last. Confirm the numbers are continuous, consistently positioned, not covered by body text,
        and that “of Y” on the last page is correct. For batches, spot-check the first page of each
        file — the start value is what usually goes wrong.
      </p>
    </>
  );
}

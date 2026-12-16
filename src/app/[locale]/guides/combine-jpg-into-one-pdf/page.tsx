import type { Metadata } from "next";
import { getGuideBySlug, getGuideMetadata } from "@/config/guides";
import { GuideArticle } from "@/components/guides/guide-article";

const guide = getGuideBySlug("combine-jpg-into-one-pdf")!;

const faqZh = [
  {
    q: "图片顺序错了怎么办？",
    a: "工具按你排列的顺序合成，合成前拖动缩略图调整即可。建议先把文件名按 01、02、03 编号再上传，一次到位。",
  },
  {
    q: "横图竖图混排会出问题吗？",
    a: "不会。每页独立设置页面方向，横图对应横页、竖图对应竖页，合成后的 PDF 两种方向并存，阅读器会自动按页旋转。",
  },
  {
    q: "手机拍的截图和白底扫描件能混着合吗？",
    a: "可以，但视觉效果会有差异——截图是彩色底，扫描件是白底。正式材料建议统一来源；日常分享无所谓。",
  },
  {
    q: "合成后文件太大怎么发微信？",
    a: "先合成再压缩：跑一次「压缩 PDF」把内嵌图片重采样。微信一般限制 100MB 以内，压缩后通常没问题；更紧的体积要求见「压缩到 1MB/100KB」教程。",
  },
];

const faqEn = [
  {
    q: "What if the image order is wrong?",
    a: "The tool merges in the order you arrange — drag the thumbnails before merging. For a one-shot pass, rename files 01, 02, 03 before uploading.",
  },
  {
    q: "Do mixed orientations cause problems?",
    a: "No. Each page gets its own orientation, landscape images on landscape pages and portrait on portrait. Readers rotate per page automatically.",
  },
  {
    q: "Can I mix phone screenshots with white-background scans?",
    a: "Yes, though visually inconsistent — screenshots are colorful, scans are white. Formal documents are best kept to one source; casual sharing is fine.",
  },
  {
    q: "The merged PDF is too big for messaging — now what?",
    a: "Merge, then compress: run Compress PDF once to resample embedded images. For stricter limits like 1MB or 100KB, see the compression guides.",
  },
];

type Props = { params: { locale: string } };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return getGuideMetadata("combine-jpg-into-one-pdf", params.locale);
}

export default function CombineJpgIntoOnePdfPage({ params }: Props): React.ReactNode {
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
        把多张 JPG 合成一个 PDF，是发资料最体面的方式：微信里 20
        张零散图片变成一个文件，打印店按序打印，签证材料按清单顺序排列。合成本身很简单，真正影响效果的是三件事：顺序、方向、体积。
      </p>

      <h2>第一步：把顺序定下来</h2>
      <p>
        最稳的办法是合成前给文件名编号：01-封面、02-身份证正面……工具支持拖动缩略图调整顺序，但文件名编号能让你在上传环节就少犯错。聊天截图类材料，按时间顺序整理即可。
      </p>

      <h2>第二步：处理横竖混排</h2>
      <p>
        横图（如横版幻灯片拍屏）与竖图（如证件、单据）混在一起时，选择"跟随图片方向"，合成结果每页方向与图片一致；选择"统一竖版"则横图会被居中留白。交付打印选前者，电子阅读任选。
      </p>

      <h2>第三步：合成与收尾</h2>
      <ol>
        <li>
          打开 <a href="/jpg-to-pdf">「JPG 转 PDF」</a>（PNG、WebP 同样支持），批量拖入图片。
        </li>
        <li>确认顺序与页面方向，点合成。</li>
        <li>
          需要控制体积就跑一次 <a href="/compress-pdf">「压缩 PDF」</a>；需要标注来源就加
          <a href="/watermark-pdf">「PDF 水印」</a>；多页材料建议用
          <a href="/page-number">「PDF 页码」</a>方便对方核对。
        </li>
      </ol>

      <h2>什么时候用合并，什么时候用图片转 PDF</h2>
      <p>
        两者经常被混淆：<a href="/image-to-pdf">「图片转 PDF」</a>把多张图片合成一个 PDF（本文场景）；
        <a href="/merge-pdf">「合并 PDF」</a>把多个现成的 PDF 拼成一个。如果手头已经是几个
        PDF 文件，直接用合并；如果原始素材是图片，用本文的流程。
      </p>

      <h2>合成后画质变差？</h2>
      <p>
        合成本身不重编码图片，画质取决于原图。如果你中途跑过压缩或选了"缩小大图"选项，分辨率会被重采样。对画质敏感（如作品集），跳过压缩环节，用原尺寸合成。
      </p>
    </>
  );
}

function EnBody() {
  return (
    <>
      <p>
        Merging JPGs into a single PDF is the tidy way to send materials: twenty
        loose chat images become one file, print shops get ordered pages, visa
        documents line up with the checklist. The merge itself is easy — what
        actually matters is ordering, orientation, and file size.
      </p>

      <h2>Step 1: lock the order</h2>
      <p>
        The most reliable habit is numbering filenames before the merge:
        01-cover, 02-ID-front… Thumbnail drag-and-drop works too, but good
        filenames prevent mistakes at upload time. For chat screenshots, sort by
        time.
      </p>

      <h2>Step 2: handle mixed orientations</h2>
      <p>
        When landscape shots (slide photos) mix with portrait ones (receipts,
        IDs), choose "match image orientation" so each page follows its image;
        choosing "uniform portrait" centers landscape images with margins. Pick
        the former for print delivery.
      </p>

      <h2>Step 3: merge and finish</h2>
      <ol>
        <li>
          Open <a href="/jpg-to-pdf">JPG to PDF</a> (PNG and WebP also supported)
          and drop in the batch.
        </li>
        <li>Confirm order and orientation, then merge.</li>
        <li>
          Control size with <a href="/compress-pdf">Compress PDF</a>, stamp
          ownership with <a href="/watermark-pdf">PDF Watermark</a>, and for
          multi-page packs add <a href="/page-number">PDF Page Numbers</a> so the
          recipient can reference pages.
        </li>
      </ol>

      <h2>Merge PDF vs. Image to PDF</h2>
      <p>
        The two get confused constantly:{" "}
        <a href="/image-to-pdf">Image to PDF</a> turns multiple images into one PDF
        (this guide); <a href="/merge-pdf">Merge PDF</a> joins existing PDFs. If
        your materials are already PDFs, merge them directly; if the sources are
        images, follow this workflow.
      </p>

      <h2>Did quality drop after merging?</h2>
      <p>
        Merging never re-encodes images — quality comes from the originals. If
        you ran compression in between or enabled "shrink large images",
        resolution was resampled. For quality-sensitive packs like portfolios,
        skip compression and merge at original size.
      </p>
    </>
  );
}
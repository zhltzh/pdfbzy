import type { Metadata } from "next";
import { getGuideBySlug, getGuideMetadata } from "@/config/guides";
import { GuideArticle } from "@/components/guides/guide-article";

const guide = getGuideBySlug("split-pdf-into-multiple-files")!;

const faqZh = [
  {
    q: "拆分、提取、删除页面三个工具怎么选？",
    a: "整份文件按规则分成多份用「拆分」；只要其中几页另存一份用「提取」；从原文件里去掉某些页、剩下的一次导出用「删除页面」。三者可组合：先提取核心页，再对剩余部分做拆分。",
  },
  {
    q: "能按书签/目录章节拆吗？",
    a: "按章节拆的思路是：把每章的页码范围列出来（目录页有），然后用「提取」按范围逐段导出。工具按范围处理，不直接读书签。",
  },
  {
    q: "一页一个文件，文件名会乱吗？",
    a: "不会。逐页导出时文件名按页码顺序生成，正序编号，与原文件页码一一对应。",
  },
  {
    q: "拆分会影响画质或格式吗？",
    a: "不会。拆分只是重新组织页面顺序，不重新编码内容，原画质与可搜索文字全部保留。",
  },
];

const faqEn = [
  {
    q: "Split, extract or delete pages — which tool?",
    a: "Rule-based division of the whole file: Split. Keep only certain pages as a new file: Extract. Remove pages and export what's left in one go: Delete Pages. They compose — extract the core first, then split the remainder.",
  },
  {
    q: "Can I split by bookmarks / chapters?",
    a: "List each chapter's page range from the table of contents, then use Extract per range. The tools work on page ranges rather than reading bookmarks.",
  },
  {
    q: "Will page-per-file exports get messy names?",
    a: "No. One-page-per-file exports are numbered sequentially in original page order, so names map 1:1 to page numbers.",
  },
  {
    q: "Does splitting re-encode or degrade anything?",
    a: "No. Splitting only reorganizes page objects; nothing is re-encoded. Original image quality and searchable text survive intact.",
  },
];

type Props = { params: { locale: string } };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return getGuideMetadata("split-pdf-into-multiple-files", params.locale);
}

export default function SplitPdfIntoMultipleFilesPage({ params }: Props): React.ReactNode {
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
        把一份大 PDF 拆成多个独立文件，最常见于三种场景：按章节交付、按页均分成作业、或者把核心页和附件分开。三种需求对应三种不同的做法，选错工具会多做很多无用功。
      </p>

      <h2>三种拆分方式怎么选</h2>
      <ul>
        <li>
          <strong>均分</strong>：每份固定页数（如每 10 页一份），适合批量扫描后按批次归档。用
          <a href="/split-pdf">「拆分 PDF」</a>的均分模式。
        </li>
        <li>
          <strong>按范围</strong>：自定义页码段（1–12、13–20…），适合按章节拆。用「拆分 PDF」的自定义范围。
        </li>
        <li>
          <strong>一页一份</strong>：每页单独成文件，适合票据、单据逐张交付。用拆分的逐页模式，或对关键页用
          <a href="/extract-pages">「提取 PDF 页面」</a>。
        </li>
      </ul>

      <h2>操作步骤：以按章节拆分一本 60 页手册为例</h2>
      <ol>
        <li>翻到目录页，记下每章的页码范围：第一章 1–14，第二章 15–28，第三章 29–60。</li>
        <li>
          打开 <a href="/split-pdf">「拆分 PDF」</a>，上传手册。
        </li>
        <li>选择「自定义范围」，输入 1-14, 15-28, 29-60，一键拆分。</li>
        <li>得到三个独立文件，下载后按章节重命名。</li>
      </ol>

      <h2>先提取后拆分：只要某一章的另一种做法</h2>
      <p>
        如果只交付第二章，用
        <a href="/extract-pages">「提取 PDF 页面」</a>勾选 15–28
        页导出更直接。提取是"拿走需要的页另存一份"，不改动原文件；拆分是"把原文件整体重新组织"。反过来，如果想把原文件里的草稿页去掉再交付，用
        <a href="/delete-pages">「删除 PDF 页面」</a>。
      </p>

      <h2>拆分后体积反而变大？</h2>
      <p>
        每份拆分结果都要复制一份文档结构，极小的 PDF
        拆成多份后总占用略增，这是正常现象。若需要控制单份体积，拆分后再跑一次
        <a href="/compress-pdf">「压缩 PDF」</a>即可。
      </p>
    </>
  );
}

function EnBody() {
  return (
    <>
      <p>
        Splitting one big PDF into several standalone files comes up in three
        common shapes: deliver by chapter, hand out fixed-size chunks, or separate
        core pages from annexes. Each pattern has its own tool — picking the wrong
        one means a lot of avoidable work.
      </p>

      <h2>Choosing among the three split patterns</h2>
      <ul>
        <li>
          <strong>Even split</strong> — a fixed page count per file (say, 10 pages
          each) for archiving batch scans. Use{" "}
          <a href="/split-pdf">Split PDF</a> in even mode.
        </li>
        <li>
          <strong>By ranges</strong> — custom page segments (1–12, 13–20…) for
          chapter-based delivery. Use Split PDF with custom ranges.
        </li>
        <li>
          <strong>Page per file</strong> — every page becomes its own file, ideal
          for receipts and slips. Use the page-by-page mode, or{" "}
          <a href="/extract-pages">Extract PDF Pages</a> for selected key pages.
        </li>
      </ul>

      <h2>Walkthrough: splitting a 60-page manual by chapter</h2>
      <ol>
        <li>
          From the table of contents, note the ranges: chapter 1 is 1–14, chapter 2
          is 15–28, chapter 3 is 29–60.
        </li>
        <li>
          Open <a href="/split-pdf">Split PDF</a> and upload the manual.
        </li>
        <li>
          Choose custom ranges, enter <code>1-14, 15-28, 29-60</code>, and split in
          one click.
        </li>
        <li>Download the three files and rename them by chapter.</li>
      </ol>

      <h2>Extract-then-split: when you only need one chapter</h2>
      <p>
        Delivering chapter two only?{" "}
        <a href="/extract-pages">Extract PDF Pages</a> with 15–28 selected is more
        direct. Extraction saves the needed pages to a new file without touching
        the original; splitting reorganizes the whole document. Conversely, to
        strip draft pages before delivery, use{" "}
        <a href="/delete-pages">Delete PDF Pages</a>.
      </p>

      <h2>Why do split files add up to more than the original?</h2>
      <p>
        Each output carries its own copy of the document structure, so tiny PDFs
        gain a little total size after splitting — perfectly normal. To cap
        individual file sizes, run{" "}
        <a href="/compress-pdf">Compress PDF</a> once after splitting.
      </p>
    </>
  );
}
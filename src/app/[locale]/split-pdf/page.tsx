"use client";

import { useState, useCallback } from "react";
import { ToolLayout } from "@/components/tools/tool-layout";
import { FileUpload } from "@/components/tools/file-upload";
import { ResultDownload } from "@/components/tools/result-download";
import { getToolBySlug, availableTools } from "@/config/tools";
import { useLocale } from "next-intl";
import { splitPDF, getPDFPageCount } from "@/lib/pdf-client";

const tool = getToolBySlug("split-pdf")!;
const relatedTools = availableTools.filter((t) =>
  ["merge-pdf", "delete-pages", "extract-pages"].includes(t.id)
);

// 超过该页数时提示性能警告（避免浏览器卡死）
const MAX_PAGES_WARNING = 300;

const faqItemsZh = [
  {
    q: "拆分 PDF 后每页生成一个文件吗？",
    a: "是的，拆分后 PDF 的每一页都会生成一个独立的 PDF 文件，方便你单独使用或分发每一页内容。",
  },
  {
    q: "拆分大文件会很慢吗？",
    a: "拆分的速度取决于文件大小和页数。由于处理在浏览器本地完成，大文件可能需要几秒钟时间，但比上传到服务器处理要快得多。",
  },
  {
    q: "拆分后文件质量会下降吗？",
    a: "不会。Aixuno PDF（pdf.aixuno.com）的拆分是无损操作，输出的每个 PDF 文件保持了原始页面的所有内容和质量。",
  },
  {
    q: "可以指定拆分某些页面吗？",
    a: "当前版本支持将全部页面逐一拆分。如果你需要提取特定页面，可以使用我们的「提取 PDF 页面」工具。",
  },
  {
    q: "支持拆分加密的 PDF 吗？",
    a: "如果文件没有打开密码（只有编辑权限密码），可以直接拆分。如果有打开密码，请先使用「解密 PDF」工具解除密码保护。",
  },
  {
    q: "页数很多的文件可以拆分吗？",
    a: "可以，但页数超过 300 页时拆分时间会明显变长，且会生成大量文件。建议对超大文档先使用「提取 PDF 页面」或「压缩 PDF」处理后再拆分。",
  },
];

const faqItemsEn = [
  {
    q: "Does splitting create one file per page?",
    a: "Yes — every page becomes its own PDF, so you can use or share each page individually.",
  },
  {
    q: "Is splitting large files slow?",
    a: "Speed depends on file size and page count. Processing happens locally, so large files take a few seconds but stay much faster than uploading to a server.",
  },
  {
    q: "Does splitting reduce quality?",
    a: "No. Aixuno PDF (pdf.aixuno.com) splits losslessly — each output PDF keeps the original page's full content and quality.",
  },
  {
    q: "Can I split only certain pages?",
    a: "This tool splits every page one by one. To pick specific pages, use the Extract PDF Pages tool instead.",
  },
  {
    q: "Can I split encrypted PDFs?",
    a: "If the file has no open password (only an owner/permissions password), yes. If it has an open password, unlock it with the Unlock PDF tool first.",
  },
  {
    q: "What about very long documents?",
    a: "They work, but beyond ~300 pages splitting takes noticeably longer and creates many files. For huge documents, use Extract PDF Pages or Compress PDF first.",
  },
];

const faqItemsKo = [
  {
    q: "분할하면 페이지마다 파일이 하나씩 생기나요?",
    a: "네 — 모든 페이지가 각자의 PDF가 되어 페이지별로 사용하거나 공유할 수 있습니다.",
  },
  {
    q: "큰 파일은 분할이 느린가요?",
    a: "속도는 파일 크기와 페이지 수에 달렸습니다. 로컬 처리라 큰 파일도 몇 초 걸릴 뿐, 서버 업로드보다 훨씬 빠릅니다.",
  },
  {
    q: "분할하면 품질이 떨어지나요?",
    a: "아니요. Aixuno PDF(pdf.aixuno.com)의 분할은 무손실입니다 — 각 출력 PDF는 원본 페이지의 전체 내용과 품질을 그대로 유지합니다.",
  },
  {
    q: "일부 페이지만 나눌 수 있나요?",
    a: "이 도구는 모든 페이지를 하나씩 나눕니다. 특정 페이지만 고르려면 PDF 페이지 추출 도구를 사용하세요.",
  },
  {
    q: "암호화된 PDF도 분할되나요?",
    a: "열기 비밀번호가 없고(소유자/권한 비밀번호만 있는) 경우 가능합니다. 열기 비밀번호가 있다면 먼저 PDF 잠금 해제 도구로 푸세요.",
  },
  {
    q: "매우 긴 문서는요?",
    a: "동작하지만 약 300쪽을 넘으면 분할이 눈에 띄게 느려지고 파일이 많이 생깁니다. 거대 문서는 먼저 PDF 페이지 추출이나 PDF 압축을 사용하세요.",
  },
];


export default function SplitPDFPage() {
  const [files, setFiles] = useState<File[]>([]);
  const locale = useLocale();
  const isZh = locale === "zh";
  const L = {
    noFile: isZh ? "请先选择一个要拆分的 PDF 文件。" : "Select a PDF file to split first.",
    invalidPdf: (n: string) => (isZh ? `"${n}" 不是有效的 PDF 文件。` : `"${n}" is not a valid PDF file.`),
    analyzing: isZh ? "正在分析 PDF 文件..." : "Analyzing the PDF…",
    manyPages: (n: number) =>
      isZh ? `该文件共 ${n} 页，拆分时间较长，请耐心等待...` : `${n} pages — splitting will take a moment, please wait…`,
    splitting: isZh ? "正在拆分 PDF 文件..." : "Splitting the PDF…",
    splittingN: (cur: number, total: number) => (isZh ? `正在拆分第 ${cur}/${total} 页...` : `Splitting page ${cur}/${total}…`),
    pageFail: isZh ? "拆分失败，无法读取 PDF 页面。" : "Split failed: could not read PDF pages.",
    genResults: isZh ? "正在生成结果..." : "Building the output…",
    outName: (base: string, i: number) => (isZh ? `${base}-第${i}页.pdf` : `${base}-page-${i}.pdf`),
    fallback: isZh ? "拆分失败，请确保文件是有效的 PDF 格式且未被损坏。" : "Split failed. Make sure the file is a valid, undamaged PDF.",
    tipTitle: isZh ? "💡 使用提示" : "💡 Tips",
    tipBody: isZh
      ? "上传一个 PDF 文件，工具会自动将其每一页拆分为独立的 PDF 文件。如果文件页数较多，处理时间可能会稍长，请耐心等待。"
      : "Upload one PDF and every page becomes an independent PDF file. Large documents take a little longer, please wait.",
    processing: isZh ? "处理中..." : "Processing…",
    splitBtn: isZh ? "拆分 PDF" : "Split PDF",
  };
  const [isProcessing, setIsProcessing] = useState(false);
  const [results, setResults] = useState<
    { name: string; blob: Blob; size: number }[] | null
  >(null);
  const [progress, setProgress] = useState("");
  const [error, setError] = useState<string | null>(null);

  const handleFilesSelected = useCallback((newFiles: File[]) => {
    setFiles((prev) => [...prev, ...newFiles]);
    setError(null);
    setResults(null);
  }, []);

  const handleRemoveFile = useCallback((index: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  }, []);

  const handleClear = useCallback(() => {
    setFiles([]);
    setResults(null);
    setProgress("");
    setError(null);
  }, []);

  const handleSplit = useCallback(async () => {
    if (files.length === 0) {
      setError(L.noFile);
      return;
    }

    setIsProcessing(true);
    setError(null);

    try {
      const file = files[0];

      // 验证 PDF 文件头
      const header = await file.slice(0, 5).text();
      if (!header.includes("%PDF")) {
        throw new Error(L.invalidPdf(file.name));
      }

      setProgress(L.analyzing);
      const buffer = await file.arrayBuffer();

      // 页数预检：超上限时提示性能警告
      const pageCount = await getPDFPageCount(buffer);
      if (pageCount > MAX_PAGES_WARNING) {
        setProgress(L.manyPages(pageCount));
      }

      setProgress(L.splitting);
      const { pages } = await splitPDF(buffer, (cur, total) => {
        setProgress(L.splittingN(cur, total));
      });

      if (pages.length === 0) {
        throw new Error(L.pageFail);
      }

      setProgress(L.genResults);
      const baseName = file.name.replace(/\.pdf$/i, "");
      const resultFiles = pages.map((pageBytes, i) => {
        const blob = new Blob([pageBytes], { type: "application/pdf" });
        return {
          name: L.outName(baseName, i + 1),
          blob,
          size: blob.size,
        };
      });

      setResults(resultFiles);
      setProgress("");
    } catch (err: any) {
      console.error("Split failed:", err);
      setError(
        err.message || L.fallback
      );
    } finally {
      setIsProcessing(false);
      setProgress("");
    }
  }, [files]);

  return (
    <ToolLayout tool={tool} faqItems={isZh ? faqItemsZh : locale === "ko" ? faqItemsKo : faqItemsEn} relatedTools={relatedTools}>
      {!results ? (
        <div className="space-y-6">
          {/* 功能提示 */}
          <div className="rounded-xl bg-blue-50 border border-blue-100 p-4 text-sm text-blue-700">
            <p className="font-medium">{L.tipTitle}</p>
            <p className="mt-1 text-blue-600">{L.tipBody}</p>
          </div>

          <FileUpload
            onFilesSelected={handleFilesSelected}
            multiple={false}
            accept=".pdf"
            acceptDescription="PDF"
            maxFiles={1}
            maxSizeMB={50}
            files={files}
            onRemoveFile={handleRemoveFile}
            onClear={handleClear}
          />

          {/* 错误提示 */}
          {error && (
            <div className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3.5">
              <div className="flex-1">
                <p className="text-sm text-red-600">{error}</p>
              </div>
            </div>
          )}

          {/* 处理按钮 */}
          {files.length > 0 && (
            <div className="animate-slide-up">
              <button
                onClick={handleSplit}
                disabled={isProcessing}
                className="w-full rounded-xl bg-gradient-to-r from-purple-600 to-purple-700 px-6 py-3.5 text-base font-semibold text-white shadow-sm hover:from-purple-700 hover:to-purple-800 disabled:opacity-50 disabled:cursor-not-allowed transition-all active:scale-[0.99]"
              >
                {isProcessing ? (
                  <span className="flex items-center justify-center gap-2">
                    <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                    {progress || L.processing}
                  </span>
                ) : (
                  L.splitBtn
                )}
              </button>
            </div>
          )}
        </div>
      ) : (
        <ResultDownload results={results} onReset={handleClear} />
      )}
    </ToolLayout>
  );
}

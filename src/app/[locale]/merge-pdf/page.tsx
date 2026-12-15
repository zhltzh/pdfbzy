"use client";

import { useState, useCallback } from "react";
import { ToolLayout } from "@/components/tools/tool-layout";
import { FileUpload } from "@/components/tools/file-upload";
import { ResultDownload } from "@/components/tools/result-download";
import { getToolBySlug, availableTools } from "@/config/tools";
import { useLocale } from "next-intl";
import { mergePDFs } from "@/lib/pdf-client";

const tool = getToolBySlug("merge-pdf")!;
const relatedTools = availableTools.filter((t) =>
  ["split-pdf", "jpg-to-pdf", "delete-pages"].includes(t.id)
);

const faqItemsZh = [
  {
    q: "合并 PDF 支持多少个文件？",
    a: "单次最多支持合并 10 个 PDF 文件。如果你需要合并更多文件，可以分批进行合并操作。",
  },
  {
    q: "合并 PDF 时文件会泄露吗？",
    a: "完全不会。Aixuno PDF（pdf.aixuno.com）的所有文件处理都在你的浏览器本地完成，文件不会被上传到任何服务器，处理完成后文件只存在于你的设备上。",
  },
  {
    q: "合并后 PDF 质量会下降吗？",
    a: "不会下降。Aixuno PDF 使用专业的 pdf-lib 引擎处理文件，合并过程是无损的，输出文件的质量和原始文件完全一致。",
  },
  {
    q: "合并后的文件顺序是怎样的？",
    a: "文件按照你上传的顺序合并。先上传的文件会在前面，后上传的在后。如果需要调整顺序，请先清除全部文件后重新按顺序上传。",
  },
  {
    q: "支持合并加密的 PDF 文件吗？",
    a: "不支持。带有打开密码的加密 PDF 无法直接合并，请先使用「解密 PDF」工具移除密码保护后再合并。",
  },
];

const faqItemsEn = [
  {
    q: "How many PDFs can I merge at once?",
    a: "Up to 10 PDFs per run. Need more? Merge them in batches.",
  },
  {
    q: "Could my files leak during merging?",
    a: "No. Aixuno PDF (pdf.aixuno.com) runs everything locally in your browser — nothing is uploaded to any server, and after processing your files exist only on your device.",
  },
  {
    q: "Does merging reduce PDF quality?",
    a: "No. Aixuno PDF uses the professional pdf-lib engine and merging is lossless — the output matches the originals exactly.",
  },
  {
    q: "In what order are files merged?",
    a: "Files merge in upload order: the first upload comes first. To change the order, clear the list and upload again in the order you want.",
  },
  {
    q: "Can I merge password-protected PDFs?",
    a: "No. PDFs with an open password cannot be merged directly — remove the password with the Unlock PDF tool first.",
  },
];

const faqItemsKo = [
  {
    q: "한 번에 몇 개의 PDF를 병합할 수 있나요?",
    a: "한 번에 최대 10개까지 가능합니다. 더 필요하면 나누어 여러 번 병합하세요.",
  },
  {
    q: "병합 중에 파일이 유출될 수 있나요?",
    a: "아니요. Aixuno PDF(pdf.aixuno.com)는 모든 처리를 브라우저에서 로컬로 실행하며 어느 서버로도 업로드되지 않습니다. 처리 후 파일은 오직 내 기기에만 존재합니다.",
  },
  {
    q: "병합하면 PDF 품질이 떨어지나요?",
    a: "떨어지지 않습니다. Aixuno PDF는 전문 pdf-lib 엔진을 사용하며 병합은 무손실입니다 — 출력물은 원본과 완전히 일치합니다.",
  },
  {
    q: "파일은 어떤 순서로 병합되나요?",
    a: "업로드한 순서대로 병합됩니다. 먼저 올린 파일이 앞에 옵니다. 순서를 바꾸려면 목록을 비우고 원하는 순서로 다시 업로드하세요.",
  },
  {
    q: "암호가 걸린 PDF도 병합되나요?",
    a: "안 됩니다. 열기 비밀번호가 있는 PDF는 직접 병합할 수 없습니다 — 먼저 PDF 잠금 해제 도구로 비밀번호를 제거하세요.",
  },
];


export default function MergePDFPage() {
  const [files, setFiles] = useState<File[]>([]);
  const locale = useLocale();
  const isZh = locale === "zh";
  const L = {
    needTwo: isZh ? "请至少选择 2 个 PDF 文件进行合并。" : "Select at least 2 PDF files to merge.",
    reading: isZh ? "正在读取文件..." : "Reading files…",
    readingN: (i: number, n: number) => (isZh ? `正在读取文件 ${i}/${n}...` : `Reading file ${i}/${n}…`),
    merging: isZh ? "正在合并 PDF 文件..." : "Merging PDFs…",
    invalidPdf: (n: string) => (isZh ? `"${n}" 不是有效的 PDF 文件。` : `"${n}" is not a valid PDF file.`),
    emptyOut: isZh ? "合并后的文件为空，请重试。" : "The merged file is empty. Please retry.",
    fallback: isZh ? "合并失败，请确保所有文件都是有效的 PDF 格式。" : "Merge failed. Make sure every file is a valid PDF.",
    outName: isZh ? "合并文档.pdf" : "merged.pdf",
    tipTitle: isZh ? "💡 使用提示" : "💡 Tips",
    tipBody: isZh
      ? "将多个 PDF 文件拖拽到下方区域，或点击选择文件，然后点击“合并”按钮即可。合并后文件按上传顺序排列。最少需要 2 个文件。"
      : "Drag PDFs into the area below or click to choose files, then hit Merge. Files are merged in upload order. You need at least 2 files.",
    needTwoRich: isZh ? "请至少上传 <strong>2 个</strong> PDF 文件才能合并" : "Upload at least <strong>2</strong> PDF files to merge",
    currentN: (n: number) => (isZh ? `（当前 ${n} 个）` : `(currently ${n})`),
    processing: isZh ? "处理中..." : "Processing…",
    mergeN: (n: number) => (isZh ? `合并 ${n} 个 PDF 文件` : `Merge ${n} PDF files`),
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

  const handleMerge = useCallback(async () => {
    if (files.length < 2) {
      setError(L.needTwo);
      return;
    }

    setIsProcessing(true);
    setError(null);
    setProgress(L.reading);

    try {
      // 验证每个文件是否为有效 PDF
      for (const file of files) {
        const header = await file.slice(0, 5).text();
        if (!header.includes("%PDF")) {
          throw new Error(L.invalidPdf(file.name));
        }
      }

      setProgress(L.merging);
      // 串行读取，避免一次性把所有大文件读入内存（10×50MB 峰值）
      const buffers: ArrayBuffer[] = [];
      for (let i = 0; i < files.length; i++) {
        setProgress(L.readingN(i + 1, files.length));
        buffers.push(await files[i].arrayBuffer());
      }
      setProgress(L.merging);
      const mergedBytes = await mergePDFs(buffers);

      const blob = new Blob([mergedBytes], { type: "application/pdf" });

      // 验证结果
      if (blob.size === 0) {
        throw new Error(L.emptyOut);
      }

      setResults([
        {
          name: "merged-output.pdf",
          blob,
          size: blob.size,
        },
      ]);
      setProgress("");
    } catch (err: any) {
      console.error("Merge failed:", err);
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
            multiple={true}
            accept=".pdf"
            acceptDescription="PDF"
            maxFiles={10}
            maxSizeMB={50}
            files={files}
            onRemoveFile={handleRemoveFile}
            onClear={handleClear}
          />

          {/* 自定义错误 */}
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
              {files.length < 2 ? (
                <div className="rounded-xl bg-amber-50 border border-amber-100 px-5 py-4 text-sm text-amber-700">
                  {L.needTwoRich}
                  {L.currentN(files.length)}
                </div>
              ) : (
                <button
                  onClick={handleMerge}
                  disabled={isProcessing}
                  className="w-full rounded-xl bg-gradient-to-r from-blue-600 to-blue-700 px-6 py-3.5 text-base font-semibold text-white shadow-sm hover:from-blue-700 hover:to-blue-800 disabled:opacity-50 disabled:cursor-not-allowed transition-all active:scale-[0.99]"
                >
                  {isProcessing ? (
                    <span className="flex items-center justify-center gap-2">
                      <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                      {progress || L.processing}
                    </span>
                  ) : (
                    L.mergeN(files.length)
                  )}
                </button>
              )}
            </div>
          )}
        </div>
      ) : (
        <ResultDownload results={results} onReset={handleClear} />
      )}
    </ToolLayout>
  );
}

"use client";

import { useState, useCallback, useRef } from "react";
import { friendlyError } from "@/lib/utils";
import { ToolLayout } from "@/components/tools/tool-layout";
import { FileUpload } from "@/components/tools/file-upload";
import { PageSelector } from "@/components/tools/page-selector";
import { ResultDownload } from "@/components/tools/result-download";
import { getToolBySlug } from "@/config/tools";
import { useLocale } from "next-intl";
import { extractPDFPages, getPDFPageCount } from "@/lib/pdf-client";
import { FileOutput, Info } from "lucide-react";

const tool = getToolBySlug("extract-pages")!;

export default function ExtractPagesPage() {
  const locale = useLocale();
  const isZh = locale === "zh";
  const L = {
    readFail: isZh ? "无法读取 PDF 文件，请确认文件格式是否正确。" : "Could not read the PDF. Please check the file format.",
    noFile: isZh ? "请先选择一个 PDF 文件。" : "Select a PDF file first.",
    noPages: isZh ? "请选择要提取的页面。" : "Select the pages to extract.",
    invalidPdf: (n: string) => (isZh ? `"${n}" 不是有效的 PDF 文件。` : `"${n}" is not a valid PDF file.`),
    extracting: isZh ? "正在提取页面..." : "Extracting pages…",
    emptyOut: isZh ? "处理后的文件为空，请重试。" : "The output file is empty. Please retry.",
    outName: (base: string, n: number) =>
      isZh ? `${base}-提取${n}页.pdf` : `${base}-extracted-${n}p.pdf`,
    fallback: isZh ? "提取失败，请确保文件是有效的 PDF 格式。" : "Extraction failed. Make sure the file is a valid PDF.",
    tip: isZh
      ? "此工具需要按页精确选择，一次处理一个文件。如需批量处理，可先用「合并 PDF」整合后再操作。"
      : "This tool works on one file at a time because pages are picked individually. To process in bulk, merge files with Merge PDF first.",
    selectLabel: isZh ? "选择要提取的页面" : "Select pages to extract",
    processing: isZh ? "处理中..." : "Processing…",
    placeholder: isZh ? "请选择要提取的页面" : "Select pages to extract",
    extractN: (n: number) => (isZh ? `提取选中的 ${n} 页` : `Extract ${n} selected page${n > 1 ? "s" : ""}`),
  };
  const [files, setFiles] = useState<File[]>([]);
  const [totalPages, setTotalPages] = useState(0);
  const [selectedPages, setSelectedPages] = useState<Set<number>>(new Set());
  const [isProcessing, setIsProcessing] = useState(false);
  const [results, setResults] = useState<
    { name: string; blob: Blob; size: number }[] | null
  >(null);
  const [progress, setProgress] = useState("");
  const [error, setError] = useState<string | null>(null);
  // 分析请求序号：防止旧文件的分析结果后到覆盖新状态
  const analysisTokenRef = useRef(0);

  const handleFilesSelected = useCallback(
    async (newFiles: File[]) => {
      setFiles((prev) => [...prev, ...newFiles]);
      setError(null);
      setResults(null);
      if (newFiles.length > 0) {
        const token = ++analysisTokenRef.current;
        try {
          const buffer = await newFiles[0].arrayBuffer();
          const count = await getPDFPageCount(buffer);
          if (token !== analysisTokenRef.current) return; // 已被新请求/移除取代
          setTotalPages(count);
          setSelectedPages(new Set());
        } catch {
          if (token !== analysisTokenRef.current) return;
          setError(L.readFail);
        }
      }
    },
    []
  );

  const handleRemoveFile = useCallback(
    (index: number) => {
      analysisTokenRef.current++;
      setFiles((prev) => prev.filter((_, i) => i !== index));
      if (files.length <= 1) {
        setTotalPages(0);
        setSelectedPages(new Set());
      }
    },
    [files.length]
  );

  const handleClear = useCallback(() => {
    analysisTokenRef.current++;
    setFiles([]);
    setTotalPages(0);
    setSelectedPages(new Set());
    setResults(null);
    setProgress("");
    setError(null);
  }, []);

  const handleExtract = useCallback(async () => {
    if (files.length === 0) {
      setError(L.noFile);
      return;
    }
    if (selectedPages.size === 0) {
      setError(L.noPages);
      return;
    }

    setIsProcessing(true);
    setError(null);

    try {
      const file = files[0];
      const header = await file.slice(0, 5).text();
      if (!header.includes("%PDF")) {
        throw new Error(L.invalidPdf(file.name));
      }

      setProgress(L.extracting);
      const buffer = await file.arrayBuffer();
      const pageNumbers = Array.from(selectedPages).sort((a, b) => a - b);
      const resultBytes = await extractPDFPages(buffer, pageNumbers);

      const blob = new Blob([resultBytes], { type: "application/pdf" });
      if (blob.size === 0) {
        throw new Error(L.emptyOut);
      }

      const baseName = file.name.replace(/\.pdf$/i, "");
      setResults([
        {
          name: L.outName(baseName, pageNumbers.length),
          blob,
          size: blob.size,
        },
      ]);
      setProgress("");
    } catch (err: any) {
      console.error("Extract pages failed:", err);
      setError(friendlyError(err, L.fallback));
    } finally {
      setIsProcessing(false);
      setProgress("");
    }
  }, [files, selectedPages]);

  return (
    <ToolLayout tool={tool}>
      {!results ? (
        <div className="space-y-6">
          <div className="flex items-start gap-2 rounded-xl border border-blue-100 bg-blue-50/60 px-4 py-3 text-sm text-blue-700">
            <Info className="mt-0.5 h-4 w-4 flex-shrink-0" />
            <p>
              {L.tip}
            </p>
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

          {error && (
            <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3">
              <p className="text-sm text-red-600">{error}</p>
            </div>
          )}

          {files.length > 0 && totalPages > 0 && (
            <div className="animate-slide-up space-y-4">
              <div className="rounded-2xl border bg-white p-5">
                <PageSelector
                  totalPages={totalPages}
                  selectedPages={selectedPages}
                  onSelectionChange={setSelectedPages}
                  label={L.selectLabel}
                />
              </div>

              <button
                onClick={handleExtract}
                disabled={isProcessing || selectedPages.size === 0}
                className="w-full rounded-xl bg-gradient-to-r from-cyan-500 to-cyan-600 px-6 py-3.5 text-base font-semibold text-white shadow-sm hover:from-cyan-600 hover:to-cyan-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all active:scale-[0.99]"
              >
                {isProcessing ? (
                  <span className="flex items-center justify-center gap-2">
                    <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                    {progress || L.processing}
                  </span>
                ) : selectedPages.size === 0 ? (
                  L.placeholder
                ) : (
                  <span className="flex items-center justify-center gap-2">
                    <FileOutput className="h-4 w-4" />
                    {L.extractN(selectedPages.size)}
                  </span>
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

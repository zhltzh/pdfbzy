"use client";

import { useState, useCallback, useRef, useEffect } from "react";
import { ToolLayout } from "@/components/tools/tool-layout";
import { FileUpload } from "@/components/tools/file-upload";
import { ResultDownload } from "@/components/tools/result-download";
import { getToolBySlug } from "@/config/tools";
import { useLocale } from "next-intl";
import { pdfToImages } from "@/lib/pdf-client";
import { friendlyError } from "@/lib/utils";
import { XCircle } from "lucide-react";

const tool = getToolBySlug("pdf-to-jpg")!;

const MAX_FILES = 10;

export default function PDFToJPGPage() {
  const locale = useLocale();
  const isZh = locale === "zh";
  const L = {
    noFile: isZh ? "请先选择要转换的 PDF 文件。" : "Select a PDF file to convert first.",
    reading: (n: string) => (isZh ? `正在读取 ${n}...` : `Reading ${n}…`),
    rendering: (cur: number, total: number) =>
      isZh ? `正在渲染第 ${cur}/${total} 页...` : `Rendering page ${cur}/${total}…`,
    none: isZh ? "未能生成任何图片。" : "No images were generated.",
    fallback: isZh ? "转换失败，请确保文件是有效的 PDF 且未被加密。" : "Conversion failed. Make sure the PDF is valid and not password-protected.",
    quality: isZh ? "图片清晰度" : "Image quality",
    qStandard: isZh ? "标准" : "Standard",
    qHD: isZh ? "高清（推荐）" : "HD (recommended)",
    qUltra: isZh ? "超清" : "Ultra",
    qualityNote: isZh
      ? `清晰度越高图片越大，渲染时间越长。每个 PDF 的每一页会生成一张 JPG。`
      : `Higher quality means bigger images and slower rendering. Each PDF page becomes one JPG file.`,
    processing: isZh ? "处理中..." : "Processing…",
    convertN: (n: number) => (isZh ? `转换 ${n} 个 PDF 为 JPG` : `Convert ${n} PDF${n > 1 ? "s" : ""} to JPG`),
    convertOne: isZh ? `转换为 JPG 图片` : `Convert to JPG images`,
    cancel: isZh ? "取消转换" : "Cancel",
    tipTitle: isZh ? "💡 使用提示" : "💡 Tips",
    tipBody: isZh
      ? `可一次添加最多 ${MAX_FILES} 个 PDF，每个 PDF 的每一页转换为一张 JPG，全部在浏览器本地完成，文件不会上传到服务器。`
      : `Add up to 10 PDFs at once. Every page becomes a JPG image, rendered locally in your browser — nothing is uploaded.`,
  };
  const [files, setFiles] = useState<File[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [results, setResults] = useState<{ name: string; blob: Blob; size: number }[] | null>(null);
  const [progress, setProgress] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [scale, setScale] = useState(1.5);
  const abortRef = useRef<AbortController | null>(null);
  const actionRef = useRef<HTMLDivElement>(null);
  const prevCount = useRef(0);

  const handleFilesSelected = useCallback((newFiles: File[]) => {
    setFiles((prev) => {
      const merged = [...prev, ...newFiles.filter(
        (f) => !prev.some((p) => p.name === f.name && p.size === f.size)
      )];
      return merged.slice(0, MAX_FILES);
    });
    setError(null);
    setResults(null);
  }, []);

  const removeFile = useCallback((index: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  }, []);

  const handleClear = useCallback(() => {
    abortRef.current?.abort();
    abortRef.current = null;
    setFiles([]);
    setResults(null);
    setProgress("");
    setError(null);
  }, []);

  const handleCancel = useCallback(() => {
    abortRef.current?.abort();
  }, []);

  // 选完文件后把操作区滚进视野，避免按钮落在第二屏
  useEffect(() => {
    if (files.length > prevCount.current && files.length > 0) {
      actionRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    }
    prevCount.current = files.length;
  }, [files.length]);

  const runConvert = useCallback(async (targetFiles: File[], append = false) => {
    if (targetFiles.length === 0) {
      setError(L.noFile);
      return;
    }

    setIsProcessing(true);
    setError(null);
    abortRef.current = new AbortController();

    try {
      const converted: { name: string; blob: Blob; size: number }[] = [];

      for (let fi = 0; fi < targetFiles.length; fi++) {
        const file = targetFiles[fi];
        const prefix = targetFiles.length > 1 ? `[${fi + 1}/${targetFiles.length}] ` : "";
        setProgress(`${prefix}${L.reading(file.name)}`);

        const buf = await file.arrayBuffer();
        const { images, totalPages } = await pdfToImages(
          buf,
          "jpeg",
          scale,
          (cur, total) => {
            setProgress(`${prefix}${L.rendering(cur, total)}`);
          },
          abortRef.current.signal
        );

        const baseName = file.name.replace(/\.pdf$/i, "");
        const padLen = String(totalPages).length;
        for (const img of images) {
          converted.push({
            name: `${baseName}-page-${String(img.pageNumber).padStart(padLen, "0")}.jpg`,
            blob: img.blob,
            size: img.blob.size,
          });
        }
      }

      if (converted.length === 0) throw new Error(L.none);
      setResults((prev) => (append && prev ? [...prev, ...converted] : converted));
      setProgress("");
    } catch (err: any) {
      console.error("Convert failed:", err);
      const msg = err?.message || "";
      if (msg.includes("取消") || msg.includes("cancel")) {
        setProgress("");
      } else {
        setError(friendlyError(err, L.fallback));
      }
    } finally {
      setIsProcessing(false);
      setProgress("");
      abortRef.current = null;
    }
  }, [scale]);

  const handleConvert = useCallback(() => runConvert(files), [runConvert, files]);

  /** 从结果页拖入新文件：直接开始转换，结果追加到现有列表 */
  const handleDropAndRun = useCallback(
    (dropped: File[]) => {
      if (isProcessing) return;
      const next = dropped.slice(0, MAX_FILES);
      if (next.length === 0) return;
      setFiles(next);
      setError(null);
      void runConvert(next, true);
    },
    [isProcessing, runConvert]
  );

  return (
    <ToolLayout tool={tool}>
      {!results ? (
        <div className="space-y-4">
          <FileUpload
            onFilesSelected={handleFilesSelected}
            multiple
            accept=".pdf"
            acceptDescription="PDF"
            maxFiles={MAX_FILES}
            maxSizeMB={50}
            files={files}
            onRemoveFile={removeFile}
            onClear={handleClear}
          />

          {error && (
            <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3">
              <p className="text-sm text-red-600">{error}</p>
            </div>
          )}

          {files.length > 0 && (
            <div ref={actionRef} className="space-y-3 rounded-2xl border bg-white p-5 animate-slide-up">
              <div>
                <p className="mb-1.5 text-sm font-medium text-gray-700">{L.quality}</p>
                <div className="flex flex-wrap gap-2">
                  {[
                    { v: 1, label: L.qStandard },
                    { v: 1.5, label: L.qHD },
                    { v: 2, label: L.qUltra },
                  ].map((opt) => (
                    <button
                      key={opt.v}
                      onClick={() => setScale(opt.v)}
                      className={`px-3 py-1.5 rounded-lg text-sm border transition-all ${
                        scale === opt.v
                          ? "border-green-500 bg-green-50 text-green-700 font-medium"
                          : "border-gray-200 text-gray-600 hover:border-green-300"
                      }`}
                    >
                      {opt.label}
                      {opt.v > 1 && ` (${opt.v}x)`}
                    </button>
                  ))}
                </div>
                <p className="mt-2 text-xs text-gray-400">
                  {L.qualityNote}</p>
              </div>

              <button
                onClick={handleConvert}
                disabled={isProcessing}
                className="w-full rounded-xl bg-gradient-to-r from-green-500 to-green-600 px-6 py-3.5 text-base font-semibold text-white shadow-sm hover:from-green-600 hover:to-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all active:scale-[0.99]"
              >
                {isProcessing ? (
                  <span className="flex items-center justify-center gap-2">
                    <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                    {progress || L.processing}
                  </span>
                ) : (
                  files.length > 1 ? L.convertN(files.length) : L.convertOne
                )}
              </button>

              {isProcessing && (
                <button
                  onClick={handleCancel}
                  className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl border border-gray-200 px-6 py-3 text-sm font-medium text-gray-600 hover:bg-gray-50 hover:text-red-500 transition-all"
                >
                  <XCircle className="h-4 w-4" />
                  {L.cancel}
                </button>
              )}
            </div>
          )}

          <div className="rounded-xl bg-green-50 border border-green-100 p-4 text-sm text-green-700">
            <p className="font-medium">{L.tipTitle}</p>
            <p className="mt-1 text-green-600">
              {L.tipBody}</p>
          </div>
        </div>
      ) : (
        <ResultDownload
          results={results}
          onReset={handleClear}
          onDropAndRun={handleDropAndRun}
          error={error}
          busy={isProcessing}
          accept=".pdf"
        />
      )}
    </ToolLayout>
  );
}

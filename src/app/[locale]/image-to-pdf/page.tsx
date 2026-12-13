"use client";

import { useState, useCallback } from "react";
import { friendlyError } from "@/lib/utils";
import { ToolLayout } from "@/components/tools/tool-layout";
import { FileUpload } from "@/components/tools/file-upload";
import { ResultDownload } from "@/components/tools/result-download";
import { getToolBySlug } from "@/config/tools";
import { imagesToPDF } from "@/lib/pdf-client";
import { useLocale } from "next-intl";

const tool = getToolBySlug("image-to-pdf")!;

export default function ImageToPDFPage() {
  const locale = useLocale();
  const isZh = locale === "zh";
  const L = {
    noFile: isZh ? "请先选择要转换的图片。" : "Select images to convert first.",
    reading: isZh ? "正在读取图片..." : "Reading images…",
    badFormat: (n: string) =>
      isZh
        ? `"${n}" 不是支持的图片格式（支持 JPG、PNG、WebP、BMP、GIF）。`
        : `"${n}" is not a supported image format (accepted: JPG, PNG, WebP, BMP, GIF).`,
    converting: (n: number) => (isZh ? `正在将 ${n} 张图片转换为 PDF...` : `Converting ${n} image${n > 1 ? "s" : ""} to PDF…`),
    emptyPdf: isZh ? "生成的 PDF 为空，请重试。" : "The generated PDF is empty. Please retry.",
    fallback: isZh ? "转换失败，请确保文件是有效的图片且未被损坏。" : "Conversion failed. Make sure the file is a valid, undamaged image.",
    tipTitle: isZh ? "💡 使用提示" : "💡 Tips",
    tipBody: isZh
      ? "支持 JPG、PNG、WebP、BMP、GIF 图片转换为 PDF，每张图片一页。你可以混合上传不同格式，本工具会自动识别并转换。"
      : "Turn JPG, PNG, WebP, BMP or GIF images into a PDF — one page per image. Mix formats freely; the tool detects each one automatically.",
    preview: (n: number) => (isZh ? `图片预览（${n} 张）` : `Image preview (${n})`),
    altImg: isZh ? "图片" : "Image",
    processing: isZh ? "处理中..." : "Processing…",
    convert: (n: number) => (isZh ? `将 ${n} 张图片转换为 PDF` : `Convert ${n} image${n > 1 ? "s" : ""} to PDF`),
  };
  const [files, setFiles] = useState<File[]>([]);
  const [previews, setPreviews] = useState<string[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [results, setResults] = useState<{ name: string; blob: Blob; size: number }[] | null>(null);
  const [progress, setProgress] = useState("");
  const [error, setError] = useState<string | null>(null);

  const handleFilesSelected = useCallback((newFiles: File[]) => {
    setFiles((prev) => [...prev, ...newFiles]);
    setError(null);
    setResults(null);
  }, []);

  const handleRemoveFile = useCallback((index: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
    setPreviews((prev) => {
      const url = prev[index];
      if (url) URL.revokeObjectURL(url);
      return prev.filter((_, i) => i !== index);
    });
  }, []);

  const handleClear = useCallback(() => {
    setFiles([]);
    setResults(null);
    setProgress("");
    setError(null);
  }, []);

  const handleConvert = useCallback(async () => {
    if (files.length === 0) {
      setError(L.noFile);
      return;
    }

    setIsProcessing(true);
    setError(null);

    try {
      setProgress(L.reading);
      const imageBuffers = await Promise.all(
        files.map(async (f) => {
          const ext = f.name.split(".").pop()?.toLowerCase() || "";
          const supported: ("jpg" | "jpeg" | "png" | "webp" | "bmp" | "gif")[] = [
            "jpg", "jpeg", "png", "webp", "bmp", "gif",
          ];
          if (!supported.includes(ext as any)) {
            throw new Error(L.badFormat(f.name));
          }
          return { buffer: await f.arrayBuffer(), type: ext as any };
        })
      );

      setProgress(L.converting(files.length));
      const pdfBytes = await imagesToPDF(imageBuffers);

      const blob = new Blob([pdfBytes], { type: "application/pdf" });
      if (blob.size === 0) {
        throw new Error(L.emptyPdf);
      }

      const resultName =
        files.length === 1 ? files[0].name.replace(/\.(jpg|jpeg|png|webp|bmp|gif)$/i, ".pdf") : "merged-images.pdf";

      setResults([{ name: resultName, blob, size: blob.size }]);
      setProgress("");
    } catch (err: any) {
      console.error("Convert failed:", err);
      setError(friendlyError(err, L.fallback));
    } finally {
      setIsProcessing(false);
      setProgress("");
    }
  }, [files]);

  const handleFilesWithPreview = useCallback(
    (newFiles: File[]) => {
      handleFilesSelected(newFiles);
      const urls = newFiles.map((f) => URL.createObjectURL(f));
      setPreviews((prev) => [...prev, ...urls]);
    },
    [handleFilesSelected]
  );

  return (
    <ToolLayout tool={tool}>
      {!results ? (
        <div className="space-y-6">
          <div className="rounded-xl bg-amber-50 border border-amber-100 p-4 text-sm text-amber-700">
            <p className="font-medium">{L.tipTitle}</p>
            <p className="mt-1 text-amber-600">
              {L.tipBody}
            </p>
          </div>

          <FileUpload
            onFilesSelected={handleFilesWithPreview}
            multiple={true}
            accept=".jpg,.jpeg,.png,.webp,.bmp,.gif"
            acceptDescription="JPG、PNG、WebP、BMP、GIF"
            maxFiles={20}
            maxSizeMB={30}
            files={files}
            onRemoveFile={handleRemoveFile}
            onClear={() => {
              handleClear();
              previews.forEach((u) => URL.revokeObjectURL(u));
              setPreviews([]);
            }}
          />

          {previews.length > 0 && (
            <div className="rounded-2xl border bg-white p-4">
              <p className="mb-3 text-sm font-medium text-gray-700">
                {L.preview(previews.length)}
              </p>
              <div className="flex gap-3 overflow-x-auto pb-2">
                {previews.map((url, i) => (
                  <div
                    key={i}
                    className="flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border bg-gray-50"
                  >
                    <img
                      src={url}
                      alt={`${L.altImg} ${i + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {error && (
            <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3">
              <p className="text-sm text-red-600">{error}</p>
            </div>
          )}

          {files.length > 0 && (
            <button
              onClick={handleConvert}
              disabled={isProcessing}
              className="w-full rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 px-6 py-3.5 text-base font-semibold text-white shadow-sm hover:from-amber-600 hover:to-amber-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all active:scale-[0.99]"
            >
              {isProcessing ? (
                <span className="flex items-center justify-center gap-2">
                  <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                  {progress || L.processing}
                </span>
              ) : (
                L.convert(files.length)
              )}
            </button>
          )}
        </div>
      ) : (
        <ResultDownload results={results} onReset={handleClear} />
      )}
    </ToolLayout>
  );
}

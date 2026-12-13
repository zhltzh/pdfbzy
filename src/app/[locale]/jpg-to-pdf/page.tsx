"use client";

import { useState, useCallback } from "react";
import { friendlyError } from "@/lib/utils";
import { ToolLayout } from "@/components/tools/tool-layout";
import { FileUpload } from "@/components/tools/file-upload";
import { ResultDownload } from "@/components/tools/result-download";
import { getToolBySlug, availableTools } from "@/config/tools";
import { useLocale } from "next-intl";
import { imagesToPDF } from "@/lib/pdf-client";

const tool = getToolBySlug("jpg-to-pdf")!;
const relatedTools = availableTools.filter((t) =>
  ["png-to-pdf", "pdf-to-jpg", "image-to-pdf"].includes(t.id)
);

const faqItemsZh = [
  {
    q: "支持哪些图片格式？",
    a: "支持 JPG（JPEG）和 PNG 两种常见图片格式。如果你有 HEIC、BMP 等其他格式，建议先转换为 JPG 或 PNG。",
  },
  {
    q: "多张图片合并时顺序是怎样的？",
    a: "图片按照你上传的顺序排列，先上传的在前，后上传的在后。上传后可以移除文件重新调整顺序。每张图片会成为 PDF 中的一页。",
  },
  {
    q: "图片质量会压缩吗？",
    a: "不会。转换过程中图片保持原始分辨率和质量，不会进行任何压缩或降质处理。输出的 PDF 文件大小基本等于所有图片大小之和。",
  },
  {
    q: "支持多少张图片？",
    a: "单次最多支持上传 20 张图片。如果你需要转换更多图片，可以分批进行，然后将生成的多个 PDF 用「合并 PDF」工具合并。",
  },
  {
    q: "图片方向不对怎么办？",
    a: "如果图片方向不正确，建议先在图片查看软件中旋转到正确方向，然后再上传转换。你也可以使用 PDF 编辑工具在转换后调整页面方向。",
  },
  {
    q: "转换后的 PDF 文件太大怎么办？",
    a: "如果图片文件较大，生成的 PDF 也会较大。建议在上传前压缩图片尺寸，或使用我们的「压缩 PDF」工具来减小文件体积。",
  },
];

const faqItemsEn = [
  {
    q: "Which image formats are supported?",
    a: "JPG (JPEG) and PNG. For HEIC, BMP and other formats, convert to JPG or PNG first.",
  },
  {
    q: "In what order do images merge?",
    a: "Upload order — the first upload becomes the first page. Remove files and re-upload to change the order.",
  },
  {
    q: "Are images compressed?",
    a: "No. Images keep their original resolution and quality. The output PDF is roughly the sum of the image sizes.",
  },
  {
    q: "How many images can I convert?",
    a: "Up to 20 per run. Convert in batches and merge the resulting PDFs with Merge PDF.",
  },
  {
    q: "What if an image is rotated wrong?",
    a: "Fix the orientation in your photo viewer before uploading, or adjust the page direction with a PDF editor afterwards.",
  },
  {
    q: "The output PDF is too big — what now?",
    a: "Large images make large PDFs. Resize images before uploading, or shrink the result with Compress PDF.",
  },
];

const faqItemsKo = [
  {
    q: "어떤 이미지 형식을 지원하나요?",
    a: "JPG(JPEG)와 PNG입니다. HEIC, BMP 등은 먼저 JPG나 PNG로 변환해 주세요.",
  },
  {
    q: "이미지는 어떤 순서로 합쳐지나요?",
    a: "업로드 순서대로 — 먼저 올린 이미지가 첫 페이지가 됩니다. 순서를 바꾸려면 파일을 지우고 다시 업로드하세요.",
  },
  {
    q: "이미지가 압축되나요?",
    a: "아니요. 이미지는 원래 해상도와 품질을 유지합니다. 출력 PDF 크기는 이미지 크기의 합과 비슷합니다.",
  },
  {
    q: "몇 장까지 변환할 수 있나요?",
    a: "한 번에 최대 20장입니다. 더 필요하면 나누어 변환한 뒤 PDF 병합으로 합치세요.",
  },
  {
    q: "이미지 방향이 틀리면 어떻게 하나요?",
    a: "업로드 전에 사진 뷰어에서 방향을 고치거나, 나중에 PDF 편집기로 페이지 방향을 조정하세요.",
  },
  {
    q: "출력 PDF가 너무 큰데요?",
    a: "이미지가 크면 PDF도 커집니다. 업로드 전에 이미지 크기를 줄이거나, 결과물을 PDF 압축으로 줄이세요.",
  },
];


export default function JPGToPDFPage() {
  const [files, setFiles] = useState<File[]>([]);
  const locale = useLocale();
  const isZh = locale === "zh";
  const L = {
    noFile: isZh ? "请先选择要转换的图片。" : "Select images to convert first.",
    reading: isZh ? "正在读取图片..." : "Reading images…",
    badFormat: (n: string) =>
      isZh
        ? `"${n}" 不是支持的图片格式（仅支持 JPG 和 PNG）。`
        : `"${n}" is not a supported image format (JPG and PNG only).`,
    converting: (n: number) => (isZh ? `正在将 ${n} 张图片转换为 PDF...` : `Converting ${n} image${n > 1 ? "s" : ""} to PDF…`),
    emptyPdf: isZh ? "生成的 PDF 为空，请重试。" : "The generated PDF is empty. Please retry.",
    fallback: isZh ? "转换失败，请确保文件是有效的图片格式且未被损坏。" : "Conversion failed. Make sure the file is a valid, undamaged image.",
    tipTitle: isZh ? "💡 使用提示" : "💡 Tips",
    tipBody: isZh
      ? "支持 JPG 和 PNG 格式的图片，每张图片会转换为 PDF 中的一页。你可以上传多张图片合并为一个 PDF 文件。"
      : "Accepts JPG and PNG images — each image becomes one page of the PDF. Upload several to combine them into a single file.",
    preview: (n: number) => (isZh ? `图片预览（${n} 张）` : `Image preview (${n})`),
    altImg: isZh ? "图片" : "Image",
    processing: isZh ? "处理中..." : "Processing…",
    convert: (n: number) => (isZh ? `将 ${n} 张图片转换为 PDF` : `Convert ${n} image${n > 1 ? "s" : ""} to PDF`),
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
          if (!["jpg", "jpeg", "png"].includes(ext)) {
            throw new Error(L.badFormat(f.name));
          }
          const type = (ext === "png" ? "png" : "jpg") as "jpg" | "png";
          return { buffer: await f.arrayBuffer(), type };
        })
      );

      setProgress(L.converting(files.length));
      const pdfBytes = await imagesToPDF(imageBuffers);

      const blob = new Blob([pdfBytes], { type: "application/pdf" });
      if (blob.size === 0) {
        throw new Error(L.emptyPdf);
      }

      const resultName =
        files.length === 1
          ? files[0].name.replace(/\.(jpg|jpeg|png)$/i, ".pdf")
          : "merged-images.pdf";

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

  // 图片预览
  const [previews, setPreviews] = useState<string[]>([]);
  const handleFilesWithPreview = useCallback(
    (newFiles: File[]) => {
      handleFilesSelected(newFiles);
      // 生成预览 URL 并追加，保留已存在预览
      const urls = newFiles.map((f) => URL.createObjectURL(f));
      setPreviews((prev) => [...prev, ...urls]);
    },
    [handleFilesSelected]
  );

  const handleRemoveFileWithPreview = useCallback(
    (index: number) => {
      setFiles((prev) => prev.filter((_, i) => i !== index));
      setPreviews((prev) => {
        const url = prev[index];
        if (url) URL.revokeObjectURL(url);
        return prev.filter((_, i) => i !== index);
      });
    },
    []
  );

  return (
    <ToolLayout tool={tool} faqItems={isZh ? faqItemsZh : locale === "ko" ? faqItemsKo : faqItemsEn} relatedTools={relatedTools}>
      {!results ? (
        <div className="space-y-6">
          {/* 功能提示 */}
          <div className="rounded-xl bg-blue-50 border border-blue-100 p-4 text-sm text-blue-700">
            <p className="font-medium">{L.tipTitle}</p>
            <p className="mt-1 text-amber-600">{L.tipBody}</p>
          </div>

          <FileUpload
            onFilesSelected={handleFilesWithPreview}
            multiple={true}
            accept=".jpg,.jpeg,.png"
            acceptDescription="JPG、PNG"
            maxFiles={20}
            maxSizeMB={30}
            files={files}
            onRemoveFile={handleRemoveFileWithPreview}
            onClear={() => {
              handleClear();
              previews.forEach((u) => URL.revokeObjectURL(u));
              setPreviews([]);
            }}
          />

          {/* 图片预览 */}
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

          {/* 错误 */}
          {error && (
            <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3">
              <p className="text-sm text-red-600">{error}</p>
            </div>
          )}

          {/* 处理按钮 */}
          {files.length > 0 && (
            <div className="animate-slide-up">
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
            </div>
          )}
        </div>
      ) : (
        <ResultDownload results={results} onReset={handleClear} />
      )}
    </ToolLayout>
  );
}

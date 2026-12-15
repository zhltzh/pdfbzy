"use client";

import { useState, useCallback, useRef, useEffect } from "react";
import { friendlyError } from "@/lib/utils";
import { ToolLayout } from "@/components/tools/tool-layout";
import { FileUpload } from "@/components/tools/file-upload";
import { ResultDownload } from "@/components/tools/result-download";
import { getToolBySlug, availableTools } from "@/config/tools";
import { useLocale } from "next-intl";
import { rotatePDF } from "@/lib/pdf-client";
import { RotateCw } from "lucide-react";

const tool = getToolBySlug("rotate-pdf")!;
const MAX_FILES = 10;
const relatedTools = availableTools.filter((t) =>
  ["crop-pdf", "delete-pages", "merge-pdf"].includes(t.id)
);

const faqItemsZh = [
  {
    q: "旋转 PDF 会改变文件质量吗？",
    a: "不会。Aixuno PDF（pdf.aixuno.com）的旋转是无损操作，不会影响文件中的文字、图片或其他内容的质量。",
  },
  {
    q: "可以只旋转 PDF 中的某一页吗？",
    a: "当前版本会旋转文件中的所有页面。如果你需要只处理特定页面，可以先使用「拆分 PDF」工具拆分后再旋转。",
  },
  {
    q: "支持哪些旋转角度？",
    a: "支持 90° 顺时针、180° 旋转和 90° 逆时针（270°）三种旋转方式，覆盖了日常使用中的所有需求。",
  },
  {
    q: "旋转后文字会倒过来吗？",
    a: "会的。页面旋转后，上面的所有内容（文字、图片等）都会随之旋转。如果旋转 180°，文字会颠倒。",
  },
  {
    q: "旋转后可以撤销吗？",
    a: "如果你下载了文件后想恢复原始状态，需要重新上传原文件进行操作。建议保留原始文件备份。",
  },
];

const faqItemsEn = [
  {
    q: "Does rotating affect PDF quality?",
    a: "No. Aixuno PDF (pdf.aixuno.com) rotates losslessly — text, images and other content are untouched.",
  },
  {
    q: "Can I rotate just one page?",
    a: "The current version rotates all pages together. To treat specific pages, split the file first with Split PDF, then rotate.",
  },
  {
    q: "Which rotation angles are supported?",
    a: "90° clockwise, 180°, and 90° counter-clockwise (270°) — covering everyday needs.",
  },
  {
    q: "Will the text end up upside down?",
    a: "Yes, everything on the page rotates with it — at 180° the text is inverted.",
  },
  {
    q: "Can I undo a rotation?",
    a: "After download, the only way back is re-uploading the original file. Keep a backup of the source.",
  },
];

const faqItemsKo = [
  {
    q: "회전하면 PDF 품질에 영향이 있나요?",
    a: "아니요. Aixuno PDF(pdf.aixuno.com)의 회전은 무손실입니다 — 텍스트, 이미지 등 콘텐츠는 그대로입니다.",
  },
  {
    q: "특정 페이지만 회전할 수 있나요?",
    a: "현재 버전은 모든 페이지를 함께 회전합니다. 특정 페이지만 처리하려면 먼저 PDF 분할로 파일을 나눈 뒤 회전하세요.",
  },
  {
    q: "어떤 회전 각도를 지원하나요?",
    a: "시계 방향 90도, 180도, 시계 반대 방향 90도(270도) — 일상적인 필요를 모두 덮습니다.",
  },
  {
    q: "텍스트가 거꾸로 되지는 않나요?",
    a: "될 수 있습니다. 페이지의 모든 것이 함께 회전해 180도에서는 글자가 뒤집힙니다.",
  },
  {
    q: "회전을 되돌릴 수 있나요?",
    a: "내려받은 뒤에는 원본 파일을 다시 올리는 방법뿐입니다. 원본은 백업해 두세요.",
  },
];


export default function RotatePDFPage() {
  const [files, setFiles] = useState<File[]>([]);
  const locale = useLocale();
  const isZh = locale === "zh";
  const L = {
    noFile: isZh ? "请先选择一个 PDF 文件。" : "Select a PDF file first.",
    dirCw: isZh ? "顺时针90度" : "90° clockwise",
    dir180: isZh ? "旋转180度" : "180°",
    dirCcw: isZh ? "逆时针90度" : "90° counter-clockwise",
    rotating: (n: string, r: number) => (isZh ? `正在旋转 ${n} (${r}°)...` : `Rotating ${n} (${r}°)…`),
    notPdf: isZh ? "不是有效 PDF" : "Not a valid PDF",
    emptyOut: isZh ? "处理后为空" : "Output is empty",
    allFailed: isZh ? "所有文件都旋转失败。" : "All files failed to rotate.",
    someFailed: (n: number, names: string) =>
      isZh ? `${n} 个文件旋转失败：${names}。其余已成功。` : `${n} file${n > 1 ? "s" : ""} failed: ${names}. The rest succeeded.`,
    join: isZh ? "、" : ", ",
    fallback: isZh ? "旋转失败，请确保文件是有效的 PDF 格式。" : "Rotation failed. Make sure the file is a valid PDF.",
    tipTitle: isZh ? "💡 使用提示" : "💡 Tips",
    tipBody: isZh
      ? "上传 PDF 文件后，选择需要旋转的角度，点击“旋转 PDF”按钮即可。所有页面将会统一旋转。"
      : "Upload a PDF, pick the rotation angle and hit Rotate PDF. All pages rotate together.",
    angle: isZh ? "选择旋转角度" : "Choose rotation",
    a90cw: isZh ? "90° 顺时针" : "90° clockwise",
    a180: isZh ? "180° 旋转" : "180°",
    a90ccw: isZh ? "90° 逆时针" : "90° counter-clockwise",
    processing: isZh ? "处理中..." : "Processing…",
    rotateN: (n: number) => (isZh ? `旋转 ${n} 个 PDF` : `Rotate ${n} PDF${n > 1 ? "s" : ""}`),
    rotateOne: isZh ? "旋转 PDF" : "Rotate PDF",
    dropHint: isZh ? "沿用当前旋转角度" : "Same rotation angle",
  };
  const [rotation, setRotation] = useState(90);
  const [isProcessing, setIsProcessing] = useState(false);
  const [results, setResults] = useState<
    { name: string; blob: Blob; size: number }[] | null
  >(null);
  const [progress, setProgress] = useState("");
  const [error, setError] = useState<string | null>(null);
  const actionRef = useRef<HTMLDivElement>(null);
  const prevCount = useRef(0);

  useEffect(() => {
    if (files.length > prevCount.current && files.length > 0) {
      actionRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    }
    prevCount.current = files.length;
  }, [files.length]);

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

  const handleRemoveFile = useCallback((index: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  }, []);

  const handleClear = useCallback(() => {
    setFiles([]);
    setResults(null);
    setProgress("");
    setError(null);
  }, []);

  const runRotate = useCallback(async (targetFiles: File[], append = false) => {
    if (targetFiles.length === 0) {
      setError(L.noFile);
      return;
    }

    setIsProcessing(true);
    setError(null);

    try {
      const angleLabel =
        rotation === 90
          ? L.dirCw
          : rotation === 180
          ? L.dir180
          : L.dirCcw;

      const out: { name: string; blob: Blob; size: number }[] = [];
      const failed: string[] = [];

      for (let fi = 0; fi < targetFiles.length; fi++) {
        const file = targetFiles[fi];
        const prefix = targetFiles.length > 1 ? `[${fi + 1}/${targetFiles.length}] ` : "";
        try {
          const header = await file.slice(0, 5).text();
          if (!header.includes("%PDF")) throw new Error(L.notPdf);

          setProgress(`${prefix}${L.rotating(file.name, rotation)}`);
          const buffer = await file.arrayBuffer();
          const rotatedBytes = await rotatePDF(buffer, rotation);

          const blob = new Blob([rotatedBytes], { type: "application/pdf" });
          if (blob.size === 0) throw new Error(L.emptyOut);

          out.push({
            name: `${file.name.replace(/\.pdf$/i, "")}-${angleLabel}.pdf`,
            blob,
            size: blob.size,
          });
        } catch (inner: any) {
          failed.push(file.name);
        }
      }

      if (out.length === 0) throw new Error(L.allFailed);
      setResults((prev) => (append && prev ? [...prev, ...out] : out));
      if (failed.length > 0) {
        setError(L.someFailed(failed.length, failed.join(L.join)));
      }
      setProgress("");
    } catch (err: any) {
      console.error("Rotate failed:", err);
      setError(friendlyError(err, L.fallback));
    } finally {
      setIsProcessing(false);
      setProgress("");
    }
  }, [rotation]);

  const handleRotate = useCallback(() => runRotate(files), [runRotate, files]);

  /** 从结果页拖入新文件：沿用当前旋转角度直接开始处理，结果追加到现有列表 */
  const handleDropAndRun = useCallback(
    (dropped: File[]) => {
      if (isProcessing) return;
      const next = dropped.slice(0, MAX_FILES);
      if (next.length === 0) return;
      setFiles(next);
      setError(null);
      void runRotate(next, true);
    },
    [isProcessing, runRotate]
  );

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
            multiple
            accept=".pdf"
            acceptDescription="PDF"
            maxFiles={MAX_FILES}
            maxSizeMB={50}
            files={files}
            onRemoveFile={handleRemoveFile}
            onClear={handleClear}
          />

          {files.length > 0 && (
            <div ref={actionRef} className="animate-slide-up space-y-4">
              {/* 角度选择 */}
              <div className="rounded-2xl border bg-white p-5">
                <label className="mb-4 block text-sm font-medium text-gray-700">
                  {L.angle}
                </label>
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { value: 90, label: L.a90cw },
                    { value: 180, label: L.a180 },
                    { value: 270, label: L.a90ccw },
                  ].map((r) => (
                    <button
                      key={r.value}
                      onClick={() => setRotation(r.value)}
                      className={`flex flex-col items-center gap-2.5 rounded-xl border-2 p-5 transition-all ${
                        rotation === r.value
                          ? "border-primary bg-primary/5 text-primary shadow-sm"
                          : "border-gray-100 hover:border-gray-200 text-gray-500 hover:bg-gray-50"
                      }`}
                    >
                      <RotateCw
                        className="h-7 w-7"
                        style={{
                          transform: `rotate(${r.value}deg)`,
                        }}
                      />
                      <span className="text-sm font-medium">{r.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* 错误 */}
              {error && (
                <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3">
                  <p className="text-sm text-red-600">{error}</p>
                </div>
              )}

              <button
                onClick={handleRotate}
                disabled={isProcessing}
                className="w-full rounded-xl bg-gradient-to-r from-green-600 to-green-700 px-6 py-3.5 text-base font-semibold text-white shadow-sm hover:from-green-700 hover:to-green-800 disabled:opacity-50 disabled:cursor-not-allowed transition-all active:scale-[0.99]"
              >
                {isProcessing ? (
                  <span className="flex items-center justify-center gap-2">
                    <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                    {progress || L.processing}
                  </span>
                ) : (
                  files.length > 1 ? L.rotateN(files.length) : L.rotateOne
                )}
              </button>
            </div>
          )}
        </div>
      ) : (
        <ResultDownload
          results={results}
          onReset={handleClear}
          onDropAndRun={handleDropAndRun}
          error={error}
          busy={isProcessing}
          accept=".pdf"
          dropHint={L.dropHint}
        />
      )}
    </ToolLayout>
  );
}

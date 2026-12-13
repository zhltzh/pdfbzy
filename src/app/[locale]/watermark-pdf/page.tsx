"use client";

import { useState, useCallback, useRef } from "react";
import { friendlyError } from "@/lib/utils";
import { ToolLayout } from "@/components/tools/tool-layout";
import { FileUpload } from "@/components/tools/file-upload";
import { ResultDownload } from "@/components/tools/result-download";
import { getToolBySlug } from "@/config/tools";
import { useLocale } from "next-intl";
import { addWatermark } from "@/lib/pdf-client";
import { XCircle } from "lucide-react";

const tool = getToolBySlug("watermark-pdf")!;

const OPACITIES = [
  { v: 0.08, label: "极浅", labelEn: "Very light" },
  { v: 0.15, label: "浅（推荐）", labelEn: "Light (recommended)" },
  { v: 0.3, label: "中等", labelEn: "Medium" },
  { v: 0.5, label: "明显", labelEn: "Strong" },
];

export default function WatermarkPDFPage() {
  const [files, setFiles] = useState<File[]>([]);
  const locale = useLocale();
  const isZh = locale === "zh";
  const L = {
    opVeryLight: isZh ? "极浅" : "Very light",
    opLight: isZh ? "浅（推荐）" : "Light (recommended)",
    opMedium: isZh ? "中等" : "Medium",
    opStrong: isZh ? "明显" : "Strong",
    noFile: isZh ? "请先上传需要添加水印的 PDF 文件。" : "Upload the PDFs that need a watermark first.",
    noText: isZh ? "请输入水印文字内容。" : "Enter the watermark text first.",
    generating: isZh ? "正在生成水印并处理文档..." : "Generating the watermark…",
    markingFile: (n: string) => (isZh ? `正在为 ${n} 添加水印...` : `Watermarking ${n}…`),
    pageN: (cur: number, total: number) => (isZh ? `第 ${cur}/${total} 页...` : `page ${cur}/${total}…`),
    emptyOut: isZh ? "生成的文件为空" : "Output is empty",
    allFailed: isZh ? "所有文件都处理失败。" : "All files failed.",
    someFailed: (n: number, names: string) =>
      isZh ? `${n} 个文件处理失败：${names}。其余已成功。` : `${n} file${n > 1 ? "s" : ""} failed: ${names}. The rest succeeded.`,
    join: isZh ? "、" : ", ",
    cancelled: isZh ? "取消" : "cancel",
    fallback: isZh ? "处理失败，请检查 PDF 文件是否有效。" : "Processing failed. Please check that the PDFs are valid.",
    tipTitle: isZh ? "💡 使用提示" : "💡 Tips",
    tipBody: isZh
      ? "支持中文水印文字，自动应用到每一页。可调整透明度、旋转角度、字号，选择平铺或居中排版。"
      : "The watermark applies to every page automatically. Adjust opacity, rotation, font size, and tiled or centered layout.",
    textLabel: isZh ? "水印文字" : "Watermark text",
    textPh: isZh ? "输入水印内容，如：机密、草稿、版权所有" : "e.g. CONFIDENTIAL, DRAFT, © Your Company",
    layoutLabel: isZh ? "排版方式" : "Layout",
    tiled: isZh ? "平铺铺满" : "Tiled",
    centered: isZh ? "居中显示" : "Centered",
    opacity: isZh ? "透明度" : "Opacity",
    rotate: (n: number) => (isZh ? `旋转角度：${n}°` : `Rotation: ${n}°`),
    fontSize: (n: number) => (isZh ? `字号：${n}px` : `Font size: ${n}px`),
    processing: isZh ? "处理中..." : "Processing…",
    addBtn: isZh ? "添加水印" : "Add watermark",
    cancel: isZh ? "取消处理" : "Cancel",
    dropHint: isZh ? "沿用当前水印设置" : "Same watermark settings",
  };
  const [text, setText] = useState(isZh ? "机密" : "CONFIDENTIAL");
  const [opacity, setOpacity] = useState(0.15);
  const [angle, setAngle] = useState(45);
  const [fontSize, setFontSize] = useState(60);
  const [layout, setLayout] = useState<"tiled" | "centered">("tiled");
  const [isProcessing, setIsProcessing] = useState(false);
  const [progress, setProgress] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [results, setResults] = useState<{ name: string; blob: Blob; size: number }[] | null>(null);
  const abortRef = useRef<AbortController | null>(null);

  const handleFilesSelected = useCallback((newFiles: File[]) => {
    setFiles((prev) => {
      const merged = [...prev, ...newFiles.filter(
        (f) => !prev.some((p) => p.name === f.name && p.size === f.size)
      )];
      return merged.slice(0, 10);
    });
    setError(null);
    setResults(null);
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

  const removeFile = useCallback((index: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  }, []);

  const runWatermark = useCallback(async (targetFiles: File[], append = false) => {
    if (targetFiles.length === 0) {
      setError(L.noFile);
      return;
    }
    if (!text.trim()) {
      setError(L.noText);
      return;
    }

    setIsProcessing(true);
    setError(null);
    abortRef.current = new AbortController();

    try {
      setProgress(L.generating);

      const out: { name: string; blob: Blob; size: number }[] = [];
      const failed: string[] = [];

      for (let fi = 0; fi < targetFiles.length; fi++) {
        const file = targetFiles[fi];
        const prefix = targetFiles.length > 1 ? `[${fi + 1}/${targetFiles.length}] ` : "";
        try {
          setProgress(`${prefix}${L.markingFile(file.name)}`);
          const buf = await file.arrayBuffer();
          const outBuf = await addWatermark(
            buf,
            { text, opacity, angleDeg: angle, fontSize, layout },
            (cur, total) => {
              if (total > 1) setProgress(`${prefix}${L.pageN(cur, total)}`);
            },
            abortRef.current.signal
          );
          const blob = new Blob([outBuf], { type: "application/pdf" });
          if (blob.size === 0) throw new Error(L.emptyOut);
          out.push({
            name: file.name.replace(/\.pdf$/i, "-watermarked.pdf"),
            blob,
            size: blob.size,
          });
        } catch (inner: any) {
          if ((inner?.message || "").includes("取消")) throw inner;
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
      console.error("Watermark failed:", err);
      const msg = err?.message || "";
      if (msg.includes("取消")) {
        setProgress("");
      } else {
        setError(friendlyError(err, L.fallback));
      }
    } finally {
      setIsProcessing(false);
      setProgress("");
      abortRef.current = null;
    }
  }, [text, opacity, angle, fontSize, layout]);

  const handleProcess = useCallback(() => runWatermark(files), [runWatermark, files]);

  /** 从结果页拖入新文件：沿用当前水印设置直接开始处理，结果追加到现有列表 */
  const handleDropAndRun = useCallback(
    (dropped: File[]) => {
      if (isProcessing) return;
      const next = dropped.slice(0, 10);
      if (next.length === 0) return;
      setFiles(next);
      setError(null);
      // 水印文字为空时不自动处理，退回让用户补参数
      if (!text.trim()) {
        setResults(null);
        return;
      }
      void runWatermark(next, true);
    },
    [isProcessing, runWatermark, text]
  );

  return (
    <ToolLayout tool={tool}>
      {!results ? (
        <div className="space-y-6">
          <div className="rounded-xl bg-rose-50 border border-rose-100 p-4 text-sm text-rose-700">
            <p className="font-medium">{L.tipTitle}</p>
            <p className="mt-1 text-rose-600">
              {L.tipBody}
            </p>
          </div>

          <FileUpload
            onFilesSelected={handleFilesSelected}
            multiple
            accept=".pdf"
            acceptDescription="PDF"
            maxFiles={10}
            maxSizeMB={200}
            files={files}
            onRemoveFile={removeFile}
            onClear={handleClear}
          />

          {files.length > 0 && (
            <div className="rounded-2xl border bg-white p-5 space-y-5 animate-slide-up">
              {/* 水印文字 */}
              <div>
                <label className="mb-1.5 block text-sm font-medium text-gray-700">
                  水印文字
                </label>
                <input
                  type="text"
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  placeholder={L.textPh}
                  className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm focus:border-rose-400 focus:ring-2 focus:ring-rose-100 outline-none transition-all"
                />
              </div>

              {/* 排版方式 */}
              <div>
                <label className="mb-1.5 block text-sm font-medium text-gray-700">
                  排版方式
                </label>
                <div className="flex gap-2">
                  <button
                    onClick={() => setLayout("tiled")}
                    className={`px-4 py-2 rounded-lg text-sm border transition-all ${
                      layout === "tiled"
                        ? "border-rose-500 bg-rose-50 text-rose-700 font-medium"
                        : "border-gray-200 text-gray-600 hover:border-rose-300"
                    }`}
                  >
                    平铺铺满
                  </button>
                  <button
                    onClick={() => setLayout("centered")}
                    className={`px-4 py-2 rounded-lg text-sm border transition-all ${
                      layout === "centered"
                        ? "border-rose-500 bg-rose-50 text-rose-700 font-medium"
                        : "border-gray-200 text-gray-600 hover:border-rose-300"
                    }`}
                  >
                    居中显示
                  </button>
                </div>
              </div>

              {/* 透明度 */}
              <div>
                <label className="mb-1.5 block text-sm font-medium text-gray-700">
                  透明度
                </label>
                <div className="flex flex-wrap gap-2">
                  {OPACITIES.map((o) => (
                    <button
                      key={o.v}
                      onClick={() => setOpacity(o.v)}
                      className={`px-3 py-1.5 rounded-lg text-sm border transition-all ${
                        opacity === o.v
                          ? "border-rose-500 bg-rose-50 text-rose-700 font-medium"
                          : "border-gray-200 text-gray-600 hover:border-rose-300"
                      }`}
                    >
                      {isZh ? o.label : o.labelEn}
                    </button>
                  ))}
                </div>
              </div>

              {/* 旋转角度 */}
              <div>
                <label className="mb-1.5 block text-sm font-medium text-gray-700">
                  {L.rotate(angle)}
                </label>
                <div className="flex flex-wrap gap-2">
                  {[0, 15, 30, 45, 60, 90].map((a) => (
                    <button
                      key={a}
                      onClick={() => setAngle(a)}
                      className={`px-3 py-1.5 rounded-lg text-sm border transition-all ${
                        angle === a
                          ? "border-rose-500 bg-rose-50 text-rose-700 font-medium"
                          : "border-gray-200 text-gray-600 hover:border-rose-300"
                      }`}
                    >
                      {a}°
                    </button>
                  ))}
                </div>
              </div>

              {/* 字号 */}
              <div>
                <label className="mb-1.5 block text-sm font-medium text-gray-700">
                  {L.fontSize(fontSize)}
                </label>
                <input
                  type="range"
                  min={20}
                  max={200}
                  step={10}
                  value={fontSize}
                  onChange={(e) => setFontSize(Number(e.target.value))}
                  className="w-full"
                />
              </div>
            </div>
          )}

          {error && (
            <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3">
              <p className="text-sm text-red-600">{error}</p>
            </div>
          )}

          {files.length > 0 && (
            <div className="space-y-3">
              <button
                onClick={handleProcess}
                disabled={isProcessing}
                className="w-full rounded-xl bg-gradient-to-r from-rose-500 to-rose-600 px-6 py-3.5 text-base font-semibold text-white shadow-sm hover:from-rose-600 hover:to-rose-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all active:scale-[0.99]"
              >
                {isProcessing ? (
                  <span className="flex items-center justify-center gap-2">
                    <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                    {progress || L.processing}
                  </span>
                ) : (
                  L.addBtn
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

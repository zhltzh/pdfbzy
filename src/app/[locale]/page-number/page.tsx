"use client";

import { useState, useCallback, useRef } from "react";
import { friendlyError } from "@/lib/utils";
import { ToolLayout } from "@/components/tools/tool-layout";
import { FileUpload } from "@/components/tools/file-upload";
import { ResultDownload } from "@/components/tools/result-download";
import { getToolBySlug } from "@/config/tools";
import { useLocale } from "next-intl";
import { addPageNumbers } from "@/lib/pdf-client";
import { XCircle } from "lucide-react";

const tool = getToolBySlug("page-number")!;

const POSITIONS = [
  { id: "bottom-center", label: "底部居中", labelEn: "Bottom center" },
  { id: "bottom-right", label: "底部靠右", labelEn: "Bottom right" },
  { id: "bottom-left", label: "底部靠左", labelEn: "Bottom left" },
  { id: "top-center", label: "顶部居中", labelEn: "Top center" },
  { id: "top-right", label: "顶部靠右", labelEn: "Top right" },
  { id: "top-left", label: "顶部靠左", labelEn: "Top left" },
] as const;

const FORMATS = [
  { id: "number", label: "纯数字（1、2、3）", labelEn: "Plain numbers (1, 2, 3)" },
  { id: "page-x", label: "第 X 页", labelEn: "Page X" },
  { id: "page-x-of-y", label: "第 X 页 / 共 Y 页", labelEn: "Page X of Y" },
] as const;

export default function PageNumberPage() {
  const [files, setFiles] = useState<File[]>([]);
  const locale = useLocale();
  const isZh = locale === "zh";
  const L = {
    posBottomCenter: isZh ? "底部居中" : "Bottom center",
    posBottomRight: isZh ? "底部靠右" : "Bottom right",
    posBottomLeft: isZh ? "底部靠左" : "Bottom left",
    posTopCenter: isZh ? "顶部居中" : "Top center",
    posTopRight: isZh ? "顶部靠右" : "Top right",
    posTopLeft: isZh ? "顶部靠左" : "Top left",
    fmtNumber: isZh ? "纯数字（1、2、3）" : "Plain numbers (1, 2, 3)",
    fmtPageX: isZh ? "第 X 页" : "Page X",
    fmtPageXOfY: isZh ? "第 X 页 / 共 Y 页" : "Page X of Y",
    noFile: isZh ? "请先上传需要添加页码的 PDF 文件。" : "Upload the PDFs that need page numbers first.",
    numbering: isZh ? "正在为每一页添加页码..." : "Adding page numbers…",
    numberingFile: (n: string) => (isZh ? `正在为 ${n} 添加页码...` : `Numbering ${n}…`),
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
      ? "自动为每一页添加页码。支持页眉页脚六种位置、三种页码格式，可自定义起始页码和字号。"
      : "Adds page numbers automatically: six positions, three formats, custom start number and font size.",
    posLabel: isZh ? "页码位置" : "Position",
    fmtLabel: isZh ? "页码格式" : "Format",
    startLabel: isZh ? "起始页码" : "Start numbering at",
    fontSize: (n: number) => (isZh ? `字号：${n}px` : `Font size: ${n}px`),
    processing: isZh ? "处理中..." : "Processing…",
    addBtn: isZh ? "添加页码" : "Add page numbers",
    cancel: isZh ? "取消处理" : "Cancel",
    dropHint: isZh ? "沿用当前页码设置" : "Same numbering settings",
  };
  const [position, setPosition] = useState<string>("bottom-center");
  const [format, setFormat] = useState<string>("number");
  const [startNumber, setStartNumber] = useState(1);
  const [fontSize, setFontSize] = useState(12);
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

  const handleCancel = useCallback(() => {
    abortRef.current?.abort();
  }, []);

  const handleClear = useCallback(() => {
    abortRef.current?.abort();
    abortRef.current = null;
    setFiles([]);
    setResults(null);
    setProgress("");
    setError(null);
  }, []);

  const removeFile = useCallback((index: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  }, []);

  const runProcess = useCallback(async (targetFiles: File[], append = false) => {
    if (targetFiles.length === 0) {
      setError(L.noFile);
      return;
    }

    setIsProcessing(true);
    setError(null);
    abortRef.current = new AbortController();

    try {
      setProgress(L.numbering);

      const out: { name: string; blob: Blob; size: number }[] = [];
      const failed: string[] = [];

      for (let fi = 0; fi < targetFiles.length; fi++) {
        const file = targetFiles[fi];
        const prefix = targetFiles.length > 1 ? `[${fi + 1}/${targetFiles.length}] ` : "";
        try {
          setProgress(`${prefix}${L.numberingFile(file.name)}`);
          const buf = await file.arrayBuffer();
          const outBuf = await addPageNumbers(
            buf,
            { position: position as any, format: format as any, startNumber, fontSize },
            (cur, total) => {
              if (total > 1) setProgress(`${prefix}${L.pageN(cur, total)}`);
            },
            abortRef.current.signal
          );
          const blob = new Blob([outBuf], { type: "application/pdf" });
          if (blob.size === 0) throw new Error(L.emptyOut);
          out.push({
            name: file.name.replace(/\.pdf$/i, "-numbered.pdf"),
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
      console.error("Page number failed:", err);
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
  }, [position, format, startNumber, fontSize]);

  const handleProcess = useCallback(() => runProcess(files), [runProcess, files]);

  /** 从结果页拖入新文件：沿用当前页码设置直接开始处理，结果追加到现有列表 */
  const handleDropAndRun = useCallback(
    (dropped: File[]) => {
      if (isProcessing) return;
      const next = dropped.slice(0, 10);
      if (next.length === 0) return;
      setFiles(next);
      setError(null);
      void runProcess(next, true);
    },
    [isProcessing, runProcess]
  );

  return (
    <ToolLayout tool={tool}>
      {!results ? (
        <div className="space-y-6">
          <div className="rounded-xl bg-cyan-50 border border-cyan-100 p-4 text-sm text-cyan-700">
            <p className="font-medium">{L.tipTitle}</p>
            <p className="mt-1 text-cyan-600">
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
              {/* {L.posLabel} */}
              <div>
                <label className="mb-1.5 block text-sm font-medium text-gray-700">
                  {L.posLabel}
                </label>
                <div className="flex flex-wrap gap-2">
                  {POSITIONS.map((p) => (
                    <button
                      key={p.id}
                      onClick={() => setPosition(p.id)}
                      className={`px-3 py-1.5 rounded-lg text-sm border transition-all ${
                        position === p.id
                          ? "border-cyan-600 bg-cyan-50 text-cyan-700 font-medium"
                          : "border-gray-200 text-gray-600 hover:border-cyan-300"
                      }`}
                    >
                      {isZh ? p.label : p.labelEn}
                    </button>
                  ))}
                </div>
              </div>

              {/* {L.fmtLabel} */}
              <div>
                <label className="mb-1.5 block text-sm font-medium text-gray-700">
                  {L.fmtLabel}
                </label>
                <div className="flex flex-wrap gap-2">
                  {FORMATS.map((f) => (
                    <button
                      key={f.id}
                      onClick={() => setFormat(f.id)}
                      className={`px-3 py-1.5 rounded-lg text-sm border transition-all ${
                        format === f.id
                          ? "border-cyan-600 bg-cyan-50 text-cyan-700 font-medium"
                          : "border-gray-200 text-gray-600 hover:border-cyan-300"
                      }`}
                    >
                      {isZh ? f.label : f.labelEn}
                    </button>
                  ))}
                </div>
              </div>

              {/* {L.startLabel} + 字号 */}
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-gray-700">
                    {L.startLabel}
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={startNumber}
                    onChange={(e) => setStartNumber(Math.max(0, Number(e.target.value) || 1))}
                    className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm focus:border-cyan-400 focus:ring-2 focus:ring-cyan-100 outline-none transition-all"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-gray-700">
                    {L.fontSize(fontSize)}
                  </label>
                  <input
                    type="range"
                    min={8}
                    max={40}
                    value={fontSize}
                    onChange={(e) => setFontSize(Number(e.target.value))}
                    className="w-full mt-3"
                  />
                </div>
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
                className="w-full rounded-xl bg-gradient-to-r from-cyan-600 to-cyan-700 px-6 py-3.5 text-base font-semibold text-white shadow-sm hover:from-cyan-700 hover:to-cyan-800 disabled:opacity-50 disabled:cursor-not-allowed transition-all active:scale-[0.99]"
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

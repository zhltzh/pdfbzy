"use client";

import { useState, useCallback, useRef, useEffect } from "react";
import { friendlyError } from "@/lib/utils";
import { Copy, Check, Download, FileText, Image as ImageIcon, XCircle } from "lucide-react";
import { ToolLayout } from "@/components/tools/tool-layout";
import { FileUpload } from "@/components/tools/file-upload";
import { getToolBySlug } from "@/config/tools";
import { useLocale } from "next-intl";
import { pdfToImages } from "@/lib/pdf-client";

const tool = getToolBySlug("ocr-text")!;

const MAX_FILES = 10;

type OCRResult = { name: string; text: string; pages: number };

/** 合并多文件结果，按文件分段，供复制/下载使用 */
function formatResults(list: OCRResult[], isZh: boolean): string {
  return list
    .map((r) => (isZh ? `=== ${r.name}（${r.pages} 页）===\n${r.text}` : `=== ${r.name} (${r.pages} pages) ===\n${r.text}`))
    .join("\n\n");
}

const LANGS = [
  { id: "chi_sim+eng", label: "中文+英文（推荐）", hint: "适合中文为主的文档" },
  { id: "chi_sim", label: "仅中文", hint: "简体中文识别" },
  { id: "eng", label: "仅英文", hint: "英文识别" },
] as const;

// 语言包优先使用站内副本（国内可直连），缺失时回退到 CDN
const LANG_PATH_LOCAL = "/vendor/tesseract/tessdata";
const LANG_PATH_CDN = "https://tessdata.projectnaptha.com/4.0.0";

let langPathPromise: Promise<string> | null = null;
function resolveLangPath(): Promise<string> {
  if (!langPathPromise) {
    langPathPromise = fetch(`${LANG_PATH_LOCAL}/eng.traineddata.gz`, { method: "HEAD" })
      .then((res) => (res.ok ? LANG_PATH_LOCAL : LANG_PATH_CDN))
      .catch(() => LANG_PATH_CDN);
  }
  return langPathPromise;
}

export default function OCRTextPage() {
  const locale = useLocale();
  const isZh = locale === "zh";
  const L = {
    noText: isZh ? "（未识别到文字）" : "(no text recognized)",
    unknownErr: isZh ? "未知错误" : "unknown error",
    copyFail: isZh ? "复制失败，请手动选择文本复制。" : "Copy failed — please select the text manually.",
    pdfFail: (m: string) => (isZh ? "生成 PDF 失败: " + m : "PDF generation failed: " + m),
    recognizing: (m: number) => (isZh ? "正在识别文字... " + Math.round(m * 100) + "%" : "Recognizing text… " + Math.round(m * 100) + "%"),
    dlLang: isZh ? "正在下载识别语言包（首次使用可能需要一点时间）..." : "Downloading the language pack (first use takes a moment)…",
    noFile: isZh ? "请先上传图片或 PDF 文件。" : "Upload an image or PDF file first.",
    fileN: (i: number, total: number) => (isZh ? "第 " + i + "/" + total + " 个文件 · " : "File " + i + "/" + total + " · "),
    rendering: (n: string) => (isZh ? "正在渲染 " + n + " 的页面..." : "Rendering pages of " + n + "…"),
    reading: (n: string) => (isZh ? "正在读取 " + n + "..." : "Reading " + n + "…"),
    aborted: isZh ? "操作已取消" : "Operation cancelled",
    pageN: (i: number, n: number) => (isZh ? "第 " + i + "/" + n + " 页 · " : "Page " + i + "/" + n + " · "),
    ocrPage: (i: number, n: number) => (isZh ? "正在识别第 " + i + "/" + n + " 页..." : "Recognizing page " + i + "/" + n + "…"),
    noTextFile: (n: string) => (isZh ? n + "（未识别到文字）" : n + " (no text recognized)"),
    ocrFailFile: (n: string, m: string) => (isZh ? n + "（" + m + "）" : n + " (" + m + ")"),
    ocrFail: isZh ? "识别失败" : "OCR failed",
    allFailedList: (list: string) => (isZh ? "未能从任何文件中提取文字：" + list : "No text could be extracted from any file: " + list),
    noTextHint: isZh
      ? "未识别到文字。可能是扫描件清晰度不足，建议上传更高分辨率的图片，或选择更合适的语言。"
      : "No text recognized. The scan may be too low-quality — try a higher-resolution image or a different language.",
    cancelled: isZh ? "取消" : "cancel",
    fallback: isZh ? "识别失败，请检查文件是否有效。" : "OCR failed. Please check that the file is valid.",
    tipTitle: isZh ? "💡 使用提示" : "💡 Tips",
    tipBody: isZh
      ? "上传清晰的扫描件或图片（JPG/PNG），或 PDF 文件，最多 " + MAX_FILES + " 个。识别引擎在浏览器本地运行，首次使用需下载语言包（CDN），之后自动缓存。"
      : "Upload clear scans or images (JPG/PNG), or PDF files — up to " + MAX_FILES + ". The OCR engine runs locally in your browser; the language pack downloads once and is then cached.",
    langLabel: isZh ? "识别语言" : "Recognition language",
    processing: isZh ? "处理中..." : "Processing…",
    ocrN: (n: number) => (isZh ? "识别 " + n + " 个文件" : "Recognize " + n + " file" + (n > 1 ? "s" : "")),
    ocrOne: isZh ? "开始识别文字" : "Start OCR",
    cancelBtn: isZh ? "取消识别" : "Cancel",
    doneTitle: isZh ? "识别完成！" : "OCR complete!",
    doneSummary: (files: number, pages: number, chars: number) =>
      isZh
        ? "共处理 " + files + " 个文件，提取 " + pages + " 页文字（" + chars + " 字）"
        : files + " file" + (files > 1 ? "s" : "") + " processed, " + pages + " page" + (pages > 1 ? "s" : "") + " of text extracted (" + chars + " characters)",
    failedN: (n: number) => (isZh ? n + " 个文件未能识别" : n + " file" + (n > 1 ? "s" : "") + " could not be recognized"),
    copiedAll: isZh ? "已复制全部" : "Copied all",
    copyAll: isZh ? "复制全部" : "Copy all",
    downloadTxt: isZh ? "下载全部 TXT" : "Download all as TXT",
    nextFile: isZh ? "处理下一个文件" : "Process the next file",
    filePages: (n: string, p: number) => (isZh ? n + "（" + p + " 页）" : n + " (" + p + " pages)"),
    copied: isZh ? "已复制" : "Copied",
    copy: isZh ? "复制" : "Copy",
    exportPdf: isZh ? "导出为文本 PDF" : "Export as text PDF",
    fmtHeader: (n: string, p: number) => (isZh ? "=== " + n + "（" + p + " 页）===" : "=== " + n + " (" + p + " pages) ==="),
  };
  const [files, setFiles] = useState<File[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [progress, setProgress] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [lang, setLang] = useState<string>("chi_sim+eng");
  const [results, setResults] = useState<OCRResult[] | null>(null);
  const [failures, setFailures] = useState<string[]>([]);
  const [copied, setCopied] = useState<string | null>(null);
  const workerRef = useRef<any>(null);
  const abortRef = useRef<AbortController | null>(null);
  // 当前进度上下文（第 X/Y 个文件 · 第 A/B 页），供 tesseract logger 复用
  const progressCtxRef = useRef("");

  const handleCancel = useCallback(() => {
    abortRef.current?.abort();
  }, []);

  // 组件卸载时释放 OCR worker
  useEffect(() => {
    return () => {
      if (workerRef.current) {
        try {
          workerRef.current.terminate();
        } catch {
          // ignore
        }
        workerRef.current = null;
      }
    };
  }, []);

  const handleFilesSelected = useCallback((newFiles: File[]) => {
    setFiles((prev) => {
      const merged = [
        ...prev,
        ...newFiles.filter((f) => !prev.some((p) => p.name === f.name && p.size === f.size)),
      ];
      return merged.slice(0, MAX_FILES);
    });
    setError(null);
    setResults(null);
    setFailures([]);
  }, []);

  const handleClear = useCallback(() => {
    setFiles([]);
    setError(null);
    setResults(null);
    setFailures([]);
    setCopied(null);
  }, []);

  const handleRemoveFile = useCallback((index: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
    setError(null);
    setResults(null);
    setFailures([]);
    setCopied(null);
  }, []);

  const copyText = useCallback(async (text: string, key: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(key);
      setTimeout(() => setCopied(null), 2000);
    } catch {
      alert(L.copyFail);
    }
  }, []);

  const handleCopyAll = useCallback(() => {
    if (!results) return;
    copyText(formatResults(results, isZh), "all");
  }, [results, copyText]);

  const handleDownloadText = useCallback(() => {
    if (!results) return;
    const blob = new Blob([formatResults(results, isZh)], { type: "text/plain;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = results.length > 1 ? "ocr-results.txt" : "ocr-result.txt";
    a.click();
    URL.revokeObjectURL(a.href);
  }, [results]);

  // 下载 OCR 为 PDF（将识别文字排版为多页文本 PDF，不再截断/丢行）
  const handleDownloadPDF = useCallback(async () => {
    if (!results) return;
    try {
      const PDFLib = await import("pdf-lib");
      const pdf = await PDFLib.PDFDocument.create();
      const fontSize = 11;
      const lineHeight = 18;
      const margin = 40;
      const pageWidth = 595; // A4
      const pageHeight = 842;
      const maxWidth = pageWidth - margin * 2;

      // 按换行拆分，超宽行做软换行
      const paragraphs = formatResults(results, isZh).split(/\n+/).filter((l) => l.trim());
      const lines: string[] = [];
      for (const p of paragraphs) {
        let remaining = p.trim();
        while (remaining.length > 0) {
          lines.push(remaining.slice(0, 80));
          remaining = remaining.slice(80);
        }
      }
      if (lines.length === 0) lines.push(L.noText);

      const linesPerPage = Math.floor((pageHeight - margin * 2) / lineHeight);
      let page = pdf.addPage([pageWidth, pageHeight]);
      let y = pageHeight - margin;
      for (let i = 0; i < lines.length; i++) {
        if (i > 0 && i % linesPerPage === 0) {
          page = pdf.addPage([pageWidth, pageHeight]);
          y = pageHeight - margin;
        }
        page.drawText(lines[i], {
          x: margin,
          y,
          size: fontSize,
          maxWidth,
        });
        y -= lineHeight;
      }

      const bytes = await pdf.save();
      const blob = new Blob([bytes as BlobPart], { type: "application/pdf" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "ocr-text.pdf";
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    } catch (err: any) {
      alert(L.pdfFail(err?.message || L.unknownErr));
    }
  }, [results]);

  const getTesseract = useCallback(async () => {
    if (workerRef.current) return workerRef.current;
    // @ts-ignore 动态加载
    const Tesseract = (await import("tesseract.js")).default;
    const worker = await Tesseract.createWorker(lang, 1, {
      workerPath: "/vendor/tesseract/worker.min.js",
      corePath: "/vendor/tesseract",
      langPath: await resolveLangPath(),
      logger: (m: any) => {
        if (m.status === "recognizing text") {
          setProgress(
            `${progressCtxRef.current}${L.recognizing(m.progress)}`
          );
        } else if (m.status === "loading language traineddata") {
          setProgress(`${progressCtxRef.current}${L.dlLang}`);
        }
      },
    });
    workerRef.current = worker;
    return worker;
  }, [lang]);

  const handleOCR = useCallback(async () => {
    if (files.length === 0) {
      setError(L.noFile);
      return;
    }

    setIsProcessing(true);
    setError(null);
    setResults(null);
    setFailures([]);
    const abort = new AbortController();
    abortRef.current = abort;
    progressCtxRef.current = "";

    const collected: OCRResult[] = [];
    const failed: string[] = [];
    const total = files.length;

    try {
      for (let fi = 0; fi < total; fi++) {
        const file = files[fi];
        const prefix = total > 1 ? L.fileN(fi + 1, total) : "";

        try {
          const ext = file.name.split(".").pop()?.toLowerCase() || "";
          const isPDF = ext === "pdf";

          let images: { blob: Blob; pageNumber: number }[];
          let pageCount = 1;

          const worker = await getTesseract();

          if (isPDF) {
            progressCtxRef.current = prefix;
            setProgress(`${prefix}${L.rendering(file.name)}`);
            const buf = await file.arrayBuffer();
            const res = await pdfToImages(buf, "png", 2, undefined, abort.signal);
            images = res.images;
            pageCount = res.totalPages;
          } else {
            // 图片文件直接作为 Blob
            progressCtxRef.current = prefix;
            setProgress(`${prefix}${L.reading(file.name)}`);
            images = [{ blob: file, pageNumber: 1 }];
          }

          // 逐页 OCR（tesseract.js 原生支持 Blob 输入）
          const texts: string[] = [];
          for (const img of images) {
            if (abort.signal.aborted) throw new Error(L.aborted);
            const pageCtx =
              images.length > 1 ? L.pageN(img.pageNumber, images.length) : "";
            progressCtxRef.current = `${prefix}${pageCtx}`;
            setProgress(
              `${prefix}${L.ocrPage(img.pageNumber, images.length)}`
            );
            const { data } = await worker.recognize(img.blob);
            texts.push(data.text);
          }

          const fullText = texts.join("\n\n").trim();
          if (fullText) {
            collected.push({ name: file.name, text: fullText, pages: pageCount });
          } else {
            failed.push(L.noTextFile(file.name));
          }
        } catch (fileErr: any) {
          // 用户取消时中断整批；单个文件失败只记录，继续处理后续文件
          if (abort.signal.aborted) throw fileErr;
          console.error(`OCR failed for ${file.name}:`, fileErr);
          failed.push(L.ocrFailFile(file.name, friendlyError(fileErr, L.ocrFail)));
          // worker 可能已进入异常状态，释放后由下一个文件重建
          if (workerRef.current) {
            try {
              await workerRef.current.terminate();
            } catch {
              // ignore
            }
            workerRef.current = null;
          }
        }
      }

      if (collected.length === 0) {
        setError(
          failed.length > 0
            ? L.allFailedList(failed.join("；"))
            : L.noTextHint
        );
      } else {
        setResults(collected);
        setFailures(failed);
      }
      setProgress("");
    } catch (err: any) {
      console.error("OCR failed:", err);
      const msg = err?.message || "";
      if (msg.includes("取消")) {
        setProgress("");
      } else {
        setError(friendlyError(err, L.fallback));
      }
    } finally {
      // 无论成功失败都释放 worker，避免异常路径泄漏导致下次用旧语言包/异常状态
      if (workerRef.current) {
        try {
          await workerRef.current.terminate();
        } catch {
          // ignore
        }
        workerRef.current = null;
      }
      setIsProcessing(false);
      setProgress("");
      progressCtxRef.current = "";
      abortRef.current = null;
    }
  }, [files, getTesseract]);

  const totalPages = results?.reduce((sum, r) => sum + r.pages, 0) ?? 0;
  const totalChars = results?.reduce((sum, r) => sum + r.text.length, 0) ?? 0;

  return (
    <ToolLayout tool={tool}>
      {!results ? (
        <div className="space-y-6">
          <div className="rounded-xl bg-sky-50 border border-sky-100 p-4 text-sm text-sky-700">
            <p className="font-medium">{L.tipTitle}</p>
            <p className="mt-1 text-sky-600">{L.tipBody}</p>
          </div>

          <FileUpload
            onFilesSelected={handleFilesSelected}
            multiple
            accept=".pdf,.jpg,.jpeg,.png,.webp"
            acceptDescription="PDF、JPG、PNG"
            maxFiles={MAX_FILES}
            maxSizeMB={50}
            files={files}
            onRemoveFile={handleRemoveFile}
            onClear={handleClear}
          />

          {files.length > 0 && (
            <div className="rounded-2xl border bg-white p-5 animate-slide-up">
              <p className="mb-3 text-sm font-medium text-gray-700">{L.langLabel}</p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {LANGS.map((l) => (
                  <button
                    key={l.id}
                    onClick={() => setLang(l.id)}
                    className={`text-left rounded-xl border-2 p-4 transition-all ${
                      lang === l.id
                        ? "border-sky-500 bg-sky-50"
                        : "border-gray-200 hover:border-sky-300"
                    }`}
                  >
                    <p className={`font-medium ${lang === l.id ? "text-sky-700" : "text-gray-700"}`}>
                      {l.label}
                    </p>
                    <p className="mt-0.5 text-xs text-gray-400">{l.hint}</p>
                  </button>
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
            <div className="space-y-3">
              <button
                onClick={handleOCR}
                disabled={isProcessing}
                className="w-full rounded-xl bg-gradient-to-r from-sky-500 to-sky-600 px-6 py-3.5 text-base font-semibold text-white shadow-sm hover:from-sky-600 hover:to-sky-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all active:scale-[0.99]"
              >
                {isProcessing ? (
                  <span className="flex items-center justify-center gap-2">
                    <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                    {progress || L.processing}
                  </span>
                ) : files.length > 1 ? (
                  L.ocrN(files.length)
                ) : (
                  L.ocrOne
                )}
              </button>
              {isProcessing && (
                <button
                  onClick={handleCancel}
                  className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl border border-gray-200 px-6 py-3 text-sm font-medium text-gray-600 hover:bg-gray-50 hover:text-red-500 transition-all"
                >
                  <XCircle className="h-4 w-4" />
                  {L.cancelBtn}
                </button>
              )}
            </div>
          )}
        </div>
      ) : (
        <div className="space-y-6 animate-fade-in">
          {/* 成功标识 */}
          <div className="flex items-center gap-4 rounded-2xl bg-gradient-to-r from-green-50 to-emerald-50 border border-green-100 p-5">
            <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-green-100">
              <FileText className="h-6 w-6 text-green-600" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-green-800">{L.doneTitle}</h3>
              <p className="text-sm text-green-600">
                {L.doneSummary(results.length, totalPages, totalChars)}              </p>
            </div>
          </div>

          {/* 失败文件提示 */}
          {failures.length > 0 && (
            <div className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3">
              <p className="text-sm font-medium text-amber-800">
                {L.failedN(failures.length)}
              </p>
              <ul className="mt-1 space-y-0.5">
                {failures.map((f) => (
                  <li key={f} className="text-sm text-amber-700">
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* 第一屏操作条 */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={handleCopyAll}
              className="inline-flex items-center gap-1.5 rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-600 hover:bg-gray-100 transition-colors"
            >
              {copied === "all" ? (
                <>
                  <Check className="h-4 w-4 text-green-500" /> {L.copiedAll}
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" /> {L.copyAll}
                </>
              )}
            </button>
            <button
              onClick={handleDownloadText}
              className="inline-flex items-center gap-1.5 rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-600 hover:bg-gray-100 transition-colors"
            >
              <Download className="h-4 w-4" /> {L.downloadTxt}
            </button>
            <button
              onClick={handleClear}
              className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-3 py-2 text-sm font-medium text-white hover:bg-primary/90 transition-colors"
            >
              {L.nextFile}
            </button>
          </div>

          {/* 结果文本：按文件分段 */}
          <div className="space-y-4">
            {results.map((r, i) => (
              <div
                key={`${r.name}-${i}`}
                className="rounded-xl border bg-white shadow-sm overflow-hidden"
              >
                <div className="flex items-center justify-between gap-2 bg-gray-50 px-4 py-2.5 border-b">
                  <span className="truncate text-sm font-medium text-gray-700">
                    {L.filePages(r.name, r.pages)}
                  </span>
                  <button
                    onClick={() => copyText(r.text, `file-${i}`)}
                    className="flex-shrink-0 inline-flex items-center gap-1 text-xs px-2.5 py-1.5 rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-100 transition-colors"
                  >
                    {copied === `file-${i}` ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-green-500" /> {L.copied}
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" /> {L.copy}
                      </>
                    )}
                  </button>
                </div>
                <div className="max-h-72 overflow-y-auto p-4 text-sm text-gray-800 font-mono leading-relaxed whitespace-pre-wrap">
                  {r.text}
                </div>
              </div>
            ))}
          </div>

          {/* 底部操作 */}
          <div className="flex flex-col sm:flex-row gap-3">
            <button
              onClick={handleDownloadPDF}
              className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-primary text-white px-6 py-3 text-sm font-semibold shadow-sm hover:bg-primary/90 transition-all"
            >
              <FileText className="h-4 w-4" />
              {L.exportPdf}
            </button>
          </div>
        </div>
      )}
    </ToolLayout>
  );
}

"use client";

import { useState, useCallback, useMemo } from "react";
import { friendlyError } from "@/lib/utils";
import { ImagePlus, Move } from "lucide-react";
import { ToolLayout } from "@/components/tools/tool-layout";
import { FileUpload } from "@/components/tools/file-upload";
import { ResultDownload } from "@/components/tools/result-download";
import { SignaturePad } from "@/components/tools/signature-pad";
import { getToolBySlug } from "@/config/tools";
import { useLocale } from "next-intl";
import { signPDF, getPDFPageCount } from "@/lib/pdf-client";

const tool = getToolBySlug("sign-pdf")!;

const POSITIONS = [
  { id: "bottom-right", label: "右下角", labelEn: "Bottom right" },
  { id: "bottom-center", label: "底部居中", labelEn: "Bottom center" },
  { id: "top-right", label: "右上角", labelEn: "Top right" },
  { id: "center", label: "居中", labelEn: "Center" },
] as const;

export default function SignPDFPage() {
  const [files, setFiles] = useState<File[]>([]);
  const locale = useLocale();
  const isZh = locale === "zh";
  const L = {
    posBr: isZh ? "右下角" : "Bottom right",
    posBc: isZh ? "底部居中" : "Bottom center",
    posTr: isZh ? "右上角" : "Top right",
    posC: isZh ? "居中" : "Center",
    noFile: isZh ? "请先上传需要签署的 PDF 文件。" : "Upload the PDF you want to sign first.",
    noSig: isZh ? "请先绘制签名或上传签名图片。" : "Draw a signature or upload a signature image first.",
    signing: isZh ? "正在签署文档..." : "Signing the document…",
    emptyOut: isZh ? "生成的文件为空，请重试。" : "The output is empty. Please retry.",
    fallback: isZh ? "签署失败，请检查 PDF 文件是否有效。" : "Signing failed. Please check that the PDF is valid.",
    tipTitle: isZh ? "💡 使用提示" : "💡 Tips",
    tipBody1: isZh
      ? "支持两种签名方式：手绘签名（鼠标/手指书写）或上传签名图片。签名尺寸和位置均可自定义，默认放置在最后一页。"
      : "Two ways to sign: draw with your mouse or finger, or upload a signature image. Size and position are adjustable; it lands on the last page by default.",
    readingPages: isZh ? "读取文档页数" : "Reading page count",
    totalPages: (n: number) => (isZh ? `文档共 ${n} 页` : `${n} pages in total`),
    step1: isZh ? "1. 选择签名方式" : "1. Choose a signature",
    drawTab: isZh ? "🖊️ 手绘签名" : "🖊️ Draw",
    uploadTab: isZh ? "🖼️ 上传签名图片" : "🖼️ Upload image",
    sigReplaced: isZh ? "已选择，点击更换" : "Selected — click to replace",
    sigPick: isZh ? "点击选择签名图片" : "Click to pick a signature image",
    sigAlt: isZh ? "签名预览" : "Signature preview",
    step2: isZh ? "2. 签名位置与大小" : "2. Position & size",
    sigPos: isZh ? "签名位置" : "Signature position",
    sigSize: (n: number) => (isZh ? `签名大小：页宽的 ${n}%` : `Size: ${n}% of page width`),
    step3: isZh ? "3. 签署到哪一页" : "3. Which page",
    lastPage: isZh ? "最后一页（推荐）" : "Last page (recommended)",
    firstPage: isZh ? "第一页" : "First page",
    specificPage: isZh ? "指定页码" : "Specific page",
    willSign: (n: number) => (isZh ? `将签署到第 ${n} 页` : `Will sign page ${n}`),
    processing: isZh ? "签署中..." : "Signing…",
    signBtn: isZh ? "签署 PDF 并下载" : "Sign PDF & download",
    needSig: isZh ? "请先添加签名" : "Add a signature first",
    tipBatch: isZh
      ? "此工具需要定位签名位置，一次处理一个文件。如需批量处理，可先用「合并 PDF」整合后再操作。"
      : "Signatures are placed per file. For bulk runs, merge files with Merge PDF first.",
  };
  const [pageCount, setPageCount] = useState<number | null>(null);
  const [signature, setSignature] = useState<string | null>(null);
  const [uploadedSig, setUploadedSig] = useState<string | null>(null);
  const [position, setPosition] = useState<string>("bottom-right");
  const [widthPercent, setWidthPercent] = useState(25);
  const [targetPage, setTargetPage] = useState<number>(0); // 0 = 最后一页
  const [isProcessing, setIsProcessing] = useState(false);
  const [progress, setProgress] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [results, setResults] = useState<{ name: string; blob: Blob; size: number }[] | null>(null);

  const activeSignature = useMemo(() => uploadedSig || signature, [signature, uploadedSig]);

  const handleFilesSelected = useCallback((newFiles: File[]) => {
    setFiles(newFiles);
    setError(null);
    setResults(null);
    setPageCount(null);
  }, []);

  const handleClear = useCallback(() => {
    setFiles([]);
    setSignature(null);
    setUploadedSig(null);
    setPageCount(null);
    setTargetPage(0);
    setResults(null);
    setProgress("");
    setError(null);
  }, []);

  // 当文件上传后读取页数
  const handleAnalyze = useCallback(async () => {
    if (files.length === 0) return;
    try {
      const buf = await files[0].arrayBuffer();
      const count = await getPDFPageCount(buf);
      setPageCount(count);
    } catch {
      setPageCount(null);
    }
  }, [files]);

  // 上传图片签名
  const handleSigImage = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const f = e.target.files?.[0];
      if (!f) return;
      const reader = new FileReader();
      reader.onload = () => {
        setUploadedSig(reader.result as string);
        setError(null);
      };
      reader.readAsDataURL(f);
    },
    []
  );

  const handleSign = useCallback(async () => {
    if (files.length === 0) {
      setError(L.noFile);
      return;
    }
    if (!activeSignature) {
      setError(L.noSig);
      return;
    }

    setIsProcessing(true);
    setError(null);
    try {
      setProgress(L.signing);
      const buf = await files[0].arrayBuffer();
      const outBuf = await signPDF(buf, activeSignature, {
        pageNumber: targetPage === 0 ? undefined : targetPage,
        position: position as any,
        widthPercent,
      });
      const blob = new Blob([outBuf], { type: "application/pdf" });
      if (blob.size === 0) throw new Error(L.emptyOut);
      const resultName = files[0].name.replace(/\.pdf$/i, "-signed.pdf");
      setResults([{ name: resultName, blob, size: blob.size }]);
      setProgress("");
    } catch (err: any) {
      console.error("Sign failed:", err);
      setError(friendlyError(err, L.fallback));
    } finally {
      setIsProcessing(false);
      setProgress("");
    }
  }, [files, activeSignature, position, widthPercent, targetPage]);

  return (
    <ToolLayout tool={tool}>
      {!results ? (
        <div className="space-y-6">
          <div className="rounded-xl bg-indigo-50 border border-indigo-100 p-4 text-sm text-indigo-700">
            <p className="font-medium">{L.tipTitle}</p>
            <p className="mt-1 text-indigo-600">
              {L.tipBody1}
            </p>
            <p className="mt-1 text-indigo-600">
              {L.tipBatch}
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
            onRemoveFile={handleClear}
            onClear={handleClear}
          />

          {files.length > 0 && !pageCount && (
            <button
              onClick={handleAnalyze}
              className="w-full rounded-xl border border-indigo-200 bg-indigo-50 px-6 py-2.5 text-sm font-medium text-indigo-700 hover:bg-indigo-100 transition-colors"
            >
              {L.readingPages}
            </button>
          )}

          {pageCount !== null && (
            <div className="rounded-2xl border bg-white p-5 space-y-5 animate-slide-up">
              <p className="text-sm font-medium text-gray-700">
                {L.totalPages(pageCount)}
              </p>

              {/* 签名方式 Tabs */}
              <div>
                <p className="mb-2 text-sm font-medium text-gray-700">{L.step1}</p>
                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-xl border p-4 space-y-3">
                    <p className="text-sm font-medium text-gray-700">{L.drawTab}</p>
                    <SignaturePad
                      value={signature || undefined}
                      onChange={(v) => {
                        setSignature(v);
                        if (v) setUploadedSig(null);
                      }}
                      height={160}
                    />
                  </div>
                  <div className="rounded-xl border p-4 space-y-3">
                    <p className="text-sm font-medium text-gray-700">{L.uploadTab}</p>
                    <label className="flex flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-gray-200 p-6 cursor-pointer hover:border-indigo-400/50 hover:bg-gray-50/50 transition-all min-h-[160px]">
                      <ImagePlus className="h-8 w-8 text-gray-300" />
                      <span className="text-sm text-gray-500">
                        {uploadedSig ? L.sigReplaced : L.sigPick}
                      </span>
                      <input
                        type="file"
                        accept=".png,.jpg,.jpeg"
                        className="hidden"
                        onChange={handleSigImage}
                      />
                    </label>
                    {uploadedSig && (
                      <img
                        src={uploadedSig}
                        alt={L.sigAlt}
                        className="h-20 mx-auto rounded-lg border bg-white object-contain"
                      />
                    )}
                  </div>
                </div>
              </div>

              {/* 位置与尺寸 */}
              <div>
                <p className="mb-2 text-sm font-medium text-gray-700">{L.step2}</p>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-gray-500">
                      {L.sigPos}
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {POSITIONS.map((p) => (
                        <button
                          key={p.id}
                          onClick={() => setPosition(p.id)}
                          className={`px-3 py-1.5 rounded-lg text-sm border transition-all ${
                            position === p.id
                              ? "border-indigo-500 bg-indigo-50 text-indigo-700 font-medium"
                              : "border-gray-200 text-gray-600 hover:border-indigo-300"
                          }`}
                        >
                          {isZh ? p.label : p.labelEn}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-gray-500">
                      {L.sigSize(widthPercent)}
                    </label>
                    <input
                      type="range"
                      min={10}
                      max={50}
                      value={widthPercent}
                      onChange={(e) => setWidthPercent(Number(e.target.value))}
                      className="w-full"
                    />
                  </div>
                </div>
              </div>

              {/* 页码选择 */}
              <div>
                <p className="mb-2 text-sm font-medium text-gray-700">{L.step3}</p>
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => setTargetPage(0)}
                    className={`px-3 py-1.5 rounded-lg text-sm border transition-all ${
                      targetPage === 0
                        ? "border-indigo-500 bg-indigo-50 text-indigo-700 font-medium"
                        : "border-gray-200 text-gray-600 hover:border-indigo-300"
                    }`}
                  >
                    {L.lastPage}
                  </button>
                  <button
                    onClick={() => setTargetPage(1)}
                    className={`px-3 py-1.5 rounded-lg text-sm border transition-all ${
                      targetPage === 1
                        ? "border-indigo-500 bg-indigo-50 text-indigo-700 font-medium"
                        : "border-gray-200 text-gray-600 hover:border-indigo-300"
                    }`}
                  >
                    {L.firstPage}
                  </button>
                  {pageCount > 1 && (
                    <div className="flex items-center gap-1.5">
                      <label className="text-sm text-gray-500">{L.specificPage}</label>
                      <input
                        type="number"
                        min={1}
                        max={pageCount}
                        value={targetPage > 0 ? targetPage : ""}
                        onChange={(e) => {
                          const v = Number(e.target.value);
                          setTargetPage(v >= 1 && v <= pageCount ? v : 0);
                        }}
                        className="w-20 rounded-lg border border-gray-200 px-2 py-1.5 text-sm text-center"
                      />
                    </div>
                  )}
                </div>
                {targetPage > 0 && (
                  <p className="mt-1 text-xs text-gray-400 flex items-center gap-1">
                    <Move className="h-3 w-3" /> {L.willSign(targetPage)}
                  </p>
                )}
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
              onClick={handleSign}
              disabled={isProcessing || !activeSignature}
              className="w-full rounded-xl bg-gradient-to-r from-indigo-500 to-indigo-600 px-6 py-3.5 text-base font-semibold text-white shadow-sm hover:from-indigo-600 hover:to-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all active:scale-[0.99]"
            >
              {isProcessing ? (
                <span className="flex items-center justify-center gap-2">
                  <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                  {progress || L.processing}
                </span>
              ) : activeSignature ? (
                L.signBtn
              ) : (
                L.needSig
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

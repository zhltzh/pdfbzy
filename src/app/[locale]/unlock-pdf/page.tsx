"use client";

import { useState, useCallback } from "react";
import { ToolLayout } from "@/components/tools/tool-layout";
import { FileUpload } from "@/components/tools/file-upload";
import { PasswordInput } from "@/components/tools/password-input";
import { ResultDownload } from "@/components/tools/result-download";
import { getToolBySlug } from "@/config/tools";
import { useLocale } from "next-intl";
import { unprotectPDF, checkPDFEncryption } from "@/lib/pdf-client";
import { Unlock, ShieldAlert, ShieldCheck } from "lucide-react";

const tool = getToolBySlug("unlock-pdf")!;

export default function UnlockPdfPage() {
  const [files, setFiles] = useState<File[]>([]);
  const locale = useLocale();
  const isZh = locale === "zh";
  const L = {
    notPdf: isZh ? "不是有效 PDF" : "Not a valid PDF",
    decrypting: (n: string) => (isZh ? `正在解密 ${n}...` : `Unlocking ${n}…`),
    emptyOut: isZh ? "解密后为空" : "Output is empty",
    outName: (n: string) => (isZh ? `${n}-已解锁.pdf` : `${n}-unlocked.pdf`),
    allFailed: isZh ? "所有文件都解密失败，请确认密码是否正确。" : "All files failed to unlock. Please double-check the password.",
    someFailed: (n: number, names: string) =>
      isZh ? `${n} 个文件解密失败：${names}。其余已成功。` : `${n} file${n > 1 ? "s" : ""} failed: ${names}. The rest succeeded.`,
    join: isZh ? "、" : ", ",
    wrongPwd: isZh ? "密码错误，无法解密该文件。请确认输入的密码正确。" : "Wrong password. Please check and try again.",
    noPwd: isZh ? "请输入打开密码后再尝试解密。" : "Enter the open password before unlocking.",
    newStructure: isZh
      ? "该文件使用了较新的压缩结构（PDF 1.5+），浏览器端暂无法解密。建议使用桌面端软件处理。"
      : "This file uses a newer compression structure (PDF 1.5+) that the browser cannot unlock yet. Please use desktop software.",
    corrupt: isZh ? "文件已损坏或无法读取，请确认文件是有效的 PDF 格式。" : "The file is damaged or unreadable. Please make sure it is a valid PDF.",
    fallback: isZh ? "解密失败，请确保文件是有效的 PDF 格式。" : "Unlock failed. Make sure the file is a valid PDF.",
    noFile: isZh ? "请先选择一个 PDF 文件。" : "Select a PDF file first.",
    lockedFile: isZh ? "该文件有密码保护，请输入打开密码。" : "This file is password-protected. Enter the open password.",
    cantReadTitle: isZh ? "无法读取该文件" : "Could not read this file",
    cantReadBody: isZh ? "文件可能已损坏或不是有效的 PDF，请确认后重试。" : "The file may be damaged or not a valid PDF. Please check and retry.",
    lockedTitle: isZh ? "检测到密码保护" : "Password protected",
    lockedBody: isZh ? "{L.lockedBody}" : "This PDF is protected. Enter the correct open password to unlock it.",
    plainTitle: isZh ? "文件未加密" : "Not encrypted",
    plainBody: isZh ? "{L.plainBody}" : "This PDF has no open password. Click the button below to strip any editing restrictions.",
    pwdLabel: isZh ? "打开密码" : "Open password",
    pwdPh: isZh ? "输入 PDF 的打开密码" : "Enter the PDF's open password",
    processing: isZh ? "处理中..." : "Processing…",
    unlockBtn: isZh ? "解密 PDF" : "Unlock PDF",
    dropHint: isZh ? "未加密的文件会立即开始解锁" : "Unencrypted files unlock instantly",
  };
  const [password, setPassword] = useState("");
  const [encryptionStatus, setEncryptionStatus] = useState<{
    checked: boolean;
    isEncrypted: boolean;
    checkFailed?: boolean;
  }>({ checked: false, isEncrypted: false });
  const [isProcessing, setIsProcessing] = useState(false);
  const [results, setResults] = useState<
    { name: string; blob: Blob; size: number }[] | null
  >(null);
  const [progress, setProgress] = useState("");
  const [error, setError] = useState<string | null>(null);

  const handleFilesSelected = useCallback(async (newFiles: File[]) => {
    setFiles((prev) => {
      const merged = [...prev, ...newFiles.filter(
        (f) => !prev.some((p) => p.name === f.name && p.size === f.size)
      )];
      return merged.slice(0, 10);
    });
    setError(null);
    setResults(null);
    setPassword("");
    setEncryptionStatus({ checked: false, isEncrypted: false });
    if (newFiles.length > 0) {
      try {
        const buffer = await newFiles[0].arrayBuffer();
        const info = await checkPDFEncryption(buffer);
        setEncryptionStatus({ checked: true, isEncrypted: info.isEncrypted });
      } catch {
        // 无法解析（损坏/非 PDF）时不要误判为"加密"，置为检测失败
        setEncryptionStatus({ checked: true, isEncrypted: false, checkFailed: true });
      }
    }
  }, []);

  const handleRemoveFile = useCallback((index: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  }, []);

  const handleClear = useCallback(() => {
    setFiles([]);
    setPassword("");
    setEncryptionStatus({ checked: false, isEncrypted: false });
    setResults(null);
    setProgress("");
    setError(null);
  }, []);

  const runUnlock = useCallback(async (targetFiles: File[], pwd: string, append = false) => {
    setIsProcessing(true);
    setError(null);

    try {
      const out: { name: string; blob: Blob; size: number }[] = [];
      const failed: string[] = [];

      for (let fi = 0; fi < targetFiles.length; fi++) {
        const file = targetFiles[fi];
        const prefix = targetFiles.length > 1 ? `[${fi + 1}/${targetFiles.length}] ` : "";
        try {
          const header = await file.slice(0, 5).text();
          if (!header.includes("%PDF")) throw new Error(L.notPdf);

          setProgress(`${prefix}${L.decrypting(file.name)}`);
          const buffer = await file.arrayBuffer();
          const resultBytes = await unprotectPDF(buffer, pwd);

          const blob = new Blob([resultBytes], { type: "application/pdf" });
          if (blob.size === 0) throw new Error(L.emptyOut);

          out.push({
            name: L.outName(file.name.replace(/\.pdf$/i, "")),
            blob,
            size: blob.size,
          });
        } catch (inner: any) {
          failed.push(file.name);
        }
      }

      if (out.length === 0) {
        throw new Error(L.allFailed);
      }
      setResults((prev) => (append && prev ? [...prev, ...out] : out));
      if (failed.length > 0) {
        setError(L.someFailed(failed.length, failed.join(L.join)));
      }
      setProgress("");
    } catch (err: any) {
      console.error("Unlock PDF failed:", err);
      const msg = err?.message || "";
      if (msg.includes("WRONG_PASSWORD")) {
        setError(L.wrongPwd);
      } else if (msg.includes("INVALID_PASSWORD")) {
        setError(L.noPwd);
      } else if (msg.includes("XREF_STREAM_UNSUPPORTED")) {
        setError(L.newStructure);
      } else if (msg.includes("CORRUPT_PDF") || msg.includes("损坏") || msg.includes("无法读取")) {
        setError(L.corrupt);
      } else {
        setError(msg || L.fallback);
      }
    } finally {
      setIsProcessing(false);
      setProgress("");
    }
  }, []);

  const handleUnlock = useCallback(async () => {
    if (files.length === 0) {
      setError(L.noFile);
      return;
    }
    if (encryptionStatus.isEncrypted && !password) {
      setError(L.lockedFile);
      return;
    }
    await runUnlock(files, password);
  }, [files, password, encryptionStatus.isEncrypted, runUnlock]);

  /**
   * 从结果页拖入新文件：未加密时直接开始处理，结果追加到现有列表。
   * 若检测到加密，退回只填文件，由用户输入密码后再点按钮。
   */
  const handleDropAndRun = useCallback(
    async (dropped: File[]) => {
      if (isProcessing) return;
      const next = dropped.slice(0, 10);
      if (next.length === 0) return;
      setFiles(next);
      setError(null);
      setPassword("");

      let isEncrypted = false;
      try {
        const buffer = await next[0].arrayBuffer();
        const info = await checkPDFEncryption(buffer);
        isEncrypted = info.isEncrypted;
        setEncryptionStatus({ checked: true, isEncrypted });
      } catch {
        // 无法解析（损坏/非 PDF）时不要误判为"加密"，置为检测失败
        setEncryptionStatus({ checked: true, isEncrypted: false, checkFailed: true });
        // 无法自动处理：回到上传区
        setResults(null);
        return;
      }

      if (isEncrypted) {
        // 需要用户输入密码：回到上传区
        setResults(null);
        return;
      }
      await runUnlock(next, "", true);
    },
    [isProcessing, runUnlock]
  );

  return (
    <ToolLayout tool={tool}>
      {!results ? (
        <div className="space-y-6">
          <FileUpload
            onFilesSelected={handleFilesSelected}
            multiple
            accept=".pdf"
            acceptDescription="PDF"
            maxFiles={10}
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

          {files.length > 0 && (
            <div className="animate-slide-up space-y-4">
              <div className="rounded-2xl border bg-white p-5 space-y-4">
                {/* 加密状态提示 */}
                {encryptionStatus.checked && (
                  encryptionStatus.checkFailed ? (
                    <div className="rounded-lg bg-red-50 border border-red-100 px-4 py-3 text-sm text-red-700 flex items-start gap-2">
                      <ShieldAlert className="h-5 w-5 flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="font-medium">{L.cantReadTitle}</p>
                        <p className="mt-0.5 text-red-600">
                          文件可能已损坏或不是有效的 PDF，请确认后重试。
                        </p>
                      </div>
                    </div>
                  ) : encryptionStatus.isEncrypted ? (
                    <div className="rounded-lg bg-amber-50 border border-amber-100 px-4 py-3 text-sm text-amber-700 flex items-start gap-2">
                      <ShieldAlert className="h-5 w-5 flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="font-medium">{L.lockedTitle}</p>
                        <p className="mt-0.5 text-amber-600">
                          {L.lockedBody}
                        </p>
                      </div>
                    </div>
                  ) : (
                    <div className="rounded-lg bg-green-50 border border-green-100 px-4 py-3 text-sm text-green-700 flex items-start gap-2">
                      <ShieldCheck className="h-5 w-5 flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="font-medium">{L.plainTitle}</p>
                        <p className="mt-0.5 text-green-600">
                          {L.plainBody}
                        </p>
                      </div>
                    </div>
                  )
                )}

                {encryptionStatus.isEncrypted && (
                  <PasswordInput
                    value={password}
                    onChange={setPassword}
                    label={L.pwdLabel}
                    placeholder={L.pwdPh}
                    id="unlock-password"
                    showStrength={false}
                    autoComplete="current-password"
                  />
                )}
              </div>

              <button
                onClick={handleUnlock}
                disabled={isProcessing || (encryptionStatus.isEncrypted && !password)}
                className="w-full rounded-xl bg-gradient-to-r from-teal-500 to-teal-600 px-6 py-3.5 text-base font-semibold text-white shadow-sm hover:from-teal-600 hover:to-teal-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all active:scale-[0.99]"
              >
                {isProcessing ? (
                  <span className="flex items-center justify-center gap-2">
                    <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                    {progress || L.processing}
                  </span>
                ) : (
                  <span className="flex items-center justify-center gap-2">
                    <Unlock className="h-4 w-4" />
                    解密 PDF
                  </span>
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

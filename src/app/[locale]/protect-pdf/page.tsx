"use client";

import { useState, useCallback, useRef, useEffect } from "react";
import { friendlyError } from "@/lib/utils";
import { ToolLayout } from "@/components/tools/tool-layout";
import { FileUpload } from "@/components/tools/file-upload";
import { PasswordInput } from "@/components/tools/password-input";
import { ResultDownload } from "@/components/tools/result-download";
import { getToolBySlug } from "@/config/tools";
import { useLocale } from "next-intl";
import { protectPDF, checkPDFEncryption } from "@/lib/pdf-client";
import { Lock } from "lucide-react";

const tool = getToolBySlug("protect-pdf")!;

const MAX_FILES = 10;

export default function ProtectPdfPage() {
  const [files, setFiles] = useState<File[]>([]);
  const locale = useLocale();
  const isZh = locale === "zh";
  const L = {
    alreadyLocked: isZh
      ? "该文件已有密码保护。如需重新加密，请先使用「解密 PDF」工具解锁后再操作。"
      : "This file is already protected. To re-encrypt, unlock it first with the Unlock PDF tool.",
    noFile: isZh ? "请先选择一个 PDF 文件。" : "Select a PDF file first.",
    noPwd: isZh ? "请设置加密密码。" : "Set a password first.",
    mismatch: isZh ? "两次输入的密码不一致，请重新确认。" : "The two passwords do not match. Please re-enter them.",
    tooShort: isZh ? "密码长度至少 6 位，建议使用更复杂的密码。" : "Passwords must be at least 6 characters — longer is better.",
    notPdf: isZh ? "不是有效 PDF" : "Not a valid PDF",
    encrypting: (n: string) => (isZh ? `正在加密 ${n}...` : `Encrypting ${n}…`),
    emptyOut: isZh ? "加密后为空" : "Output is empty",
    outName: (n: string) => (isZh ? `${n}-加密.pdf` : `${n}-protected.pdf`),
    allFailed: isZh ? "所有文件都加密失败。" : "All files failed to encrypt.",
    someFailed: (n: number, names: string) =>
      isZh ? `${n} 个文件加密失败：${names}。其余已成功。` : `${n} file${n > 1 ? "s" : ""} failed: ${names}. The rest succeeded.`,
    join: isZh ? "、" : ", ",
    fallback: isZh ? "加密失败，请确保文件是有效的 PDF 格式。" : "Encryption failed. Make sure the file is a valid PDF.",
    pwdLabel: isZh ? "打开密码" : "Open password",
    pwdPh: isZh ? "设置打开文档所需的密码" : "Set the password to open the document",
    confirmLabel: isZh ? "确认密码" : "Confirm password",
    confirmPh: isZh ? "再次输入密码" : "Re-enter the password",
    aesNote: isZh
      ? "加密采用 AES-256 位算法，密码一旦设置无法找回，请务必妥善保管。"
      : "Encryption uses AES-256. The password cannot be recovered — keep it safe.",
    processing: isZh ? "处理中..." : "Processing…",
    encryptN: (n: number) => (isZh ? `加密 ${n} 个 PDF` : `Encrypt ${n} PDF${n > 1 ? "s" : ""}`),
    encryptOne: isZh ? "加密 PDF" : "Encrypt PDF",
    dropHint: isZh ? "将使用当前密码" : "Same password",
  };
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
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

  const handleFilesSelected = useCallback(
    async (newFiles: File[]) => {
      setFiles((prev) => {
        const merged = [...prev, ...newFiles.filter(
          (f) => !prev.some((p) => p.name === f.name && p.size === f.size)
        )];
        return merged.slice(0, MAX_FILES);
      });
      setError(null);
      setResults(null);
      // 检测文件是否已加密
      if (newFiles.length > 0) {
        try {
          const buffer = await newFiles[0].arrayBuffer();
          const info = await checkPDFEncryption(buffer);
          if (info.isEncrypted) {
            setError(L.alreadyLocked);
          }
        } catch {
          // 忽略解析失败，由加密流程兜底报错
        }
      }
    },
    []
  );

  const handleRemoveFile = useCallback((index: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  }, []);

  const handleClear = useCallback(() => {
    setFiles([]);
    setPassword("");
    setConfirmPassword("");
    setResults(null);
    setProgress("");
    setError(null);
  }, []);

  const runProtect = useCallback(
    async (targetFiles: File[], append = false) => {
      if (targetFiles.length === 0) {
        setError(L.noFile);
        return;
      }
      if (!password) {
        setError(L.noPwd);
        return;
      }
      if (password !== confirmPassword) {
        setError(L.mismatch);
        return;
      }
      if (password.length < 6) {
        setError(L.tooShort);
        return;
      }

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

            setProgress(`${prefix}${L.encrypting(file.name)}`);
            const buffer = await file.arrayBuffer();
            const resultBytes = await protectPDF(buffer, password);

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

        if (out.length === 0) throw new Error(L.allFailed);
        setResults((prev) => (append && prev ? [...prev, ...out] : out));
        if (failed.length > 0) {
          setError(L.someFailed(failed.length, failed.join(L.join)));
        }
        setProgress("");
      } catch (err: any) {
        console.error("Protect PDF failed:", err);
        setError(friendlyError(err, L.fallback));
      } finally {
        setIsProcessing(false);
        setProgress("");
      }
    },
    [password, confirmPassword]
  );

  const handleProtect = useCallback(() => runProtect(files), [runProtect, files]);

  /**
   * 从结果页拖入新文件：沿用当前密码直接加密，结果追加到现有列表。
   * 密码不完整或文件已加密时，退回只填文件（需用户确认参数后再点按钮）。
   */
  const handleDropAndRun = useCallback(
    async (dropped: File[]) => {
      if (isProcessing) return;
      const next = dropped.slice(0, MAX_FILES);
      if (next.length === 0) return;
      setFiles(next);
      setError(null);

      const passwordReady =
        !!password && password === confirmPassword && password.length >= 6;
      if (!passwordReady) {
        // 无法自动处理：回到上传区让用户补全密码
        setResults(null);
        return;
      }

      try {
        const buffer = await next[0].arrayBuffer();
        const info = await checkPDFEncryption(buffer);
        if (info.isEncrypted) {
          setResults(null);
          setError(L.alreadyLocked);
          return;
        }
      } catch {
        // 忽略解析失败，由加密流程兜底报错
      }

      void runProtect(next, true);
    },
    [isProcessing, password, confirmPassword, runProtect]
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
            maxFiles={MAX_FILES}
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
            <div ref={actionRef} className="animate-slide-up space-y-4">
              <div className="rounded-2xl border bg-white p-5 space-y-4">
                <PasswordInput
                  value={password}
                  onChange={setPassword}
                  label={L.pwdLabel}
                  placeholder={L.pwdPh}
                  id="password"
                  autoComplete="new-password"
                />
                <PasswordInput
                  value={confirmPassword}
                  onChange={setConfirmPassword}
                  confirmValue={password}
                  label={L.confirmLabel}
                  placeholder={L.confirmPh}
                  id="confirm-password"
                  showStrength={false}
                  autoComplete="new-password"
                />
                <div className="rounded-lg bg-gray-50 px-4 py-3 text-xs text-gray-500">
                  <p className="flex items-center gap-1.5">
                    <Lock className="h-3.5 w-3.5" />
                    {L.aesNote}
                  </p>
                </div>
              </div>

              <button
                onClick={handleProtect}
                disabled={
                  isProcessing ||
                  !password ||
                  password.length < 6 ||
                  !confirmPassword ||
                  password !== confirmPassword
                }
                className="w-full rounded-xl bg-gradient-to-r from-gray-600 to-gray-700 px-6 py-3.5 text-base font-semibold text-white shadow-sm hover:from-gray-700 hover:to-gray-800 disabled:opacity-50 disabled:cursor-not-allowed transition-all active:scale-[0.99]"
              >
                {isProcessing ? (
                  <span className="flex items-center justify-center gap-2">
                    <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                    {progress || L.processing}
                  </span>
                ) : (
                  <span className="flex items-center justify-center gap-2">
                    <Lock className="h-4 w-4" />
                    {files.length > 1 ? L.encryptN(files.length) : L.encryptOne}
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

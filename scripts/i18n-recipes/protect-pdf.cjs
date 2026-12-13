/** protect-pdf 双语配方 */
const L = `  const locale = useLocale();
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
    encrypting: (n: string) => (isZh ? \`正在加密 \${n}...\` : \`Encrypting \${n}…\`),
    emptyOut: isZh ? "加密后为空" : "Output is empty",
    outName: (n: string) => (isZh ? \`\${n}-加密.pdf\` : \`\${n}-protected.pdf\`),
    allFailed: isZh ? "所有文件都加密失败。" : "All files failed to encrypt.",
    someFailed: (n: number, names: string) =>
      isZh ? \`\${n} 个文件加密失败：\${names}。其余已成功。\` : \`\${n} file\${n > 1 ? "s" : ""} failed: \${names}. The rest succeeded.\`,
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
    encryptN: (n: number) => (isZh ? \`加密 \${n} 个 PDF\` : \`Encrypt \${n} PDF\${n > 1 ? "s" : ""}\`),
    encryptOne: isZh ? "加密 PDF" : "Encrypt PDF",
    dropHint: isZh ? "将使用当前密码" : "Same password",
  };
`;

module.exports = {
  anchor: `  const [files, setFiles] = useState<File[]>([]);`,
  L,
  importLine: {
    find: `import { getToolBySlug } from "@/config/tools";`,
    add: `\nimport { useLocale } from "next-intl";`,
  },
  replaces: [
    ['setError("该文件已有密码保护。如需重新加密，请先使用「解密 PDF」工具解锁后再操作。");', `setError(L.alreadyLocked);`],
    ['setError("请先选择一个 PDF 文件。");', `setError(L.noFile);`],
    ['setError("请设置加密密码。");', `setError(L.noPwd);`],
    ['setError("两次输入的密码不一致，请重新确认。");', `setError(L.mismatch);`],
    ['setError("密码长度至少 6 位，建议使用更复杂的密码。");', `setError(L.tooShort);`],
    ['throw new Error("不是有效 PDF")', `throw new Error(L.notPdf)`],
    ['setProgress(`${prefix}正在加密 ${file.name}...`);', 'setProgress(`${prefix}${L.encrypting(file.name)}`);'],
    ['throw new Error("加密后为空")', `throw new Error(L.emptyOut)`],
    ['name: `${file.name.replace(/\\.pdf$/i, "")}-加密.pdf`,', 'name: L.outName(file.name.replace(/\\.pdf$/i, "")),'],
    ['throw new Error("所有文件都加密失败。");', `throw new Error(L.allFailed);`],
    ['`${failed.length} 个文件加密失败：${failed.join("、")}。其余已成功。`', 'L.someFailed(failed.length, failed.join(L.join))'],
    ['friendlyError(err, "加密失败，请确保文件是有效的 PDF 格式。")', 'friendlyError(err, L.fallback)'],
    ['label="打开密码"', 'label={L.pwdLabel}'],
    ['placeholder="设置打开文档所需的密码"', 'placeholder={L.pwdPh}'],
    ['label="确认密码"', 'label={L.confirmLabel}'],
    ['placeholder="再次输入密码"', 'placeholder={L.confirmPh}'],
    ['{progress || "处理中..."}', '{progress || L.processing}'],
    ['{files.length > 1 ? `加密 ${files.length} 个 PDF` : "加密 PDF"}', '{files.length > 1 ? L.encryptN(files.length) : L.encryptOne}'],
    ['dropHint="将使用当前密码"', 'dropHint={L.dropHint}'],
  ],
};

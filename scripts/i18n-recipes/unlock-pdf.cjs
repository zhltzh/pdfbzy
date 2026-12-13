/** unlock-pdf 双语配方 */
const L = `  const locale = useLocale();
  const isZh = locale === "zh";
  const L = {
    notPdf: isZh ? "不是有效 PDF" : "Not a valid PDF",
    decrypting: (n: string) => (isZh ? \`正在解密 \${n}...\` : \`Unlocking \${n}…\`),
    emptyOut: isZh ? "解密后为空" : "Output is empty",
    outName: (n: string) => (isZh ? \`\${n}-已解锁.pdf\` : \`\${n}-unlocked.pdf\`),
    allFailed: isZh ? "所有文件都解密失败，请确认密码是否正确。" : "All files failed to unlock. Please double-check the password.",
    someFailed: (n: number, names: string) =>
      isZh ? \`\${n} 个文件解密失败：\${names}。其余已成功。\` : \`\${n} file\${n > 1 ? "s" : ""} failed: \${names}. The rest succeeded.\`,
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
    lockedBody: isZh ? "该 PDF 文件受密码保护，请输入正确的打开密码以解锁。" : "This PDF is protected. Enter the correct open password to unlock it.",
    plainTitle: isZh ? "文件未加密" : "Not encrypted",
    plainBody: isZh ? "该 PDF 文件没有打开密码，点击下方按钮即可移除可能的编辑限制。" : "This PDF has no open password. Click the button below to strip any editing restrictions.",
    pwdLabel: isZh ? "打开密码" : "Open password",
    pwdPh: isZh ? "输入 PDF 的打开密码" : "Enter the PDF's open password",
    processing: isZh ? "处理中..." : "Processing…",
    unlockBtn: isZh ? "解密 PDF" : "Unlock PDF",
    dropHint: isZh ? "未加密的文件会立即开始解锁" : "Unencrypted files unlock instantly",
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
    ['throw new Error("不是有效 PDF")', `throw new Error(L.notPdf)`],
    ['setProgress(`${prefix}正在解密 ${file.name}...`);', 'setProgress(`${prefix}${L.decrypting(file.name)}`);'],
    ['throw new Error("解密后为空")', `throw new Error(L.emptyOut)`],
    ['name: `${file.name.replace(/\\.pdf$/i, "")}-已解锁.pdf`,', 'name: L.outName(file.name.replace(/\\.pdf$/i, "")),'],
    ['throw new Error("所有文件都解密失败，请确认密码是否正确。");', `throw new Error(L.allFailed);`],
    ['`${failed.length} 个文件解密失败：${failed.join("、")}。其余已成功。`', 'L.someFailed(failed.length, failed.join(L.join))'],
    ['setError("密码错误，无法解密该文件。请确认输入的密码正确。");', `setError(L.wrongPwd);`],
    ['setError("请输入打开密码后再尝试解密。");', `setError(L.noPwd);`],
    ['setError("该文件使用了较新的压缩结构（PDF 1.5+），浏览器端暂无法解密。建议使用桌面端软件处理。");', `setError(L.newStructure);`],
    ['setError("文件已损坏或无法读取，请确认文件是有效的 PDF 格式。");', `setError(L.corrupt);`],
    ['setError(msg || "解密失败，请确保文件是有效的 PDF 格式。");', 'setError(msg || L.fallback);'],
    ['setError("请先选择一个 PDF 文件。");', `setError(L.noFile);`],
    ['setError("该文件有密码保护，请输入打开密码。");', `setError(L.lockedFile);`],
    ['<p className="font-medium">无法读取该文件</p>', '<p className="font-medium">{L.cantReadTitle}</p>'],
    ['<p className="font-medium">检测到密码保护</p>', '<p className="font-medium">{L.lockedTitle}</p>'],
    ['<p className="font-medium">文件未加密</p>', '<p className="font-medium">{L.plainTitle}</p>'],
    ['label="打开密码"', 'label={L.pwdLabel}'],
    ['placeholder="输入 PDF 的打开密码"', 'placeholder={L.pwdPh}'],
    ['{progress || "处理中..."}', '{progress || L.processing}'],
    ['dropHint="未加密的文件会立即开始解锁"', 'dropHint={L.dropHint}'],
  ],
};

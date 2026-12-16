import type { Metadata } from "next";
import { getGuideBySlug, getGuideMetadata } from "@/config/guides";
import { GuideArticle, GuideToolCta } from "@/components/guides/guide-article";

const guide = getGuideBySlug("remove-pdf-password")!;

const faqZh = [
  {
    q: "不知道打开密码能解密吗？",
    a: "不能。工具需要正确的打开密码才能生成无密码副本，不提供破解、字典攻击或绕过验证的功能。",
  },
  {
    q: "只有编辑限制、没有打开密码，也要输密码吗？",
    a: "不需要。检测到文件可以直接打开时会跳过密码输入，直接移除编辑、打印、复制等限制。",
  },
  {
    q: "解密后为什么属性里还显示安全设置？",
    a: "部分阅读器会缓存文件属性。重新打开新下载的文件即可确认，正常情况下属性中已无加密。",
  },
  {
    q: "解密会降低画质吗？",
    a: "不会。只移除安全设置，不重新压缩页面内容，文字和图片质量保持不变。",
  },
  {
    q: "解密收费吗？",
    a: "Aixuno PDF（pdf.aixuno.com）免费，无次数限制。文件在浏览器本地处理，不会上传到服务器。",
  },
];

const faqEn = [
  {
    q: "Can it decrypt without knowing the open password?",
    a: "No. The tool needs the correct open password to produce a password-free copy — no cracking, dictionary attacks or verification bypasses.",
  },
  {
    q: "My file only has edit restrictions and no open password — do I still enter a password?",
    a: "No. When the file opens directly, the tool skips the password prompt and strips the edit/print/copy restrictions right away.",
  },
  {
    q: "Why does the file still show security settings in properties?",
    a: "Some readers cache file properties. Reopen the newly downloaded copy — normally no encryption remains.",
  },
  {
    q: "Does unlocking reduce quality?",
    a: "No. Only security settings are removed; page content isn't re-compressed, so text and image quality are unchanged.",
  },
  {
    q: "Is unlocking paid?",
    a: "Aixuno PDF (pdf.aixuno.com) is free with no usage caps. Files are processed locally in your browser and never uploaded.",
  },
];

type Props = { params: { locale: string } };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return getGuideMetadata("remove-pdf-password", params.locale);
}

export default function RemovePdfPasswordPage({ params }: Props) {
  const isZh = params.locale === "zh";
  return (
    <GuideArticle guide={guide} locale={params.locale} faq={isZh ? faqZh : faqEn}>
      {isZh ? <ZhBody /> : <EnBody />}
    </GuideArticle>
  );
}

function ZhBody() {
  return (
    <>
      <p>
        PDF 打不开、或者能打开但不能编辑打印，说的其实是两种不同的密码。搞清楚是哪一种，才知道能不能删、怎么删。下面分别说明打开密码和权限限制的处理方法，以及工具的能力边界，避免在「破解」上浪费时间。
      </p>

      <h2>先分清两种「密码」</h2>
      <h3>打开密码（用户密码）</h3>
      <p>
        每次打开文件都要输入密码。没有密码就无法读取内容，任何工具都不能「无中生有」地解开，包括本站工具。你必须是文件的合法持有者，并且知道密码。
      </p>
      <h3>权限密码（所有者密码 / 限制）</h3>
      <p>
        文件能直接打开，但被禁止编辑、打印、复制或提取页面。这类限制很多阅读器会直接忽略，工具也可以移除限制、生成一份无限制副本，不需要知道任何密码。
      </p>

      <h2>情况一：能打开，但改不了、印不了</h2>
      <p>
        这类文件只有权限限制。上传后，工具通常能检测到「没有打开密码」，点击按钮即可移除限制：
      </p>
      <ol>
        <li>打开「解密 PDF」工具。</li>
        <li>上传受限的 PDF。如果文件没有打开密码，页面会提示可直接移除编辑限制。</li>
        <li>点击解密，下载无限制的副本。</li>
        <li>
          之后就能正常编辑、打印、复制，或继续
          <a href="/merge-pdf">合并</a>、加
          <a href="/watermark-pdf">水印</a>。
        </li>
      </ol>

      <h2>情况二：每次打开都要输密码</h2>
      <p>
        需要输入正确的打开密码。工具不会破解、不会绕过密码，只做「验证密码后另存为无密码版本」。操作如下：
      </p>
      <ol>
        <li>上传加密 PDF，工具会检测到加密状态并提示输入密码。</li>
        <li>在「打开密码」输入框中填写密码。</li>
        <li>点击解密。密码错误会明确提示，不会生成损坏的中间文件。</li>
        <li>下载解密后的 PDF，原加密文件不受影响。</li>
      </ol>

      <GuideToolCta
        href="/unlock-pdf"
        label="解密 PDF（移除密码与权限限制）"
        description="支持打开密码验证与权限限制移除，浏览器本地处理，文件不上传。"
        locale="zh"
      />

      <h2>关于合法性和安全边界</h2>
      <p>
        只处理自己拥有或已获授权处理的文件。删除他人文件的密码保护可能涉及侵权，本站不提供密码破解、字典攻击或绕过验证的功能。对于忘记密码的文件，正确做法是联系文件作者或发行方重新获取，而不是寻找「破解工具」——网上所谓的破解服务，很多是木马或诈骗。
      </p>
      <p>
        另外，解密后的文件不再有密码保护，转发前请确认接收方和传输渠道安全。需要重新保护时，用
        <a href="/protect-pdf">加密 PDF</a>
        设置新的打开密码（至少 6 位）。
      </p>

      <h2>解密后文件会变吗</h2>
      <p>
        页面内容、画质、书签和表单一般保持不变，只是移除了安全设置。个别文件如果使用了特殊的数字签名或证书加密，解密可能导致签名失效，这类文件建议保留原件，仅在需要编辑时使用副本。
      </p>
      <p>
        最后提醒一点：PDF 的限制不是保密手段。真正的敏感信息应使用打开密码，并在传输时走可信渠道；仅靠「禁止复制」挡不住截图，也挡不住 OCR。
      </p>
    </>
  );
}

function EnBody() {
  return (
    <>
      <p>
        A PDF that won't open, versus one that opens but won't let you edit or print — those are
        two different passwords. Knowing which one you're facing tells you whether it can be
        removed and how. Below: handling for both the open password and permission restrictions,
        plus the tool's honest limits, so you never waste time on “cracking”.
      </p>

      <h2>Two different “passwords”</h2>
      <h3>Open password (user password)</h3>
      <p>
        Required every time the file opens. Without it the content is unreadable, and no tool can
        conjure it away — this one included. You must legitimately own the file and know the
        password.
      </p>
      <h3>Permission password (owner password / restrictions)</h3>
      <p>
        The file opens freely but blocks editing, printing, copying or page extraction. Many
        readers ignore these flags anyway, and the tool can strip them into an unrestricted copy —
        no password needed at all.
      </p>

      <h2>Case 1: opens fine, but can't edit or print</h2>
      <p>
        These files carry only permission restrictions. On upload the tool detects there's no open
        password, and one click removes the restrictions:
      </p>
      <ol>
        <li>Open the “Unlock PDF” tool.</li>
        <li>Upload the restricted PDF. Without an open password, the page says restrictions can be
        removed directly.</li>
        <li>Click Unlock and download the unrestricted copy.</li>
        <li>
          From there, edit, print and copy normally — or continue with
          <a href="/merge-pdf">merging</a> or adding a
          <a href="/watermark-pdf">watermark</a>.
        </li>
      </ol>

      <h2>Case 2: asks for a password on every open</h2>
      <p>
        The correct open password is required. The tool neither cracks nor bypasses — it only
        verifies the password and saves a password-free version:
      </p>
      <ol>
        <li>Upload the encrypted PDF; the tool detects encryption and prompts for the password.</li>
        <li>Enter it in the “Open password” field.</li>
        <li>Click Unlock. A wrong password is reported clearly — no corrupted in-between files.</li>
        <li>Download the unlocked PDF; the original encrypted file is untouched.</li>
      </ol>

      <GuideToolCta
        href="/unlock-pdf"
        label="Unlock PDF (remove passwords and restrictions)"
        description="Verifies open passwords and strips permission restrictions — all local, nothing uploaded."
        locale="en"
      />

      <h2>Legality and safety boundaries</h2>
      <p>
        Only process files you own or are authorized to handle. Removing password protection from
        other people's files may infringe their rights; this site offers no cracking, dictionary
        attacks or verification bypasses. Forgot the password? Contact the author or issuer for a
        fresh copy — “cracker” services online are frequently malware or scams.
      </p>
      <p>
        Also note: the unlocked file has no protection anymore. Confirm the recipient and transport
        channel before forwarding. To re-protect, set a new open password (6+ characters) with
        <a href="/protect-pdf">Protect PDF</a>.
      </p>

      <h2>Does the file change after unlocking?</h2>
      <p>
        Page content, quality, bookmarks and forms normally stay identical — only the security
        settings are gone. A few files using special digital signatures or certificate encryption
        may lose the signature when unlocked; for those, keep the original and work on the copy
        when editing is needed.
      </p>
      <p>
        One last reminder: PDF restrictions are not a confidentiality mechanism. For genuinely
        sensitive information use an open password plus a trusted transport channel — “copy
        disabled” stops neither screenshots nor OCR.
      </p>
    </>
  );
}

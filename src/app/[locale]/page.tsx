"use client";

import {
  ArrowRight,
  FileText,
  Shield,
  Zap,
  Globe,
  Star,
  ChevronRight,
  ChevronDown,
  Sparkles,
  Upload,
  Download,
  MousePointerClick,
  FilePlus2,
  FileStack,
  FileType2,
  PenLine,
  FileArchive,
  FileKey2,
  Layers,
  BadgeCheck,
  Lock,
  UserCheck,
  type LucideIcon,
} from "lucide-react";
import { useLocale } from "next-intl";
import { availableTools, categories, type ToolDefinition } from "@/config/tools";
import { BUILT_TOOL_SLUGS, BUILT_TOOL_COUNT } from "@/config/built-tools";
import { categoryText, toolText } from "@/lib/i18n-tool";
import { Link } from "@/i18n/navigation";
import { Reveal } from "@/components/reveal";

const builtTools = availableTools.filter((t) =>
  BUILT_TOOL_SLUGS.includes(t.slug as (typeof BUILT_TOOL_SLUGS)[number])
);

function ToolCard({ tool, locale }: { tool: ToolDefinition; locale: string }) {
  const copy = toolText(tool, locale);
  return (
    <Link
      href={`/${tool.slug}` as never}
      className="group relative flex flex-col items-center rounded-2xl border-2 border-transparent bg-white p-6 shadow-sm transition-all hover:shadow-lg hover:-translate-y-1 hover:border-primary/20"
    >
      <div
        className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${tool.color} text-white shadow-sm transition-transform group-hover:scale-110 duration-200`}
      >
        <tool.icon className="h-7 w-7" />
      </div>
      <h3 className="mt-4 text-sm font-semibold text-gray-900 group-hover:text-primary transition-colors">
        {copy.name}
      </h3>
      <p className="mt-1.5 text-center text-xs text-gray-400 line-clamp-2 leading-relaxed">
        {copy.description}
      </p>
    </Link>
  );
}

type Tri = { zh: string; ko: string; en: string };

const scenes: [LucideIcon, Tri, Tri][] = [
  [
    FilePlus2,
    { zh: "合同归档合并", ko: "계약서 통합", en: "Contract archiving" },
    { zh: "把散落各处的合同、附件合并成一份完整 PDF，归档发送一步到位。", ko: "흩어진 계약서와 첨부 파일을 하나의 PDF로 합쳐 한 번에 보관하고 공유하세요.", en: "Merge scattered contracts and attachments into one complete PDF — archive and send in a single step." },
  ],
  [
    FileStack,
    { zh: "拆分与重组", ko: "분할과 재구성", en: "Split and reorder" },
    { zh: "从报告中抽出某几页，或按章节拆成多个文件，页序自由调整。", ko: "보고서에서 필요한 페이지만 추출하거나 장별로 나누고, 페이지 순서도 자유롭게 조정하세요.", en: "Extract selected pages from a report, split by chapter, and reorder pages freely." },
  ],
  [
    FileType2,
    { zh: "格式互转", ko: "형식 변환", en: "Format conversion" },
    { zh: "图片一键转 PDF，PDF 也能导出成 JPG/PNG，跨设备查看不变形。", ko: "이미지를 한 번에 PDF로, PDF를 JPG/PNG로 내보내 어느 기기에서도 깨지지 않게 보세요.", en: "Turn images into PDF in one click, or export PDF pages as JPG/PNG for any device." },
  ],
  [
    PenLine,
    { zh: "签字与盖章", ko: "서명과 인장", en: "Sign and stamp" },
    { zh: "电子签名直接签署，加水印注明用途，正式文件快速出件。", ko: "전자 서명으로 바로 서명하고, 워터마크로 용도를 표시해 공식 문서를 빠르게 완성하세요.", en: "Sign electronically, watermark the purpose, and produce official documents fast." },
  ],
  [
    FileArchive,
    { zh: "发送前瘦身", ko: "전송 전 압축", en: "Slim before sending" },
    { zh: "压缩 PDF 到邮箱限额内，附件再也不会发送失败。", ko: "메일 한도 안에 들어가도록 PDF를 압축해 첨부 실패를 막으세요.", en: "Compress PDFs under email size limits so attachments never fail to send." },
  ],
  [
    FileKey2,
    { zh: "敏感文件加密", ko: "민감 파일 암호화", en: "Encrypt sensitive files" },
    { zh: "合同、证件加密加密码，重要文档本地处理不外泄。", ko: "계약서와 신분증에 암호를 걸고, 중요 문서는 기기 안에서만 처리하세요.", en: "Password-protect contracts and certificates — important documents stay on your device." },
  ],
];

const features: [LucideIcon, Tri, Tri][] = [
  [
    FileText,
    { zh: "完全免费", ko: "완전 무료", en: "Completely free" },
    { zh: "所有工具永久免费使用，无水印、无次数限制、无需付费。", ko: "모든 도구는 영구 무료입니다. 워터마크, 횟수 제한, 유료 구독이 없습니다.", en: "Every tool is free forever — no watermarks, no usage limits, no subscription." },
  ],
  [
    Shield,
    { zh: "隐私安全", ko: "프라이버시 보호", en: "Private by design" },
    { zh: "文件在浏览器本地处理，不会上传到任何服务器，保护你的文档安全。", ko: "파일은 브라우저에서 로컬로 처리되며 어떤 서버에도 업로드되지 않습니다.", en: "Files are processed locally in your browser and never uploaded to any server." },
  ],
  [
    Zap,
    { zh: "快速高效", ko: "즉시 사용", en: "Instant" },
    { zh: "无需下载安装，无需注册账号，打开浏览器即可使用。", ko: "설치도 회원가입도 없이, 브라우저를 열면 바로 사용할 수 있습니다.", en: "No downloads, no accounts — open a tab and start working." },
  ],
  [
    Globe,
    { zh: "全平台支持", ko: "모든 플랫폼 지원", en: "Works everywhere" },
    { zh: "Windows、Mac、Linux、手机、平板，有浏览器就能用。", ko: "Windows, Mac, Linux, 휴대폰, 태블릿 — 브라우저만 있으면 어디서든 쓸 수 있습니다.", en: "Windows, Mac, Linux, phones, tablets — if it has a browser, it works." },
  ],
  [
    Star,
    { zh: "高质量输出", ko: "전문적인 결과물", en: "Professional output" },
    { zh: "采用专业 PDF 引擎处理，确保输出质量和排版准确。", ko: "전문 PDF 엔진으로 처리해 결과물의 품질과 레이아웃이 정확합니다.", en: "Professional PDF engines keep layout and typography accurate in every output." },
  ],
  [
    Sparkles,
    { zh: "持续更新", ko: "지속적인 업데이트", en: "Always improving" },
    { zh: "持续增加新工具和新功能，满足你的各种 PDF 处理需求。", ko: "새 도구와 기능을 계속 추가해 다양한 PDF 처리 요구를 충족합니다.", en: "New tools and features ship regularly as the toolkit grows." },
  ],
];

type Faq = { q: Tri; a: Tri };

const faqs: Faq[] = [
  {
    q: { zh: "Aixuno PDF 是免费的吗？", ko: "Aixuno PDF는 무료인가요?", en: "Is Aixuno PDF really free?" },
    a: {
      zh: "是的，Aixuno PDF 的所有工具都永久免费使用，无水印、无次数限制、无需付费订阅。",
      ko: "네, Aixuno PDF의 모든 도구는 영구 무료이며 워터마크, 횟수 제한, 유료 구독이 없습니다.",
      en: "Yes. Every tool on Aixuno PDF is free forever — no watermarks, no usage limits, no subscription.",
    },
  },
  {
    q: { zh: "我的文件会上传到服务器吗？", ko: "제 파일이 서버로 업로드되나요?", en: "Are my files uploaded to a server?" },
    a: {
      zh: "不会。所有工具都在浏览器本地处理文件，你的 PDF 和图片数据不会上传到任何服务器，从源头保障文档隐私安全。",
      ko: "아니요. 모든 도구는 브라우저에서 로컬로 처리되며 PDF와 이미지 데이터는 어떤 서버로도 전송되지 않습니다.",
      en: "No. All tools run locally in your browser — your PDF and image data never touch any server, so privacy is protected at the source.",
    },
  },
  {
    q: { zh: "需要注册账号才能使用吗？", ko: "회원가입이 필요한가요?", en: "Do I need an account?" },
    a: {
      zh: "不需要。无需注册、无需登录，打开浏览器即可使用所有工具，即用即走。",
      ko: "아니요. 가입도 로그인도 없이 브라우저에서 바로 모든 도구를 사용할 수 있습니다.",
      en: "No sign-up, no login. Open your browser and use every tool instantly, with nothing left behind.",
    },
  },
  {
    q: { zh: "Aixuno PDF 支持哪些设备？", ko: "어떤 기기를 지원하나요?", en: "Which devices are supported?" },
    a: {
      zh: "基于 Web 技术构建，支持 Windows、macOS、Linux、Android、iOS 等所有主流平台，有浏览器就能使用。",
      ko: "웹 기술로 만들어져 Windows, macOS, Linux, Android, iOS 등 브라우저가 있는 모든 플랫폼에서 사용할 수 있습니다.",
      en: "Built on web technology: Windows, macOS, Linux, Android, iOS — anything with a modern browser works.",
    },
  },
  {
    q: { zh: "可以处理多大的 PDF 文件？", ko: "PDF 파일은 얼마까지 처리할 수 있나요?", en: "How large can my PDF be?" },
    a: {
      zh: "单个文件最大支持 50MB。绝大多数日常文档都在此范围内，超大文件建议先拆分或压缩。",
      ko: "파일당 최대 50MB까지 지원합니다. 더 큰 파일은 먼저 분할하거나 압축할 것을 권장합니다.",
      en: "Up to 50MB per file, which covers everyday documents. For larger files, split or compress first.",
    },
  },
  {
    q: {
      zh: "Aixuno PDF 支持哪些 PDF 操作？",
      ko: "어떤 PDF 기능이 있나요?",
      en: "What PDF operations are supported?",
    },
    a: {
      zh: `目前提供 ${BUILT_TOOL_COUNT}+ 种工具，覆盖合并、拆分、旋转、删除、提取、裁剪、重排、插入、加密解密、签名、图片转换等常用功能，并且持续新增中。`,
      ko: `현재 ${BUILT_TOOL_COUNT}개 이상의 도구를 제공합니다. 병합, 분할, 회전, 삭제, 추출, 자르기, 재정렬, 삽입, 암호화, 서명, 이미지 변환 등을 지원하며 계속 늘어납니다.`,
      en: `${BUILT_TOOL_COUNT}+ tools today — merge, split, rotate, delete, extract, crop, reorder, insert, encrypt, sign, convert and more, with new tools shipping regularly.`,
    },
  },
];

const compareRows: [Tri, Tri, Tri, Tri][] = [
  [
    { zh: "文件离开设备", ko: "파일이 기기를 떠남", en: "Files leave your device" },
    { zh: "绝不", ko: "절대 없음", en: "Never" },
    { zh: "上传到服务器", ko: "서버로 업로드", en: "Uploaded to a server" },
    { zh: "不会", ko: "없음", en: "No" },
  ],
  [
    { zh: "免费与限制", ko: "무료와 제한", en: "Free tier & limits" },
    { zh: "全免费 · 无次数限制", ko: "완전 무료 · 횟수 제한 없음", en: "All free · no limits" },
    { zh: "免费版常有大小/次数限制", ko: "무료 버전은 크기/횟수 제한", en: "Free tier often size/count-limited" },
    { zh: "专业版需付费", ko: "프로 버전은 유료", en: "Pro version costs money" },
  ],
  [
    { zh: "隐私敏感文件", ko: "민감한 문서", en: "Sensitive documents" },
    { zh: "理想", ko: "이상적", en: "Ideal" },
    { zh: "建议先读隐私政策", ko: "개인정보처리방침 확인 필요", en: "Read the privacy policy first" },
    { zh: "尚可", ko: "무난함", en: "Acceptable" },
  ],
  [
    { zh: "打开即用", ko: "바로 사용", en: "Ready to use" },
    { zh: "任意浏览器", ko: "모든 브라우저", en: "Any browser" },
    { zh: "需等待上传下载", ko: "업/다운로드 대기", en: "Wait for upload & download" },
    { zh: "需下载安装", ko: "설치 필요", en: "Download & install" },
  ],
  [
    { zh: "处理速度", ko: "처리 속도", en: "Processing speed" },
    { zh: "本地即时", ko: "로컬 즉시", en: "Instant, local" },
    { zh: "受网络带宽影响", ko: "네트워크 영향", en: "Limited by bandwidth" },
    { zh: "本地即时", ko: "로컬 즉시", en: "Instant, local" },
  ],
];

export default function Home() {
  const locale = useLocale();
  const isZh = locale === "zh";
  const L = (zh: string, ko: string, en: string) => (isZh ? zh : locale === "ko" ? ko : en);
  const pick = (t: Tri) => L(t.zh, t.ko, t.en);

  const stats: [string, Tri][] = [
    ["100%", { zh: "本地处理", ko: "로컬 처리", en: "Processed locally" }],
    ["0", { zh: "字节上传", ko: "바이트 업로드", en: "Bytes uploaded" }],
    [`${BUILT_TOOL_COUNT}+`, { zh: "在线工具", ko: "온라인 도구", en: "Online tools" }],
    ["0", { zh: "使用门槛", ko: "가입 필요", en: "Sign-up required" }],
  ];

  const quickTools: [string, Tri][] = [
    ["/merge-pdf", { zh: "合并 PDF", ko: "PDF 병합", en: "Merge PDF" }],
    ["/split-pdf", { zh: "拆分 PDF", ko: "PDF 분할", en: "Split PDF" }],
    ["/compress-pdf", { zh: "压缩 PDF", ko: "PDF 압축", en: "Compress PDF" }],
    ["/pdf-to-jpg", { zh: "PDF 转 JPG", ko: "PDF → JPG", en: "PDF to JPG" }],
  ];

  const faqJsonLd = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: isZh ? "zh-CN" : locale === "ko" ? "ko-KR" : "en-US",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: pick(f.q),
      acceptedAnswer: { "@type": "Answer", text: pick(f.a) },
    })),
  }).replace(/</g, "\\u003c");

  return (
    <div>
      {/* ===== HERO ===== dark gradient + badge + merge demo card */}
      <section className="relative overflow-hidden bg-[#070b16]">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.55]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)",
            backgroundSize: "44px 44px",
            maskImage: "radial-gradient(75% 60% at 50% 0%, #000 30%, transparent 100%)",
            WebkitMaskImage: "radial-gradient(75% 60% at 50% 0%, #000 30%, transparent 100%)",
          }}
          aria-hidden="true"
        />
        <div className="pointer-events-none absolute -top-32 left-[-6rem] h-96 w-96 rounded-full bg-rose-500/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 right-[-4rem] h-96 w-96 rounded-full bg-blue-500/25 blur-3xl" />

        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:py-20">
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-400/30 bg-blue-500/15 px-4 py-1.5 text-sm font-semibold text-blue-100">
              <span className="fp-pulse-dot h-2 w-2 rounded-full bg-emerald-400" />
              {L("完全免费 · 无需注册 · 即用即走", "완전 무료 · 가입 없음 · 바로 사용", "Free forever · no sign-up · instant")}
            </div>

            <h1 className="mt-6 text-4xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-5xl">
              {L("PDF 处理，", "PDF 처리, ", "PDF work, ")}
              <span className="bg-gradient-to-r from-sky-300 via-blue-200 to-rose-300 bg-clip-text text-transparent">
                {L("就这么简单", "이렇게 쉽게", "made simple")}
              </span>
            </h1>

            <p className="mx-auto mt-5 max-w-xl text-base text-blue-100/85 sm:text-lg lg:mx-0">
              {L(
                `Aixuno PDF 提供 ${BUILT_TOOL_COUNT}+ 种免费在线 PDF 工具。合并、拆分、转换、编辑、签名……全部在浏览器本地完成，不上传服务器。`,
                `Aixuno PDF는 ${BUILT_TOOL_COUNT}개 이상의 무료 온라인 PDF 도구를 제공합니다. 병합, 분할, 변환, 편집, 서명 — 모두 브라우저에서 로컬로 처리되며 서버로 업로드되지 않습니다.`,
                `Aixuno PDF gives you ${BUILT_TOOL_COUNT}+ free online PDF tools. Merge, split, convert, edit, sign — everything runs locally in your browser, nothing is uploaded.`
              )}
            </p>

            <div className="mt-5 flex flex-wrap justify-center gap-2 lg:justify-start">
              <span className="rounded-full border border-white/15 bg-white/[0.07] px-3.5 py-1 text-[13px] font-semibold text-slate-200">{L("不上传", "업로드 없음", "No upload")}</span>
              <span className="rounded-full border border-white/15 bg-white/[0.07] px-3.5 py-1 text-[13px] font-semibold text-slate-200">{L("免注册", "가입 없음", "No sign-up")}</span>
              <span className="rounded-full border border-white/15 bg-white/[0.07] px-3.5 py-1 text-[13px] font-semibold text-slate-200">{`${BUILT_TOOL_COUNT}+ ${L("个工具", "개 도구", "tools")}`}</span>
            </div>

            <div className="mt-7 flex flex-wrap justify-center gap-2.5 lg:justify-start">
              {quickTools.map(([href, label]) => (
                <Link
                  key={href}
                  href={href as never}
                  className="rounded-xl border border-white/15 bg-white/[0.07] px-4 py-2.5 text-sm font-semibold text-slate-200 transition hover:-translate-y-0.5 hover:border-white/30 hover:bg-white/[0.13]"
                >
                  {pick(label)}
                </Link>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap justify-center gap-3 lg:justify-start">
              <Link
                href="/merge-pdf"
                className="rounded-xl bg-gradient-to-r from-blue-500 to-rose-500 px-6 py-3 text-[15px] font-bold text-white shadow-[0_12px_32px_rgba(59,110,242,0.45)] transition hover:-translate-y-0.5"
              >
                {L("开始处理 PDF", "PDF 처리 시작", "Start with PDFs")}
              </Link>
              <Link
                href="/tools"
                className="rounded-xl border border-white/20 bg-white/[0.06] px-5 py-3 text-sm font-semibold text-slate-200 transition hover:bg-white/[0.12]"
              >
                {L("浏览全部工具", "모든 도구 보기", "Browse all tools")}
              </Link>
            </div>
            <p className="mt-4 text-xs text-slate-400">
              {L("手机电脑都能用 · 无需安装任何软件", "휴대폰과 컴퓨터 모두 지원 · 설치 불필요", "Works on phones and desktops · nothing to install")}
            </p>
          </div>

          {/* merge demo card */}
          <div className="mx-auto w-full max-w-md" aria-hidden="true">
            <div className="rounded-2xl border border-white/10 bg-[#0d1222]/90 p-6 shadow-[0_24px_64px_rgba(10,15,30,0.45)]">
              <div className="flex items-end justify-center gap-3 pt-2">
                <div className="fp-doc-a w-28 rounded-lg border border-white/10 bg-white/[0.07] p-3 text-center">
                  <FileText className="mx-auto h-6 w-6 text-blue-300" />
                  <p className="mt-2 truncate text-[11px] font-semibold text-slate-200">{L("报告.pdf", "보고서.pdf", "Report.pdf")}</p>
                  <p className="text-[10px] text-slate-400">{L("2 页", "2페이지", "2 pages")}</p>
                </div>
                <div className="fp-doc-b w-28 rounded-lg border border-white/10 bg-white/[0.07] p-3 text-center">
                  <FileText className="mx-auto h-6 w-6 text-rose-300" />
                  <p className="mt-2 truncate text-[11px] font-semibold text-slate-200">{L("附录.pdf", "부록.pdf", "Appendix.pdf")}</p>
                  <p className="text-[10px] text-slate-400">{L("3 页", "3페이지", "3 pages")}</p>
                </div>
              </div>
              <svg viewBox="0 0 100 14" className="mx-auto mt-2 h-4 w-24 text-blue-300/60" preserveAspectRatio="none">
                <path d="M2 7 C 25 -4, 75 -4, 98 7" stroke="currentColor" strokeWidth="1.6" fill="none" strokeDasharray="3 3" />
                <path d="M2 7 C 25 18, 75 18, 98 7" stroke="currentColor" strokeWidth="1.6" fill="none" strokeDasharray="3 3" />
              </svg>
              <div className="fp-doc-merged mx-auto mt-2 w-40 rounded-xl bg-gradient-to-br from-blue-500 to-rose-500 p-3 text-center shadow-[0_10px_28px_rgba(99,102,241,0.4)]">
                <FileStack className="mx-auto h-7 w-7 text-white" />
                <p className="mt-1.5 text-xs font-bold text-white">{L("合并.pdf · 5 页", "병합.pdf · 5페이지", "Merged.pdf · 5 pages")}</p>
              </div>
              <p className="mt-4 text-center text-xs font-medium text-blue-200/80">
                {L("本地合并 · 文件不出设备", "로컬 병합 · 파일은 기기를 떠나지 않음", "Merged locally · files stay on device")}
              </p>
              <div className="mt-3 grid grid-cols-3 gap-2 text-center">
                <div className="rounded-lg border border-white/10 bg-white/[0.06] px-2 py-2 text-xs font-semibold text-slate-200">{`${BUILT_TOOL_COUNT}+ ${L("工具", "도구", "tools")}`}</div>
                <div className="rounded-lg border border-white/10 bg-white/[0.06] px-2 py-2 text-xs font-semibold text-slate-200">100% {L("本地", "로컬", "local")}</div>
                <div className="rounded-lg border border-white/10 bg-white/[0.06] px-2 py-2 text-xs font-semibold text-slate-200">0 {L("字节上传", "바이트 업로드", "bytes uploaded")}</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== tool categories ===== */}
      <section className="pt-28 pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">
              {L("所有 PDF 工具，一应俱全", "모든 PDF 도구를 한 곳에서", "Every PDF tool you need")}
            </h2>
            <p className="mt-4 text-lg text-gray-500 max-w-2xl mx-auto">
              {L(
                "从编辑、转换到安全保护，满足你所有的 PDF 处理需求",
                "편집, 변환, 보안까지 필요한 모든 PDF 작업을 처리하세요",
                "From editing and conversion to protection — grouped by what you need to do"
              )}
            </p>
          </div>

          {categories.map((cat) => {
            const catTools = builtTools.filter((t) => t.category === cat.id);
            if (catTools.length === 0) return null;
            const catCopy = categoryText(cat, locale);
            return (
              <div key={cat.id} className="mb-16 last:mb-0" id={cat.id}>
                <div className="mb-6 flex items-center justify-between">
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">{catCopy.name}</h3>
                    <p className="text-sm text-gray-400">{catCopy.description}</p>
                  </div>
                  <Link
                    href={{ pathname: "/tools", hash: cat.id } as never}
                    className="hidden sm:flex items-center gap-1 text-sm font-medium text-primary hover:text-primary/80 transition-colors"
                  >
                    {L("查看全部", "전체 보기", "View all")}
                    <ChevronRight className="h-4 w-4" />
                  </Link>
                </div>
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
                  {catTools.slice(0, 10).map((tool) => (
                    <ToolCard key={tool.id} tool={tool} locale={locale} />
                  ))}
                </div>
              </div>
            );
          })}

          <div className="text-center mt-10">
            <Link
              href="/tools"
              className="inline-flex items-center gap-2 rounded-xl border-2 bg-white px-8 py-3.5 text-base font-semibold text-gray-700 hover:bg-gray-50 hover:border-gray-300 transition-all"
            >
              {L("查看全部工具", "모든 도구 보기", "See all tools")}
              <ChevronRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ===== screenshot ===== */}
      <section className="border-t bg-gray-50/50 py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <figure className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
            <img
              src="/tools-overview.webp"
              alt={L(
                "Aixuno PDF 工具总览界面：合并、拆分、压缩、转换、编辑等 PDF 工具按用途分组排列",
                "Aixuno PDF 도구 전체 보기: 병합, 분할, 압축, 변환, 편집 등 PDF 도구가 용도별로 정렬",
                "Aixuno PDF tool overview: merge, split, compress, convert and edit tools grouped by purpose"
              )}
              width="2560"
              height="4134"
              loading="lazy"
              decoding="async"
              className="h-auto w-full"
            />
          </figure>
          <p className="mt-4 text-center text-sm text-gray-500">
            {L(
              `${BUILT_TOOL_COUNT} 个工具按用途分组，从编辑、转换到安全保护，都在同一个站点完成。`,
              `${BUILT_TOOL_COUNT}개 도구가 용도별로 그룹화되어 편집, 변환, 보안을 한 사이트에서 처리합니다.`,
              `${BUILT_TOOL_COUNT} tools grouped by purpose — editing, conversion and protection in one place.`
            )}
          </p>
        </div>
      </section>

      {/* ===== steps ===== */}
      <section className="border-t bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">
              {L("三步完成 PDF 处理", "세 단계로 PDF 처리", "Three steps per job")}
            </h2>
            <p className="mt-4 text-lg text-gray-500">
              {L("无需注册，无需下载，打开浏览器即可使用", "가입도 다운로드도 없이 브라우저에서 바로", "No sign-up, no download — just open a tab")}
            </p>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3 max-w-4xl mx-auto">
            {[
              { icon: Upload, title: L("上传文件", "파일 선택", "Pick files"), desc: L("拖拽或点击选择你的 PDF 文件", "드래그하거나 클릭해 PDF 선택", "Drag and drop, or click to choose") },
              { icon: MousePointerClick, title: L("一键处理", "한 번의 클릭", "One click"), desc: L("点击按钮，自动完成处理", "버튼을 누르면 처리가 완료", "Hit the button and it processes") },
              { icon: Download, title: L("下载结果", "결과 다운로드", "Download"), desc: L("处理完成后直接下载", "처리가 끝나면 바로 다운로드", "Grab your result instantly") },
            ].map((item, i) => (
              <div key={i} className="group relative flex flex-col items-center rounded-2xl bg-gradient-to-b from-gray-50 to-white border border-gray-100 p-8 transition-all hover:shadow-md hover:-translate-y-0.5">
                <div className="relative">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary transition-all group-hover:bg-primary group-hover:text-white">
                    <item.icon className="h-7 w-7" />
                  </div>
                  <span className="absolute -top-2 -right-2 flex h-6 w-6 items-center justify-center rounded-full bg-primary text-xs font-bold text-white">
                    {i + 1}
                  </span>
                </div>
                <p className="mt-4 font-semibold text-gray-900">{item.title}</p>
                <p className="mt-1 text-xs text-gray-400 text-center">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== scenes ===== */}
      <section className="border-t bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-xs font-extrabold uppercase tracking-[0.14em] text-primary">{L("使用场景", "사용 사례", "Use cases")}</span>
            <h2 className="mt-2 text-3xl font-bold text-gray-900 sm:text-4xl">
              {L("什么时候需要 Aixuno PDF？", "언제 Aixuno PDF가 필요한가요?", "When do you need Aixuno PDF?")}
            </h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {scenes.map(([Icon, title, desc]) => (
              <Reveal key={title.en}>
                <div className="flex h-full items-start gap-4 rounded-2xl border bg-white p-5 transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-md">
                  <span className="flex h-11 w-11 flex-none items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="text-[15px] font-semibold text-gray-900">{pick(title)}</h3>
                    <p className="mt-1 text-sm text-gray-500">{pick(desc)}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===== features ===== */}
      <section className="border-t bg-gray-50/50 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">
              {L("为什么选择 Aixuno PDF？", "왜 Aixuno PDF인가?", "Why Aixuno PDF?")}
            </h2>
          </div>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {features.map(([icon, title, desc], i) => (
              <Reveal key={i}>
                <div className="group h-full rounded-2xl border bg-white p-7 shadow-sm hover:shadow-md transition-all hover:-translate-y-0.5">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white transition-all">
                    {(() => {
                      const I = icon as LucideIcon;
                      return <I className="h-6 w-6" />;
                    })()}
                  </div>
                  <h3 className="mt-5 font-semibold text-gray-900 text-lg">{pick(title)}</h3>
                  <p className="mt-2 text-sm text-gray-400 leading-relaxed">{pick(desc)}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===== comparison ===== */}
      <section className="border-t bg-white py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-xs font-extrabold uppercase tracking-[0.14em] text-primary">{L("方案对比", "비교", "Comparison")}</span>
            <h2 className="mt-2 text-3xl font-bold text-gray-900 sm:text-4xl">
              {L("为什么不用云端 PDF 网站？", "클라우드 PDF 사이트 대신?", "Why not a cloud PDF site?")}
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-gray-500">
              {L(
                "主流在线 PDF 工具要把你的文件先传到服务器。区别一目了然：",
                "일반 온라인 PDF 도구는 파일을 먼저 서버로 올립니다. 차이는 명확합니다:",
                "Most online PDF tools upload your files first. The difference is clear:"
              )}
            </p>
          </div>
          <Reveal>
            <div className="overflow-x-auto rounded-2xl border shadow-sm">
              <table className="w-full border-collapse bg-white text-sm">
                <thead>
                  <tr className="bg-gray-50">
                    <th className="px-4 py-3.5 text-left font-semibold text-gray-900">{L("能力", "항목", "Capability")}</th>
                    <th className="bg-gradient-to-r from-blue-500 to-rose-500 px-4 py-3.5 text-center font-bold text-white">Aixuno PDF</th>
                    <th className="px-4 py-3.5 text-center font-semibold text-gray-600">{L("云端 PDF 网站", "클라우드 PDF 사이트", "Cloud PDF site")}</th>
                    <th className="px-4 py-3.5 text-center font-semibold text-gray-600">{L("桌面软件", "데스크톱 소프트웨어", "Desktop app")}</th>
                  </tr>
                </thead>
                <tbody>
                  {compareRows.map((row, i) => (
                    <tr key={i} className="border-t">
                      <td className="px-4 py-3.5 font-semibold text-gray-800">{pick(row[0])}</td>
                      <td className="bg-gradient-to-b from-blue-50 to-rose-50 px-4 py-3.5 text-center font-bold text-emerald-600">✓ {pick(row[1])}</td>
                      <td className="px-4 py-3.5 text-center text-gray-500">{pick(row[2])}</td>
                      <td className="px-4 py-3.5 text-center text-gray-500">{pick(row[3])}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ===== stats dark band ===== */}
      <section className="border-t bg-white py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-4 rounded-3xl bg-[#0b1020] p-8 text-center sm:p-10 lg:grid-cols-4">
            {stats.map(([value, label]) => (
              <div key={label.en}>
                <b className="block bg-gradient-to-r from-sky-300 to-rose-300 bg-clip-text text-4xl font-extrabold tracking-tight text-transparent sm:text-5xl">
                  {value}
                </b>
                <span className="mt-1 block text-sm text-slate-400">{pick(label)}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== FAQ ===== */}
      <section className="border-t bg-gray-50/50 py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">{L("常见问题", "자주 묻는 질문", "FAQ")}</h2>
            <p className="mt-4 text-lg text-gray-500">
              {L("关于 Aixuno PDF，你可能想知道这些", "Aixuno PDF에 대해 궁금한 점들", "What people usually ask about Aixuno PDF")}
            </p>
          </div>
          <div className="space-y-4">
            {faqs.map((item, i) => (
              <details
                key={i}
                className="group rounded-xl border bg-white p-5 shadow-sm open:shadow-md transition-shadow"
              >
                <summary className="flex cursor-pointer items-center justify-between gap-4 list-none">
                  <span className="font-medium text-gray-900 group-open:text-primary transition-colors">{pick(item.q)}</span>
                  <ChevronDown className="h-5 w-5 flex-shrink-0 text-gray-400 transition-transform group-open:rotate-180" />
                </summary>
                <p className="mt-3 text-sm text-gray-500 leading-relaxed">{pick(item.a)}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqJsonLd }} />

      {/* ===== CTA ===== */}
      <section className="mx-auto max-w-6xl px-4 pb-20 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#0c1330] via-[#131b3f] to-[#2b1030] px-6 py-16 text-center shadow-2xl sm:py-20">
          <div className="pointer-events-none absolute -top-24 left-1/2 h-56 w-[36rem] -translate-x-1/2 rounded-full bg-blue-400/25 blur-3xl" />
          <h2 className="relative text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            {L("开始免费使用 Aixuno PDF", "Aixuno PDF 무료로 시작하기", "Start using Aixuno PDF free")}
          </h2>
          <p className="relative mx-auto mt-3 max-w-xl text-sm text-slate-300 sm:text-base">
            {L("无需注册，无需下载，打开浏览器即可处理你的 PDF 文件。", "가입도 설치도 없이 브라우저에서 바로 PDF를 처리하세요.", "No sign-up, no download — open your browser and process PDFs right away.")}
          </p>
          <div className="relative mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/merge-pdf"
              className="rounded-xl bg-gradient-to-r from-blue-500 to-rose-500 px-8 py-3.5 text-base font-bold text-white shadow-[0_12px_32px_rgba(99,102,241,0.5)] transition hover:-translate-y-0.5"
            >
              {L("立即开始", "바로 시작", "Get started")}
              <ArrowRight className="ml-1 inline h-4 w-4" />
            </Link>
            <Link
              href="/tools"
              className="rounded-xl border border-white/20 bg-white/[0.06] px-8 py-3.5 text-base font-semibold text-slate-200 transition hover:bg-white/[0.12]"
            >
              {L("浏览所有工具", "모든 도구 보기", "Browse all tools")}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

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
  Layers,
  BadgeCheck,
  Lock,
  UserCheck,
} from "lucide-react";
import { useLocale } from "next-intl";
import { availableTools, categories, type ToolDefinition } from "@/config/tools";
import { BUILT_TOOL_SLUGS, BUILT_TOOL_COUNT } from "@/config/built-tools";
import { categoryText, toolText } from "@/lib/i18n-tool";
import { Link } from "@/i18n/navigation";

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

// 统计数字（在线工具数为真实已实现数量）
const stats = [
  { labelZh: "在线工具", labelEn: "Online tools", labelKo: "온라인 도구", value: `${BUILT_TOOL_COUNT}+`, icon: Layers },
  { labelZh: "免费使用", labelEn: "Free to use", labelKo: "무료 이용", value: "100%", icon: BadgeCheck },
  { labelZh: "浏览器本地处理", labelEn: "Processed locally", labelKo: "브라우저 로컬 처리", value: "100%", icon: Lock },
  { labelZh: "无需注册", labelEn: "Sign-up required", labelKo: "가입 불필요", value: "0", icon: UserCheck },
];

export default function Home() {
  const locale = useLocale();
  const isZh = locale === "zh";
  // 三语文案助手：zh / ko / en
  const L = (zh: string, ko: string, en: string) => (isZh ? zh : locale === "ko" ? ko : en);

  const features = [
    {
      icon: FileText,
      titleZh: "完全免费",
      titleEn: "Completely free",
      titleKo: "완전 무료",
      descZh: "所有工具永久免费使用，无水印、无次数限制、无需付费。",
      descEn: "Every tool is free forever — no watermarks, no usage limits, no subscription.",
      descKo: "모든 도구를 영구 무료로 사용하세요. 워터마크도, 횟수 제한도, 결제도 없습니다.",
    },
    {
      icon: Shield,
      titleZh: "隐私安全",
      titleEn: "Private by design",
      titleKo: "프라이버시 보호",
      descZh: "文件在浏览器本地处理，不会上传到任何服务器，保护你的文档安全。",
      descEn: "Files are processed locally in your browser and never uploaded to any server.",
      descKo: "파일은 브라우저에서 로컬로 처리되어 어느 서버로도 업로드되지 않습니다.",
    },
    {
      icon: Zap,
      titleZh: "快速高效",
      titleEn: "Instant",
      titleKo: "빠르고 간편",
      descZh: "无需下载安装，无需注册账号，打开浏览器即可使用。",
      descEn: "No downloads, no accounts — open a tab and start working.",
      descKo: "설치도 계정도 필요 없이, 브라우저만 열면 바로 사용할 수 있습니다.",
    },
    {
      icon: Globe,
      titleZh: "全平台支持",
      titleEn: "Works everywhere",
      titleKo: "모든 플랫폼 지원",
      descZh: "Windows、Mac、Linux、手机、平板，有浏览器就能用。",
      descEn: "Windows, Mac, Linux, phones, tablets — if it has a browser, it works.",
      descKo: "Windows, Mac, Linux, 휴대폰, 태블릿 — 브라우저만 있으면 어디서든 쓸 수 있습니다.",
    },
    {
      icon: Star,
      titleZh: "高质量输出",
      titleEn: "Professional output",
      titleKo: "고품질 출력",
      descZh: "采用专业 PDF 引擎处理，确保输出质量和排版准确。",
      descEn: "Professional PDF engines keep layout and typography accurate in every output.",
      descKo: "전문 PDF 엔진으로 처리해 출력 품질과 레이아웃 정확도를 보장합니다.",
    },
    {
      icon: Sparkles,
      titleZh: "持续更新",
      titleEn: "Always improving",
      titleKo: "지속적인 업데이트",
      descZh: "持续增加新工具和新功能，满足你的各种 PDF 处理需求。",
      descEn: "New tools and features ship regularly as the toolkit grows.",
      descKo: "새 도구와 기능을 계속 추가하며 다양한 PDF 처리 니즈를 충족합니다.",
    },
  ];

  const faqZh = [
    {
      q: "Aixuno PDF 是免费的吗？",
      a: "是的，Aixuno PDF 的所有工具都永久免费使用，无水印、无次数限制、无需付费订阅。我们希望通过免费的工具帮助用户轻松处理 PDF 文件。",
    },
    {
      q: "我的文件会上传到服务器吗？",
      a: "不会。Aixuno PDF 的所有工具都在浏览器本地处理文件，你的 PDF 和图片数据不会上传到任何服务器，从源头保障文档隐私安全，即使离线断开网络，已上传的文件也能被完整处理。",
    },
    {
      q: "需要注册账号才能使用吗？",
      a: "不需要。Aixuno PDF 无需注册、无需登录，打开浏览器即可使用所有工具，即用即走，不留下任何个人信息。",
    },
    {
      q: "Aixuno PDF 支持哪些设备？",
      a: "Aixuno PDF 基于 Web 技术构建，支持 Windows、macOS、Linux、Android、iOS 等所有主流平台，只要有浏览器就能使用，包括 Chrome、Edge、Safari、Firefox 等。",
    },
    {
      q: "可以处理多大的 PDF 文件？",
      a: "单个文件最大支持 50MB。绝大多数日常文档都在此范围内。对于超大文件，建议先拆分或压缩后再处理。",
    },
    {
      q: "Aixuno PDF 支持哪些 PDF 操作？",
      a: `目前提供 ${BUILT_TOOL_COUNT}+ 种工具，覆盖合并、拆分、旋转、删除、提取、裁剪、重排、插入、加密解密、签名、图片转换等常用功能，并且持续新增中。`,
    },
  ];

  const faqKo = [
    {
      q: "Aixuno PDF는 정말 무료인가요?",
      a: "네. Aixuno PDF의 모든 도구는 영구 무료이며 워터마크, 횟수 제한, 유료 구독이 없습니다. 무료 도구로 누구나 쉽게 PDF를 처리할 수 있게 하는 것이 목표입니다.",
    },
    {
      q: "제 파일이 서버로 업로드되나요?",
      a: "아니요. 모든 도구는 브라우저에서 로컬로 처리합니다. PDF와 이미지 데이터는 어느 서버로도 전송되지 않아, 네트워크가 끊겨도 올려둔 파일을 끝까지 처리할 수 있습니다.",
    },
    {
      q: "회원가입이 필요한가요?",
      a: "불필요합니다. 가입도 로그인도 없이 브라우저만 열면 모든 도구를 바로 쓸 수 있고, 어떤 개인정보도 남기지 않습니다.",
    },
    {
      q: "어떤 기기를 지원하나요?",
      a: "Aixuno PDF는 웹 기술로 만들어져 Windows, macOS, Linux, Android, iOS 등 주요 플랫폼을 모두 지원합니다. Chrome, Edge, Safari, Firefox 등 브라우저만 있으면 됩니다.",
    },
    {
      q: "얼마나 큰 PDF 파일까지 되나요?",
      a: "파일당 최대 50MB까지 가능하며 대부분의 일상 문서를 덮습니다. 더 큰 파일은 먼저 분할하거나 압축한 뒤 처리하세요.",
    },
    {
      q: "Aixuno PDF로 무엇을 할 수 있나요?",
      a: `현재 ${BUILT_TOOL_COUNT}가지가 넘는 도구를 제공합니다. 병합, 분할, 회전, 삭제, 추출, 자르기, 재정렬, 삽입, 암호화·해제, 서명, 이미지 변환 등 자주 쓰는 기능을 모두 갖추고 계속 늘어납니다.`,
    },
  ];

  const faqEn = [
    {
      q: "Is Aixuno PDF really free?",
      a: "Yes. Every tool on Aixuno PDF is free forever — no watermarks, no usage caps and no paid tier. We believe PDF basics shouldn't need a subscription.",
    },
    {
      q: "Are my files uploaded to a server?",
      a: "No. Every tool runs locally in your browser. Your PDFs and images never leave your device, so even sensitive documents stay private — offline processing even continues without a network connection.",
    },
    {
      q: "Do I need an account?",
      a: "No. No sign-up, no login, no personal information. Open the site and start working.",
    },
    {
      q: "Which devices are supported?",
      a: "Aixuno PDF is built on web technology and works on Windows, macOS, Linux, Android and iOS — anything with a modern browser such as Chrome, Edge, Safari or Firefox.",
    },
    {
      q: "How large can my PDF files be?",
      a: "Up to 50MB per file, which covers most everyday documents. For very large files, split or compress them first.",
    },
    {
      q: "What can Aixuno PDF do?",
      a: `${BUILT_TOOL_COUNT}+ tools covering merge, split, rotate, delete, extract, crop, reorder, insert, encrypt, sign and image conversion — with more arriving regularly.`,
    },
  ];

  const faq = isZh ? faqZh : locale === "ko" ? faqKo : faqEn;

  return (
    <div>
      {/* ===== HERO ===== 纯净第一屏：badge + 标题 + 描述 + 快捷入口 */}
      <section className="relative overflow-hidden bg-gradient-to-b from-blue-50/80 via-white to-white">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <div className="absolute -top-24 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-blue-100/50 blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="text-center">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 border border-blue-100 px-4 py-1.5 text-xs font-medium text-blue-600">
              <Sparkles className="h-3.5 w-3.5" />
              {L("完全免费 · 无需注册 · 即用即走", "완전 무료 · 가입 불필요 · 바로 사용", "Free forever · No sign-up · Nothing uploaded")}
            </div>

            <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl lg:text-6xl leading-tight">
              {isZh ? "PDF 处理，" : locale === "ko" ? "PDF 처리," : "Every PDF task, "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
                {isZh ? "就这么简单" : locale === "ko" ? "이렇게 간단합니다" : "done in your browser"}
              </span>
            </h1>

            <p className="mx-auto mt-5 max-w-2xl text-lg text-gray-500 leading-relaxed">
              {isZh
                ? "Aixuno PDF 提供免费在线 PDF 工具。合并、拆分、转换、编辑、签名……全部在浏览器本地完成，不上传服务器。"
                : locale === "ko"
                  ? "Aixuno PDF는 무료 온라인 PDF 도구를 제공합니다. 병합, 분할, 변환, 편집, 서명까지 모두 브라우저에서 로컬로 처리되며 서버로 업로드되지 않습니다."
                  : "Aixuno PDF gives you free online PDF tools — merge, split, convert, edit and sign. Everything runs locally in your browser; nothing is uploaded."}
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/merge-pdf"
                className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-blue-500"
              >
                {L("合并 PDF", "PDF 병합", "Merge PDF")}
              </Link>
              <Link
                href="/split-pdf"
                className="inline-flex items-center gap-2 rounded-xl bg-white border-2 border-blue-200 px-6 py-3 text-sm font-semibold text-blue-700 transition-colors hover:border-blue-300 hover:bg-blue-50"
              >
                {L("拆分 PDF", "PDF 분할", "Split PDF")}
              </Link>
              <Link
                href="/compress-pdf"
                className="inline-flex items-center gap-2 rounded-xl bg-white border-2 border-blue-200 px-6 py-3 text-sm font-semibold text-blue-700 transition-colors hover:border-blue-300 hover:bg-blue-50"
              >
                {L("压缩 PDF", "PDF 압축", "Compress PDF")}
              </Link>
              <Link
                href="/pdf-to-jpg"
                className="inline-flex items-center gap-2 rounded-xl bg-white border-2 border-blue-200 px-6 py-3 text-sm font-semibold text-blue-700 transition-colors hover:border-blue-300 hover:bg-blue-50"
              >
                {L("PDF 转 JPG", "PDF → JPG", "PDF to JPG")}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ===== 工具分类展示 ===== */}
      <section className="pt-28 pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">
              {L("所有 PDF 工具，一应俱全", "필요한 PDF 도구, 모두 여기에", "Every PDF tool you need")}
            </h2>
            <p className="mt-4 text-lg text-gray-500 max-w-2xl mx-auto">
              {isZh
                ? "从编辑、转换到安全保护，满足你所有的 PDF 处理需求"
                : locale === "ko"
                  ? "편집과 변환부터 보안까지, 모든 PDF 처리를 한곳에서"
                  : "From editing and conversion to protection — grouped by what you need to do"}
            </p>
          </div>

          {categories.map((cat) => {
            const catTools = builtTools.filter(
              (t) => t.category === cat.id
            );
            if (catTools.length === 0) return null;
            const catCopy = categoryText(cat, locale);
            return (
              <div key={cat.id} className="mb-16 last:mb-0" id={cat.id}>
                <div className="mb-6 flex items-center justify-between">
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">
                      {catCopy.name}
                    </h3>
                    <p className="text-sm text-gray-400">{catCopy.description}</p>
                  </div>
                  <Link
                    href={{ pathname: "/tools", hash: cat.id }}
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
              {L("查看全部工具", "모든 도구 보기", "Browse all tools")}
              <ChevronRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>


      {/* ===== 界面预览 ===== */}
      <section className="border-t bg-gray-50/50 py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <figure className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
            <img
              src="/tools-overview.webp"
              alt={isZh
                ? "Aixuno PDF 工具总览界面：合并、拆分、压缩、转换、编辑等 PDF 工具按用途分组排列"
                : locale === "ko"
                  ? "Aixuno PDF 도구 전체 화면: 병합, 분할, 압축, 변환, 편집 등 PDF 도구가 용도별로 정리되어 있습니다"
                  : "Aixuno PDF overview: merge, split, compress, convert and edit PDF tools grouped by task"}
              width="2560"
              height="4134"
              loading="lazy"
              decoding="async"
              className="h-auto w-full"
            />
          </figure>
          <p className="mt-4 text-center text-sm text-gray-500">
            {isZh
              ? `${BUILT_TOOL_COUNT} 个工具按用途分组，从编辑、转换到安全保护，都在同一个站点完成。`
              : locale === "ko"
                ? `${BUILT_TOOL_COUNT}개 도구가 용도별로 정리되어 있습니다. 편집, 변환, 보호까지 모두 하나의 사이트에서.`
                : `${BUILT_TOOL_COUNT} tools grouped by task — edit, convert and protect, all in one site.`}
          </p>
        </div>
      </section>

      {/* ===== 使用流程 ===== */}
      <section className="border-t bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">
              {L("三步完成 PDF 处理", "세 단계로 PDF 처리 끝", "Three steps, done")}
            </h2>
            <p className="mt-4 text-lg text-gray-500">
              {L("无需注册，无需下载，打开浏览器即可使用", "가입도 설치도 없이, 브라우저만 열면 바로", "No sign-up, no install — just open the site")}
            </p>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3 max-w-4xl mx-auto">
            {(isZh
              ? [
                  { icon: Upload, step: "1", title: "上传文件", desc: "拖拽或点击选择你的 PDF 文件" },
                  { icon: MousePointerClick, step: "2", title: "一键处理", desc: "点击按钮，自动完成处理" },
                  { icon: Download, step: "3", title: "下载结果", desc: "处理完成后直接下载" },
                ]
              : locale === "ko"
                ? [
                    { icon: Upload, step: "1", title: "파일 올리기", desc: "끌어다 놓거나 클릭해서 PDF 선택" },
                    { icon: MousePointerClick, step: "2", title: "한 번의 클릭", desc: "버튼을 누르면 처리가 끝납니다" },
                    { icon: Download, step: "3", title: "결과 저장", desc: "완료되면 바로 내려받기" },
                  ]
                : [
                    { icon: Upload, step: "1", title: "Add your file", desc: "Drag and drop, or click to pick a PDF" },
                    { icon: MousePointerClick, step: "2", title: "Run the tool", desc: "One click — processing finishes in seconds" },
                    { icon: Download, step: "3", title: "Download", desc: "Save the result straight to your device" },
                  ]
            ).map((item) => (
              <div key={item.step} className="group relative flex flex-col items-center rounded-2xl bg-gradient-to-b from-gray-50 to-white border border-gray-100 p-8 transition-all hover:shadow-md hover:-translate-y-0.5">
                <div className="relative">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary transition-all group-hover:bg-primary group-hover:text-white">
                    <item.icon className="h-7 w-7" />
                  </div>
                  <span className="absolute -top-2 -right-2 flex h-6 w-6 items-center justify-center rounded-full bg-primary text-xs font-bold text-white">
                    {item.step}
                  </span>
                </div>
                <p className="mt-4 font-semibold text-gray-900">{item.title}</p>
                <p className="mt-1 text-xs text-gray-400 text-center">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== 为什么选择我们 ===== */}
      <section className="border-t bg-gray-50/50 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">
              {L("为什么选择 Aixuno PDF？", "Aixuno PDF를 선택해야 하는 이유", "Why Aixuno PDF?")}
            </h2>
          </div>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature, i) => (
              <div
                key={i}
                className="group rounded-2xl border bg-white p-7 shadow-sm hover:shadow-md transition-all hover:-translate-y-0.5"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white transition-all">
                  <feature.icon className="h-6 w-6" />
                </div>
                <h3 className="mt-5 font-semibold text-gray-900 text-lg">
                  {isZh ? feature.titleZh : locale === "ko" ? feature.titleKo : feature.titleEn}
                </h3>
                <p className="mt-2 text-sm text-gray-400 leading-relaxed">
                  {isZh ? feature.descZh : locale === "ko" ? feature.descKo : feature.descEn}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== 统计数字 ===== */}
      <section className="border-t bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 max-w-3xl mx-auto">
            {stats.map((stat) => (
              <div key={stat.labelZh} className="text-center group">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/5 text-primary transition-all group-hover:bg-primary group-hover:text-white">
                  <stat.icon className="h-6 w-6" />
                </div>
                <p className="mt-3 text-3xl font-bold text-gray-900">{stat.value}</p>
                <p className="mt-1 text-sm text-gray-400">{isZh ? stat.labelZh : locale === "ko" ? stat.labelKo : stat.labelEn}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== FAQ 常见问题 ===== */}
      <section className="border-t bg-gray-50/50 py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">
              {L("常见问题", "자주 묻는 질문", "Frequently asked questions")}
            </h2>
            <p className="mt-4 text-lg text-gray-500">
              {L("关于 Aixuno PDF，你可能想知道这些", "Aixuno PDF에 대해 궁금한 점들을 모았습니다", "The short answers about Aixuno PDF")}
            </p>
          </div>
          <div className="space-y-4">
            {faq.map((item) => (
              <details
                key={item.q}
                className="group rounded-xl border bg-white p-5 shadow-sm open:shadow-md transition-shadow"
              >
                <summary className="flex cursor-pointer items-center justify-between gap-4 list-none">
                  <span className="font-medium text-gray-900 group-open:text-primary transition-colors">
                    {item.q}
                  </span>
                  <ChevronDown className="h-5 w-5 flex-shrink-0 text-gray-400 transition-transform group-open:rotate-180" />
                </summary>
                <p className="mt-3 text-sm text-gray-500 leading-relaxed">
                  {item.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* FAQPage JSON-LD（GEO 结构化数据） */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            inLanguage: isZh ? "zh-CN" : locale === "ko" ? "ko-KR" : "en-US",
            mainEntity: faq.map((item) => ({
              "@type": "Question",
              name: item.q,
              acceptedAnswer: {
                "@type": "Answer",
                text: item.a,
              },
            })),
          }),
        }}
      />

      {/* ===== CTA 底部 ===== */}
      <section className="relative overflow-hidden bg-gradient-to-r from-blue-600 to-blue-800 py-20">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-20 -right-20 h-60 w-60 rounded-full bg-white/5 blur-3xl" />
          <div className="absolute -bottom-20 -left-20 h-60 w-60 rounded-full bg-white/5 blur-3xl" />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-white sm:text-4xl">
            {L("开始免费使用 Aixuno PDF", "Aixuno PDF 무료로 시작하기", "Start using Aixuno PDF — free")}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-blue-100 text-lg">
            {isZh
              ? "无需注册，无需下载，打开浏览器即可处理你的 PDF 文件。"
              : locale === "ko"
                ? "가입도 설치도 없이, 브라우저만 열면 PDF를 처리할 수 있습니다."
                : "No sign-up, no install. Open the site and your PDFs never leave the browser."}
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/merge-pdf"
              className="inline-flex items-center gap-2 rounded-xl bg-white px-8 py-3.5 text-base font-semibold text-blue-600 shadow-lg hover:bg-blue-50 hover:-translate-y-0.5 transition-all"
            >
              {L("立即开始", "바로 시작", "Get started")}
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/tools"
              className="inline-flex items-center gap-2 rounded-xl border-2 border-white/30 px-8 py-3.5 text-base font-semibold text-white hover:bg-white/10 transition-all"
            >
              {L("浏览所有工具", "모든 도구 둘러보기", "Browse all tools")}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

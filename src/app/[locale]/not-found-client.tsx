"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { FileQuestion } from "lucide-react";

/** 旧 slug（英文版曾挂在根路径）→ 新语言前缀结构的历史承接 */
const LEGACY_SLUGS = [
  "merge-pdf","split-pdf","rotate-pdf","delete-pages","extract-pages","crop-pdf",
  "reorder-pages","insert-pages","create-blank-pdf","jpg-to-pdf","png-to-pdf",
  "image-to-pdf","pdf-to-jpg","pdf-to-png","protect-pdf","unlock-pdf","pdf-info",
  "sign-pdf","compress-pdf","ocr-text","watermark-pdf","page-number",
];

type Copy = { title: string; body: string; home: string };
type Locale = "zh" | "en" | "ko" | "ja" | "fr" | "de";

const COPY: Record<Locale, Copy> = {
  zh: { title: "页面未找到", body: "你访问的页面不存在，或已被移除。", home: "返回首页" },
  en: { title: "Page not found", body: "The page you are looking for does not exist or has been removed.", home: "Back to home" },
  ko: { title: "페이지를 찾을 수 없습니다", body: "찾으시는 페이지가 없거나 제거되었습니다.", home: "홈으로 돌아가기" },
  ja: { title: "ページが見つかりません", body: "お探しのページは存在しないか、移動されました。", home: "ホームへ戻る" },
  fr: { title: "Page introuvable", body: "La page que vous cherchez n’existe pas ou a été supprimée.", home: "Retour à l’accueil" },
  de: { title: "Seite nicht gefunden", body: "Die gesuchte Seite existiert nicht oder wurde entfernt.", home: "Zur Startseite" },
};

function localeFromPath(path: string): Locale {
  const seg = path.replace(/^\/+/, "").split("/")[0];
  return (seg && seg in COPY ? seg : "en") as Locale;
}

export function NotFoundClient() {
  const [copy, setCopy] = useState(COPY.en);
  const [homeHref, setHomeHref] = useState("/en/");

  useEffect(() => {
    const locale = localeFromPath(window.location.pathname);
    setCopy(COPY[locale]);
    setHomeHref(`/${locale}/`);
  }, []);

  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-4">
      {/* 历史 URL 承接：根路径的旧工具 slug（/merge-pdf 等）在语言前缀重构后 404。
          静态托管无法 301，在 404 页用 JS 整页转发到 /en/ 对应工具，保住外链与收录流量。 */}
      <script
        dangerouslySetInnerHTML={{
          __html: `(function(){try{var p=location.pathname.replace(/\\/+$/,'');var seg=p.split('/')[1]||'';if(${JSON.stringify(LEGACY_SLUGS)}.indexOf(seg)>-1){location.replace('/en/'+seg+'/');}}catch(e){}})();`,
        }}
      />
      <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-gray-100">
        <FileQuestion className="h-10 w-10 text-gray-400" />
      </div>
      <h1 className="mt-6 text-2xl font-bold text-gray-900">{copy.title}</h1>
      <p className="mt-2 text-gray-500">{copy.body}</p>
      <Link
        href={homeHref}
        className="mt-6 inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-white hover:bg-primary/90 transition-colors"
      >
        {copy.home}
      </Link>
    </div>
  );
}

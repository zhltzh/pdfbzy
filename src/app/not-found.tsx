import type { Metadata } from "next";
import Link from "next/link";
import { FileQuestion } from "lucide-react";

export const metadata: Metadata = {
  title: { absolute: "Page not found - Aixuno PDF" },
  robots: { index: false, follow: true },
};

/** 旧 slug（英文版曾挂在根路径）→ 新语言前缀结构的历史承接 */
const LEGACY_SLUGS = [
  "merge-pdf","split-pdf","rotate-pdf","delete-pages","extract-pages","crop-pdf",
  "reorder-pages","insert-pages","create-blank-pdf","jpg-to-pdf","png-to-pdf",
  "image-to-pdf","pdf-to-jpg","pdf-to-png","protect-pdf","unlock-pdf","pdf-info",
  "sign-pdf","compress-pdf","ocr-text","watermark-pdf","page-number",
];

export default function RootNotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-4">
      {/* 历史 URL 承接：根路径的旧工具 slug（/merge-pdf 等）在语言前缀重构后 404。
          静态托管无法 301，在 404 页用 JS 整页转发到 /en/ 对应工具，保住外链与收录流量。 */}
      <script
        dangerouslySetInnerHTML={{
          __html: `(function(){try{var p=location.pathname.replace(/\\/+$/,'').replace(/^\\/+/,'');var segs=p.split('/');var first=segs[0]||'';if(first==='guides'){location.replace('/en/'+p+'/');return;}if(${JSON.stringify(LEGACY_SLUGS)}.indexOf(first)>-1){location.replace('/en/'+first+'/');}}catch(e){}})();`,
        }}
      />
      <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-gray-100">
        <FileQuestion className="h-10 w-10 text-gray-400" />
      </div>
      <h1 className="mt-6 text-2xl font-bold text-gray-900">Page not found</h1>
      <p className="mt-2 text-gray-500">
        The page you are looking for does not exist or has been moved.
      </p>
      <Link
        href="/"
        className="mt-6 inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-white hover:bg-primary/90 transition-colors"
      >
        Back to home
      </Link>
    </div>
  );
}

import type { Metadata } from "next";
import Link from "next/link";


export const metadata: Metadata = {
  title: "Free Online PDF Tools — Merge, Split, Convert & Sign | Aixuno PDF",
  description:
    "25+ free online PDF tools that run entirely in your browser. Merge, split, compress, convert, sign — nothing is uploaded.",
  robots: { index: false, follow: true },
  alternates: {
    canonical: "/en/",
  },
};


const QUICK_TOOLS = [
  { href: "/en/merge-pdf", name: "Merge PDF", desc: "Combine multiple PDFs into one" },
  { href: "/en/split-pdf", name: "Split PDF", desc: "Extract page ranges into new files" },
  { href: "/en/compress-pdf", name: "Compress PDF", desc: "Shrink file size up to 85%" },
  { href: "/en/sign-pdf", name: "Sign PDF", desc: "Place your signature anywhere" },
  { href: "/zh/merge-pdf", name: "合并 PDF", desc: "多个 PDF 合并为一个文件" },
  { href: "/zh/compress-pdf", name: "压缩 PDF", desc: "最高可减小 85% 体积" },
];

export default function RootLanding() {
  return (

    <div className="flex min-h-screen flex-col bg-white">
      <noscript>
        <meta httpEquiv="refresh" content="0;url=/en/" />
      </noscript>
      <script
        dangerouslySetInnerHTML={{

          __html: `(function(){try{var ls=navigator.languages&&navigator.languages.length?navigator.languages:[navigator.language||"en"];for(var i=0;i<ls.length;i++){var l=String(ls[i]||"").toLowerCase();if(l.indexOf("zh")===0){location.replace("/zh/");return}if(l.indexOf("ko")===0){location.replace("/ko/");return}if(l.indexOf("ja")===0){location.replace("/ja/");return}if(l.indexOf("fr")===0){location.replace("/fr/");return}if(l.indexOf("de")===0){location.replace("/de/");return}}location.replace("/en/")}catch(e){location.replace("/en/")}})();`,
        }}
      />
      <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col items-center justify-center px-4 py-16 text-center">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-600 text-2xl font-bold text-white">
          P
        </div>
        <h1 className="mt-4 text-2xl font-bold text-gray-900">Aixuno PDF</h1>
        <p className="mt-2 text-sm text-gray-500">
          Free online PDF tools — everything runs in your browser. / 免费在线 PDF 工具
        </p>
        <div className="mt-6 grid w-full grid-cols-1 gap-3 sm:grid-cols-2">
          <Link
            href="/en/"
            className="rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-500"
          >
            English →
          </Link>
          <Link
            href="/zh/"
            className="rounded-xl border border-gray-200 px-6 py-3 text-sm font-semibold text-gray-700 transition-colors hover:border-gray-300"
          >
            中文 →
          </Link>
        </div>
        <ul className="mt-8 grid w-full grid-cols-2 gap-2 text-left text-xs text-gray-500 sm:grid-cols-3">
          {QUICK_TOOLS.map((t) => (
            <li key={t.href}>
              <Link href={t.href} className="block rounded-lg border border-gray-100 px-3 py-2 transition-colors hover:border-blue-200 hover:text-blue-600">
                <strong className="block font-semibold">{t.name}</strong>
                <span className="mt-0.5 block">{t.desc}</span>
              </Link>
            </li>
          ))}
        </ul>
      </main>
    </div>
  );
}

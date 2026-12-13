import type { Metadata } from "next";
import "./globals.css";

/**
 * Root shell for the "/" landing only. All locale pages render through
 * [locale]/layout.tsx (which owns its own <html lang>). Keep this file
 * minimal — the landing is a noindex redirect entry, not a content page.
 */
export const metadata: Metadata = {

  robots: { index: false, follow: true },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>

        {/* AIXUNO 主题初始化：先于首帧执行，防深色闪白（视觉生效于 P4 token 迁移后） */}
        <script
          dangerouslySetInnerHTML={{

            __html: `(function(){try{var s=localStorage.getItem("aixuno-theme");if(s==="light"||s==="dark"){document.documentElement.setAttribute("data-theme",s)}}catch(e){}})();`,
          }}
        />
      </head>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}

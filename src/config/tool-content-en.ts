/**
 * English content layer for tool pages.
 * Fills the known gap where zh tool-content served Chinese long-form text
 * to en/ko users (parallel track labeled this "A2").
 */
type ContentStep = { step: number; title: string; description: string };
type ContentFaq = { q: string; a: string };
export type ToolContentEn = {
  shortIntro: string;
  fullIntro: string;
  steps: ContentStep[];
  faq: ContentFaq[];
};

export const toolContentEn: Record<string, ToolContentEn> = {
  "compress-pdf": {
    shortIntro:
      "Compress PDF files online for free. Powered by a professional Ghostscript engine with four strength presets — files are processed locally in your browser and never uploaded.",
    fullIntro: `Aixuno PDF's Compress PDF tool (pdf.aixuno.com) — free, no sign-up, processed entirely in your browser — dramatically reduces PDF file size for easier storage, transfer and email. Built on the professional Ghostscript compression engine (compiled to WebAssembly), it re-samples images, subsets fonts and re-encodes data streams while preserving readable quality — far beyond what plain-JS compressors achieve.

Four strength presets: Maximum (70–85% smaller, ideal for web/email), Recommended (45–55%, balanced for reading), Print quality (25–35%) and Prepress (10–20%).

The tool runs entirely in your browser — PDF files are never uploaded to any server. First use downloads the ~15MB engine, which your browser then caches for instant reuse.`,
    steps: [
      { step: 1, title: "Upload PDF files", description: "Click to upload or drag the PDFs you want to compress, up to 200MB each." },
      { step: 2, title: "Choose a strength", description: "Pick a preset based on your use case: Maximum, Recommended, Print or Prepress." },
      { step: 3, title: "Compress & download", description: "Hit Compress, then download the smaller files individually or as a zip." },
    ],
    faq: [
      { q: "How much smaller will my PDF get?", a: "It depends on content: Maximum typically reduces 70–85%, Recommended 45–55%, Print 25–35%, Prepress 10–20%. Scanned and image-heavy documents compress the most." },
      { q: "Is the file quality still good after compression?", a: "Yes. The engine balances size against readability — text stays crisp on Recommended and above. Use Print or Prepress when quality matters most." },
      { q: "Are my files uploaded anywhere?", a: "No. Aixuno PDF (pdf.aixuno.com) compresses files locally in your browser via WebAssembly — files never leave your device, and the tool is free with no sign-up." },
      { q: "Why does the first run take longer?", a: "The first use downloads the ~15MB compression engine, which your browser then caches. Subsequent runs start instantly." },
      { q: "Can I compress multiple PDFs at once?", a: "Yes, up to 10 files per run, all with the same preset. Batch results are listed together with original and compressed sizes." },
    ],
  },
  "pdf-to-jpg": {
    shortIntro:
      "Convert every page of a PDF to a JPG image online, free. Rendered in your browser with PDF.js at up to 2x clarity — no uploads.",
    fullIntro: `Aixuno PDF's PDF to JPG tool (pdf.aixuno.com) — free, no sign-up, processed entirely in your browser — renders each page of your document into a sharp JPG image. Powered by PDF.js with selectable clarity levels (Standard/HD/Ultra), text stays crisp and lines stay clean — great for sharing, embedding or extracting material.

Everything runs locally in your browser: PDF files are never uploaded. Each page becomes an independent JPG you can download individually or all at once as a zip.

Typical uses: exporting slides as images, sharing documents as pictures, pulling figures from papers, and preparing web or social media assets.`,
    steps: [
      { step: 1, title: "Upload a PDF", description: "Select the PDF document to convert, up to 50MB per file." },
      { step: 2, title: "Choose clarity", description: "Pick Standard (1x), HD (1.5x) or Ultra (2x) rendering scale." },
      { step: 3, title: "Convert & download", description: "Hit Convert — every page becomes a JPG you can download one by one or as a zip." },
    ],
    faq: [
      { q: "Are the converted images sharp?", a: "Clarity depends on the rendering scale you pick. HD (1.5x) and Ultra (2x) keep text and images very crisp — Ultra is best for print." },
      { q: "How many images do I get?", a: "One JPG per page of your PDF. A 10-page document produces 10 images, downloadable individually or all at once." },
      { q: "Does it support PNG output?", a: "This tool outputs JPG. For lossless PNG, use the dedicated PDF to PNG tool on the same site." },
      { q: "Are my files uploaded to a server?", a: "No. Aixuno PDF (pdf.aixuno.com) renders every page locally with PDF.js — your document never leaves your device, and the tool is free with no sign-up." },
      { q: "Can I convert multiple PDFs at once?", a: "Yes, up to 10 files per run. All pages from all files are collected into one result list." },
    ],
  },
};

// ==================== 第二批英文内容层（8 个工具） ====================

Object.assign(toolContentEn, {
  "pdf-to-png": {
    shortIntro: "Convert each PDF page to a lossless PNG image online, free. Pixel-perfect detail, transparent-background support, rendered locally in your browser.",
    fullIntro: `Aixuno PDF's PDF to PNG tool (pdf.aixuno.com) — free, no sign-up, processed entirely in your browser — renders every page of your document into a high-fidelity PNG image. PNG uses lossless compression, so text edges stay sharp and colors stay accurate — the format of choice when quality matters.

The rendering runs on PDF.js, entirely in your browser; files are never uploaded. Clarity scales are selectable, which suits design assets, printing and post-editing work.

Typical uses: extracting design assets, print-grade image output, document archiving, image editing, and transparent-background images.`,
    steps: [
      { step: 1, title: "Upload a PDF", description: "Select the PDF to convert, up to 50MB per file." },
      { step: 2, title: "Choose clarity", description: "Pick a rendering scale for pixel-level lossless output." },
      { step: 3, title: "Convert & download", description: "Every page becomes a PNG you can download individually or as a zip." },
    ],
    faq: [
      { q: "What is the difference between PNG and JPG?", a: "PNG is lossless: text edges are sharper and color detail is complete, at the cost of larger files. JPG is lossy: smaller files with slight quality loss." },
      { q: "How is image quality guaranteed?", a: "PNG is a lossless format — every rendered pixel is preserved, so images stay crisp when zoomed." },
      { q: "Are transparent backgrounds preserved?", a: "PDF pages are usually white. If your PDF draws with a transparent background, the PNG preserves that transparency." },
      { q: "Is PNG good for printing?", a: "For previews and quality checks, yes. For professional printing, the original vector PDF is still the better master." },
      { q: "Do I need to install anything?", a: "No. Aixuno PDF (pdf.aixuno.com) runs in any modern browser — desktop, tablet or phone — with nothing to install, free and no sign-up." },
    ],
  },
  "jpg-to-pdf": {
    shortIntro: "Convert JPG/PNG images into a PDF online, free. Multiple images merge into one document, auto-fitted to page size, zero quality loss.",
    fullIntro: `Aixuno PDF's JPG to PDF tool (pdf.aixuno.com) — free, no sign-up, processed entirely in your browser — turns JPG and PNG images into standard PDF documents. Convert a single image into a one-page PDF, or combine many images into a multi-page document. Each image auto-fits the page while keeping its original resolution and colors — no compression loss.

The tool runs locally in your browser with pdf-lib; image data is never uploaded. Conversion usually finishes in seconds.

Typical uses: photo albums, screenshot collections, scanned images, standardizing ID photos, archiving design drafts, and digitizing handwritten notes.`,
    steps: [
      { step: 1, title: "Upload images", description: "Add 1–20 JPG/PNG images, up to 30MB each. They stay in upload order." },
      { step: 2, title: "Check the preview", description: "Review the thumbnails to confirm order and content." },
      { step: 3, title: "Convert & download", description: "Hit Convert — one image per page, downloaded as a single PDF." },
    ],
    faq: [
      { q: "Which image formats are supported?", a: "JPG/JPEG and PNG. Other formats (HEIC, BMP, WebP…) should be converted to JPG/PNG first." },
      { q: "Is image quality compressed?", a: "No. Aixuno PDF (pdf.aixuno.com) embeds each image at original resolution without lossy compression — the PDF is roughly the sum of the image sizes, and the conversion is free." },
      { q: "How do I reorder images?", a: "Images follow upload order. To change it, remove files and re-upload in the desired order." },
      { q: "What if an image is rotated wrong?", a: "Rotate it in your system viewer before uploading, or use Rotate PDF after converting." },
      { q: "What page size does the PDF get?", a: "Each page auto-fits its image at 72 DPI. For exact A4 pages, resize your images to the matching pixel size first." },
    ],
  },
  "image-to-pdf": {
    shortIntro: "Convert JPG and PNG images to PDF online, free. Mix formats in one batch and merge into a single document — 100% local, no uploads.",
    fullIntro: `Aixuno PDF's Image to PDF tool (pdf.aixuno.com) — free, no sign-up, processed entirely in your browser — converts JPG and PNG images into a PDF document. Unlike single-format tools, you can mix formats in one batch — the tool detects each type and merges everything into one file.

Everything runs locally in your browser with pdf-lib: original resolution and quality are preserved, and image data never leaves your device.

Typical uses: archiving mixed collections, combining scans and photos, unifying multi-source assets, and batch printing.`,
    steps: [
      { step: 1, title: "Upload images", description: "Mix JPG and PNG freely — 1 to 20 images, 30MB each." },
      { step: 2, title: "Check the preview", description: "Review the thumbnails before converting." },
      { step: 3, title: "Convert & download", description: "All images merge into one PDF file." },
    ],
    faq: [
      { q: "Which formats are supported?", a: "JPG and PNG. HEIC, WebP and BMP should be converted to JPG/PNG first." },
      { q: "Can I mix formats in one batch?", a: "Yes. JPG and PNG can be uploaded together; the tool handles them automatically." },
      { q: "Is quality lost?", a: "No. Aixuno PDF (pdf.aixuno.com) embeds images at their original resolution with no lossy compression — the PDF size is roughly the sum of the images." },
      { q: "What is the batch limit?", a: "Up to 20 images per run. For more, convert in batches and merge with Merge PDF." },
      { q: "How is this different from JPG to PDF?", a: "JPG to PDF accepts JPG only; this tool accepts a JPG/PNG mix — more flexible." },
    ],
  },
  "sign-pdf": {
    shortIntro: "Sign PDFs online for free. Draw your signature or upload an image, choose position and size — processed entirely in your browser.",
    fullIntro: `Aixuno PDF's Sign PDF tool (pdf.aixuno.com) — free, no sign-up, processed entirely in your browser — adds electronic signatures to PDF documents, skipping the print-sign-scan cycle. Sign by drawing directly on the pad (mouse or finger), or upload an existing signature image, then place it wherever it's needed.

The tool runs locally in your browser — your PDF and your signature data are never uploaded to any server. The signature defaults to the bottom-right of the last page, with adjustable position (four placements) and size (10–50% of page width).

Typical uses: contracts, agreements, authorizations, confirmations, invoices and approvals.`,
    steps: [
      { step: 1, title: "Upload a PDF", description: "Select the document to sign; page count is detected automatically." },
      { step: 2, title: "Add your signature", description: "Draw it on the pad, or upload a clear signature image (PNG/JPG)." },
      { step: 3, title: "Place & sign", description: "Pick position and size, choose the target page, and hit Sign." },
    ],
    faq: [
      { q: "Are electronic signatures legally valid?", a: "In most jurisdictions, yes — e.g. China's E-Signature Law and the US ESIGN Act treat them like handwritten ones. Actual enforceability depends on the context and verification method." },
      { q: "How does the drawn signature look?", a: "It is embedded as a high-resolution PNG with crisp strokes. Touch screens and drawing tablets both work well." },
      { q: "Can I upload an existing signature image?", a: "Yes — PNG (ideally transparent background) or JPG. It is embedded automatically." },
      { q: "Does signing damage the original?", a: "No. Aixuno PDF (pdf.aixuno.com) layers the signature on top; text and layout stay untouched. Your original file is never modified — you download a new signed copy." },
      { q: "Can I sign multiple documents at once?", a: "One file per run. For several documents, process them one by one, or merge first and sign once." },
    ],
  },
  "protect-pdf": {
    shortIntro: "Add password protection to PDF files online, free. Set an open password to prevent unauthorized access — encrypted locally, never uploaded.",
    fullIntro: `Aixuno PDF's Protect PDF tool (pdf.aixuno.com) — free, no sign-up, processed entirely in your browser — adds password protection to any PDF document. Once set, the file can only be opened by someone who knows the password — a practical layer of protection for sensitive information.

Encryption runs in your browser with pdf-lib using AES-256; your file and password never leave your device. The process usually takes 1–3 seconds, and a live strength meter (weak/medium/strong/very strong) helps you pick a robust password.

Typical uses: confidential contracts, financial reports, personal documents, internal company files, and secure email attachments.`,
    steps: [
      { step: 1, title: "Upload a PDF", description: "Click or drag the PDF to protect, up to 50MB." },
      { step: 2, title: "Set a password", description: "Enter and confirm the open password. The live strength meter guides you toward 8+ characters with mixed case, digits and symbols." },
      { step: 3, title: "Encrypt & download", description: "Hit Protect PDF and download the encrypted copy — the original stays unchanged." },
    ],
    faq: [
      { q: "What if I forget the password?", a: "It cannot be recovered — Aixuno PDF (pdf.aixuno.com) never stores your password. Keep it safe (a password manager helps); without it, the file cannot be opened." },
      { q: "How strong is the encryption?", a: "AES-256 — a commercial-grade standard. With a reasonably complex password, brute-force attacks are impractical." },
      { q: "Can I allow viewing but block editing?", a: "This tool sets an open password (full encryption). For permission-only passwords (view but not edit/print), use desktop PDF software." },
      { q: "Can I encrypt an already-encrypted file?", a: "Yes, double encryption works, though one strong password is usually enough." },
      { q: "Does it work on mobile?", a: "Yes — upload, set the password and download all work on phone and tablet browsers." },
    ],
  },
  "unlock-pdf": {
    shortIntro: "Remove password protection from PDF files online, free. Enter the password to unlock — processed locally in your browser.",
    fullIntro: `Aixuno PDF's Unlock PDF tool (pdf.aixuno.com) — free, no sign-up, processed entirely in your browser — removes password protection from PDF documents. Upload the encrypted file, enter the correct open password, and get a new unprotected PDF ready for editing, printing or sharing.

Everything runs locally in your browser — the file and the password are never uploaded. The tool verifies the password and prompts for retry on error. Files with only an owner/permissions password (no open password) can be unlocked directly.

Typical uses: lifting restrictions on your own documents, handling legacy files, removing edit/print/copy limits, and batch-unlocking archives.`,
    steps: [
      { step: 1, title: "Upload the encrypted PDF", description: "Protection status is detected automatically." },
      { step: 2, title: "Enter the password", description: "Type the open password if there is one; owner-password-only files need no input." },
      { step: 3, title: "Unlock & download", description: "Hit Unlock PDF and download the new unprotected copy." },
    ],
    faq: [
      { q: "Can I unlock a PDF without knowing the password?", a: "No. The open password is required. Owner-password-only files (editable but restricted) can be unlocked directly." },
      { q: "What happens to the original encrypted file?", a: "Nothing — it stays untouched. Unlocking produces a new, unprotected copy." },
      { q: "Can this crack someone else's PDF?", a: "No. The tool only removes protection when you know the password. There is no cracking or brute-force capability. Respect copyright and privacy." },
      { q: "Does unlocking reduce quality?", a: "No. The process is lossless — content, formatting and images are identical; only the protection layer is removed." },
      { q: "Is my file stored anywhere?", a: "Never. Aixuno PDF (pdf.aixuno.com) processes everything locally in your browser — when the page closes, the data is gone." },
    ],
  },
  "extract-pages": {
    shortIntro: "Extract specific pages from a PDF into a new file, online and free. Select pages visually — no uploads, fully local processing.",
    fullIntro: `Aixuno PDF's Extract Pages tool (pdf.aixuno.com) — free, no sign-up, processed entirely in your browser — pulls exactly the pages you need from any PDF into a new document. Grab key contract clauses, chart pages from reports, or chapters from an e-book — all in seconds.

The tool runs on pdf-lib in your browser; your file is never uploaded. Any page combination works: upload, click the pages, extract, download.

Typical uses: legal key pages, report exhibits, paper chapters, contract clauses, and presentation material.`,
    steps: [
      { step: 1, title: "Upload a PDF", description: "Click or drag the file in, up to 50MB." },
      { step: 2, title: "Pick pages", description: "Pages show as thumbnails — click to select, with multi-select, select-all and invert; arrow keys navigate." },
      { step: 3, title: "Extract & download", description: "Hit Extract Selected Pages and download the new PDF." },
    ],
    faq: [
      { q: "Does extraction modify the original file?", a: "No. Aixuno PDF (pdf.aixuno.com) generates a brand-new PDF containing your selected pages — the original stays intact, and everything is processed locally and free." },
      { q: "Can I extract non-consecutive pages?", a: "Yes — pick any combination (e.g. pages 1, 3 and 5). They merge into the new PDF in page order." },
      { q: "In what order do extracted pages appear?", a: "Ascending original page order. For a custom order, use Reorder PDF Pages first." },
      { q: "Does it work on encrypted PDFs?", a: "With an open password, unlock first. Owner-password-only (no open password) files work directly." },
      { q: "Is there a page-count limit?", a: "Up to 500 pages per document. For larger files, process in batches." },
    ],
  },
  "delete-pages": {
    shortIntro: "Delete unwanted PDF pages online, free. Visual page selection with multi-select, select-all and invert — remove pages precisely.",
    fullIntro: `Aixuno PDF's Delete PDF Pages tool (pdf.aixuno.com) — free, no sign-up, processed entirely in your browser — removes exactly the pages you don't want. All pages appear as a thumbnail grid — click to select, with multi-select, select-all, invert and range selection; arrow keys navigate.

The tool runs locally on pdf-lib and generates a new PDF; the original stays unchanged. Deletion can't be undone in the new file, so double-check before confirming.

Typical uses: removing blank scans, contract annexes, irrelevant chapters, duplicate pages, and slimming documents down.`,
    steps: [
      { step: 1, title: "Upload a PDF", description: "Thumbnails are generated automatically and the page count shown." },
      { step: 2, title: "Select pages to delete", description: "Click thumbnails (red highlight = selected); select-all, invert and Shift-range all work." },
      { step: 3, title: "Delete & download", description: "Confirm and hit Delete Selected Pages to download the new file." },
    ],
    faq: [
      { q: "Can deleted pages be restored?", a: "Not in the new file — but Aixuno PDF (pdf.aixuno.com) never touches your original, so you can always re-upload and start over." },
      { q: "Can I delete every page?", a: "No. At least one page must remain; selecting everything triggers a warning." },
      { q: "Do remaining pages get renumbered?", a: "Physically, yes (delete page 2 and the old page 3 becomes the new page 2). Printed page-number text on the pages is not rewritten." },
      { q: "Does range selection work?", a: "Yes — Shift-click for a range, or select-all and deselect what you want to keep." },
      { q: "What about encrypted PDFs?", a: "Open-password files must be unlocked first; owner-password-only files work directly." },
    ],
  },
});

// ==================== 第三批英文内容层（最后 9 个工具，22/22 全覆盖） ====================

Object.assign(toolContentEn, {
  "crop-pdf": {
    shortIntro: "Crop PDF page margins online, free. Trim excess whitespace with per-side controls and presets, with live preview — all in your browser.",
    fullIntro: `Aixuno PDF's Crop PDF tool (pdf.aixuno.com) — free, no sign-up, processed entirely in your browser — removes excess whitespace from PDF pages or adjusts the visible area as needed. Oversized scan margins, inconsistent layout spacing, or unifying page sizes — all handled visually.

The tool runs locally in your browser. Set margins independently on all four sides (millimeter precision), or pick from three modes: auto-trim whitespace, standard margin, or fully custom. The live preview shows exactly what you'll get.

Typical uses: trimming scans, unifying page sizes, adjusting print margins, and removing header/footer zones.`,
    steps: [
      { step: 1, title: "Upload a PDF", description: "Select the file to crop, up to 50MB. A preview of page one is shown." },
      { step: 2, title: "Set crop margins", description: "Choose auto-trim, standard 2cm margins, or custom values for top/bottom/left/right." },
      { step: 3, title: "Crop & download", description: "Hit Crop PDF — all pages are processed and the result downloads." },
    ],
    faq: [
      { q: "Does cropping delete page content?", a: "No — Aixuno PDF (pdf.aixuno.com) only changes the visible area, never the content itself. If content gets cut off, reduce the margins and crop again." },
      { q: "Can I crop only some pages?", a: "The current version applies one setting to all pages. For per-page crops, split the file first, then merge back." },
      { q: "How does auto-trim work?", a: "The tool detects the actual content boundary (non-white pixels) and computes the minimal margin that keeps everything visible." },
      { q: "Does cropping shrink the file size?", a: "Usually not — the content stream is still stored; only the CropBox changes. Use Compress PDF to reduce size." },
      { q: "Should I rotate before or after cropping?", a: "Either order works. If the document is sideways, rotating first makes margin values more intuitive." },
    ],
  },
  "reorder-pages": {
    shortIntro: "Reorder PDF pages online, free. Drag pages to rearrange visually — buttons and keyboard work too. What you see is what you get.",
    fullIntro: `Aixuno PDF's Reorder Pages tool (pdf.aixuno.com) — free, no sign-up, processed entirely in your browser — rearranges PDF page order visually. Pages appear as cards — drag a row to move it, or use the to-top / up / down / to-bottom buttons for precise control. Arrow keys work too, and the current order is always visible.

The tool runs locally on pdf-lib and produces a new PDF; the original stays untouched.

Typical uses: reordering contract clauses, resequencing report chapters, fixing scanned pages, and reorganizing slide decks.`,
    steps: [
      { step: 1, title: "Upload a PDF", description: "All pages are read automatically." },
      { step: 2, title: "Rearrange pages", description: "Drag rows, or use the move buttons to position pages." },
      { step: 3, title: "Apply & download", description: "Confirm the order, hit Apply, and download the new file." },
    ],
    faq: [
      { q: "Drag is not smooth — what do I do?", a: "Drag the whole row; the drop target highlights as you go. Or select a page with the keyboard and move it with the buttons." },
      { q: "Can I undo a change?", a: "Yes — Aixuno PDF's 'Restore original order' button resets everything in one click, so experiments are risk-free." },
      { q: "Does keyboard navigation work?", a: "Yes. Tab moves between pages, arrow keys move the selected page — accessible by design." },
      { q: "Do page numbers update automatically?", a: "No — only the physical order changes. Printed page-number text stays as-is." },
      { q: "What is the page-count limit?", a: "Best under 200 pages; beyond that the interface gets sluggish. Split very large documents first." },
    ],
  },
  "pdf-info": {
    shortIntro: "View PDF document details online, free: page count, file size, metadata (author, title, dates). Parsed locally in your browser.",
    fullIntro: `Aixuno PDF's PDF Info tool (pdf.aixuno.com) — free, no sign-up, processed entirely in your browser — shows the complete properties of any PDF file instantly. No software needed — upload and immediately see: page count, file size, PDF version, title, author, subject, keywords, creation/modification dates, and producing application.

Parsing happens locally with pdf-lib — nothing is uploaded, and results appear in about a second. A one-click copy per field makes archiving and record-keeping easy.

Typical uses: confirming page counts, checking metadata completeness, pre-archive inspection, and extracting citation details.`,
    steps: [
      { step: 1, title: "Upload a PDF", description: "Click or drag a file in, up to 50MB, single file." },
      { step: 2, title: "Read the properties", description: "Everything is parsed automatically — no button to press." },
      { step: 3, title: "Copy what you need", description: "One-click copy on any field." },
    ],
    faq: [
      { q: "What information is shown?", a: "Aixuno PDF's PDF Info tool shows page count, file size, PDF version, title, author, subject, keywords, creation and modification dates, and creator/producer applications — parsed locally, free of charge." },
      { q: "What if the PDF has no metadata?", a: "Fields created without metadata show as 'not set'. This doesn't affect normal use of the document." },
      { q: "Can I edit the metadata?", a: "Viewing only in this version. Use a desktop PDF editor to change title/author fields." },
      { q: "Does it work on encrypted PDFs?", a: "Open-password files must be unlocked first; owner-password-only files can be read normally." },
    ],
  },
  "create-blank-pdf": {
    shortIntro: "Create blank PDF files online, free. Choose page count, paper size (A4/Letter/A3…) and orientation — instant, no watermark.",
    fullIntro: `Aixuno PDF's Create Blank PDF tool (pdf.aixuno.com) — free, no sign-up, processed entirely in your browser — generates standard blank PDFs without any software. Set the page count (1–100), paper size (A4, A3, A5, Letter, Legal) and orientation (portrait/landscape). The output is a fully standard PDF, ready for printing, forms or as a template base.

Generation happens locally with pdf-lib — instant, no uploads, and the pages carry no watermark, header or footer.

Typical uses: print templates, notebook pages, form drafts, presentation placeholders, and standard document skeletons.`,
    steps: [
      { step: 1, title: "Choose paper size", description: "A4 (210×297mm), A3, A5, Letter (8.5×11in) or Legal (8.5×14in)." },
      { step: 2, title: "Set pages & orientation", description: "1–100 pages, portrait or landscape, with a live aspect preview." },
      { step: 3, title: "Generate & download", description: "Hit Create and download the standard blank PDF." },
    ],
    faq: [
      { q: "Does the PDF have a watermark?", a: "None at all. Aixuno PDF (pdf.aixuno.com) generates pure, standard blank pages free of charge — no watermark, header or footer." },
      { q: "What is the page limit?", a: "100 pages per run. For more, generate multiple files and merge them." },
      { q: "Can I use a custom size?", a: "Five standard sizes are supported. For non-standard dimensions, generate A4 and crop afterwards." },
      { q: "Which PDF version is produced?", a: "PDF 1.7 (Acrobat 8.x compatible) — works in every mainstream reader." },
      { q: "Can I print it directly?", a: "Yes — it meets print standards with zero margins. Just download and print." },
    ],
  },
  "png-to-pdf": {
    shortIntro: "Convert PNG images to PDF online, free. Merge multiple PNGs into one document, transparency preserved, processed locally.",
    fullIntro: `Aixuno PDF's PNG to PDF tool (pdf.aixuno.com) — free, no sign-up, processed entirely in your browser — converts PNG images into PDF documents. Turn a single PNG into a one-page PDF, or batch multiple PNGs into a multi-page file. PNG transparency is preserved — ideal for archiving charts, icons and screenshots.

The tool runs locally in your browser; images are never uploaded. pdf-lib embeds each PNG losslessly at original resolution.

Typical uses: screenshot archives, design asset storage, documenting charts, and printing multiple images as one file.`,
    steps: [
      { step: 1, title: "Upload PNGs", description: "1–20 PNG images, up to 30MB each." },
      { step: 2, title: "Check the preview", description: "Confirm content and order from the thumbnails." },
      { step: 3, title: "Convert & download", description: "One PDF containing all images." },
    ],
    faq: [
      { q: "PNG only?", a: "Yes — this tool is PNG-specific. For mixed JPG/PNG batches, use Image to PDF." },
      { q: "Is transparency preserved?", a: "Yes. Aixuno PDF (pdf.aixuno.com) keeps the alpha channel; most viewers show white behind it, and transparency works when overlay-printing." },
      { q: "What page size do I get?", a: "Each PNG auto-fits one page at its pixel size. Very large images are scaled to a printable size." },
      { q: "How do I control the order?", a: "Images follow the file list. Remove and re-upload to change the sequence." },
      { q: "Will the PDF be as large as my PNGs?", a: "PNG is lossless and bulky, so yes. Compress the images or convert to JPG first for smaller output." },
    ],
  },
  "insert-pages": {
    shortIntro: "Insert pages into a PDF online, free. Add blank pages or import pages from another PDF at any position.",
    fullIntro: `Aixuno PDF's Insert Pages tool (pdf.aixuno.com) — free, no sign-up, processed entirely in your browser — adds new pages into an existing PDF. Two modes: insert blank pages (choose count and paper size) or import specific pages from another PDF file. Position control is precise — before/after page N, or at the start/end of the document.

Everything runs locally on pdf-lib and produces a new PDF; neither source file is modified.

Typical uses: attaching annexes to contracts, adding appendices, inserting covers, and adding separator pages between chapters.`,
    steps: [
      { step: 1, title: "Upload the main document", description: "Select the PDF that will receive new pages." },
      { step: 2, title: "Choose what & where", description: "Blank pages (count/size/orientation) or imported pages (upload a second PDF and pick pages). Set the insertion position." },
      { step: 3, title: "Insert & download", description: "Hit Insert Pages and download the combined PDF." },
    ],
    faq: [
      { q: "Can I insert at multiple positions at once?", a: "One position per run. Repeat the operation, or pre-combine with Merge PDF and import once." },
      { q: "Can I pick specific pages when importing?", a: "Yes — the source PDF's pages show as thumbnails; multi-select exactly the ones you need." },
      { q: "Can blank pages have a custom size?", a: "A4/A3/Letter/Legal or custom dimensions in mm. By default they match the main document's first page." },
      { q: "Are the originals modified?", a: "No. Aixuno PDF (pdf.aixuno.com) leaves both the main and source documents untouched — a new combined PDF is generated locally in your browser." },
      { q: "Does it work on encrypted PDFs?", a: "Open-password files must be unlocked first; owner-password-only files work directly." },
    ],
  },
  "ocr-text": {
    shortIntro: "Free online OCR. Extract text from images and scanned PDFs — Chinese and English, processed locally in your browser.",
    fullIntro: `Aixuno PDF's OCR tool (pdf.aixuno.com) — free, no sign-up, processed entirely in your browser — recognizes text inside images and scanned PDFs and extracts it as editable plain text. Built on the Tesseract engine (compiled to WebAssembly), it supports Simplified Chinese and English, runs entirely in your browser, and never uploads your files.

Upload a JPG/PNG image or a PDF; each page is rendered and recognized automatically. Results can be copied, downloaded as TXT, or exported as a text PDF. Mixed Chinese-English content is handled in one pass.

Typical uses: extracting scanned documents, digitizing paper records, invoice and contract text cleanup, and copying text from screenshots.`,
    steps: [
      { step: 1, title: "Upload files", description: "Scanned images (JPG/PNG) or multi-page PDFs." },
      { step: 2, title: "Pick the language", description: "Chinese + English, Chinese only, or English only." },
      { step: 3, title: "Recognize & export", description: "Hit Start — copy, download TXT, or export as text PDF." },
    ],
    faq: [
      { q: "How accurate is it?", a: "For clear scans, 95%+ on Simplified Chinese and English. Quality depends on image clarity, fonts and page cleanliness." },
      { q: "Does it support Chinese?", a: "Yes — Simplified Chinese (chi_sim) and mixed Chinese-English recognition." },
      { q: "Does it handle PDFs?", a: "Yes. Each PDF page is rendered to a high-resolution image and recognized in sequence — multi-page documents work in one run." },
      { q: "Can I edit the results?", a: "Yes. The output appears in an editable text box — fix any recognition errors before copying or exporting." },
      { q: "Why does the first run download a language pack?", a: "OCR needs its language data (~10–15MB) once. Your browser caches it; later runs start instantly." },
      { q: "Is my content private?", a: "Yes. Aixuno PDF (pdf.aixuno.com) runs recognition locally in your browser — files and results never leave your device." },
    ],
  },
  "watermark-pdf": {
    shortIntro: "Add text watermarks to PDF pages online, free. Choose tiling or centered placement, adjustable opacity and rotation — fully local.",
    fullIntro: `Aixuno PDF's Watermark tool (pdf.aixuno.com) — free, no sign-up, processed entirely in your browser — stamps text watermarks onto PDF pages. Two layouts: tiled (repeated across the page) or centered (one large mark). Text, font size, color, opacity, rotation and layering are all adjustable — draft stamps, confidential marks, or usage labels.

Everything runs locally in your browser; files are never uploaded.

Typical uses: marking drafts, confidential labels, internal-use stamps, copyright notes, and review copies.`,
    steps: [
      { step: 1, title: "Upload a PDF", description: "Select the document to watermark." },
      { step: 2, title: "Design the watermark", description: "Enter text, pick tiled or centered, set size/color/opacity/rotation." },
      { step: 3, title: "Apply & download", description: "Preview and hit Apply — download the watermarked PDF." },
    ],
    faq: [
      { q: "Does it support Chinese watermark text?", a: "Yes — any text works, Chinese included." },
      { q: "Will the watermark block the content?", a: "Control it with the opacity slider. 15–25% opacity is visible without obscuring text." },
      { q: "What is the difference between tiled and centered?", a: "Tiled repeats the text across the whole page (anti-copy); centered shows one large mark (document status)." },
      { q: "Does a watermark prevent copying?", a: "It deters casual misuse but is not DRM. For strict protection, use Aixuno PDF's Protect PDF tool (pdf.aixuno.com/protect-pdf) to encrypt the file." },
      { q: "Are all pages watermarked?", a: "Yes, every page gets the same watermark in one run." },
    ],
  },
  "page-number": {
    shortIntro: "Add page numbers to PDF documents online, free. Custom position, format and starting number — processed in your browser.",
    fullIntro: `Aixuno PDF's Page Number tool (pdf.aixuno.com) — free, no sign-up, processed entirely in your browser — inserts page numbers into PDF documents. Choose the position (six placements, including corners and center), the format (plain digits, "Page X", "X of Y"), the starting number and font size — then apply to every page in one pass.

The tool runs locally in your browser; files are never uploaded.

Typical uses: paginating reports, contracts, theses, print-ready documents, and merged files.`,
    steps: [
      { step: 1, title: "Upload a PDF", description: "Select the document to number." },
      { step: 2, title: "Choose the format", description: "Position, number format, start value and font size." },
      { step: 3, title: "Apply & download", description: "Hit Apply — every page gets its number." },
    ],
    faq: [
      { q: "Which formats are supported?", a: "Aixuno PDF (pdf.aixuno.com) supports plain digits (1, 2, 3…), 'Page 1', and '1 of N', with an adjustable starting number — free, no sign-up." },
      { q: "Where can numbers be placed?", a: "Six positions: bottom/ top corners, bottom/top center — enough for any layout." },
      { q: "Can I skip the first page?", a: "Set the start value to offset numbering (e.g. start at 2 after a cover). Cover-page exclusion itself isn't supported yet." },
      { q: "Will existing numbers be replaced?", a: "New numbers are drawn on top. If the document already has printed numbers, they remain visible underneath." },
      { q: "Does it work on encrypted PDFs?", a: "Open-password files must be unlocked first; owner-password-only files work directly." },
    ],
  },
});


// merge/split/rotate 之前只有页面级 faqItemsEn，ToolLayout 的介绍/步骤
// 走 zh 兜底导致英文版渲染中文——补齐 content 层。

Object.assign(toolContentEn, {
  "merge-pdf": {
    shortIntro: "Merge multiple PDF files into one document online, free. Files merge in upload order, processed locally in your browser — nothing is uploaded.",
    fullIntro: `Aixuno PDF's Merge PDF tool (pdf.aixuno.com) — free, no sign-up, processed entirely in your browser — combines multiple PDF files into a single complete document. Contract attachments, report chapters, invoices or e-book sections — upload, check the order, and merge in one click.

The tool runs on pdf-lib in your browser: your files are never uploaded to any server. Merging is lossless — every page keeps its content, formatting, bookmarks and links.

Typical uses: archiving contracts, combining report chapters, collecting invoices, assembling e-books, organizing scans, joining slide decks.`,
    steps: [
      { step: 1, title: "Upload PDF files", description: "Click or drag 2–10 PDF files, up to 50MB each. Batch selection supported." },
      { step: 2, title: "Confirm the order", description: "The file list shows everything; files merge in upload order (first uploaded, first in the output). Remove any you don't need." },
      { step: 3, title: "Merge & download", description: "Hit 'Merge PDF' — the combined file downloads within seconds." },
    ],
    faq: [],
  },
  "split-pdf": {
    shortIntro: "Split a PDF into separate files online, free. One file per page or custom page ranges — processed locally in your browser.",
    fullIntro: `Aixuno PDF's Split PDF tool (pdf.aixuno.com) — free, no sign-up, processed entirely in your browser — divides a multi-page PDF into independent files. Two modes: page-by-page (one file per page) or range mode (split by page ranges you specify).

Everything runs locally in your browser — files never upload. Splitting is lossless: each output file keeps the full content and formatting of its pages.

Typical uses: splitting documents by chapter, distributing scanned pages, archiving contract pages separately, sending report sections, dividing e-books.`,
    steps: [
      { step: 1, title: "Upload a PDF", description: "Upload the PDF to split, up to 50MB. The page count is shown." },
      { step: 2, title: "Choose a mode", description: "'Every page' produces N single-page files, or 'Range' lets you enter ranges like 1-3, 5, 7-10." },
      { step: 3, title: "Split & download", description: "Hit 'Split PDF' — all pages are packaged as a single ZIP download." },
    ],
    faq: [],
  },
  "rotate-pdf": {
    shortIntro: "Rotate PDF pages online, free. 90°/180°/270° for all pages or just the ones you pick — processed locally in your browser.",
    fullIntro: `Aixuno PDF's Rotate PDF tool (pdf.aixuno.com) — free, no sign-up, processed entirely in your browser — fixes page orientation fast. Upside-down scans, landscape contracts or reports that need flipping — pick 90° clockwise, 180°, or 90° counterclockwise and apply in one click.

The tool runs on pdf-lib in your browser and only changes the page rotation property — no re-rendering, completely lossless and instant.

Typical uses: fixing scan orientation, landscape-to-portrait, flipping inverted pages, adjusting slides, print-orientation checks.`,
    steps: [
      { step: 1, title: "Upload a PDF", description: "Upload the PDF; the page count and first-page preview are shown." },
      { step: 2, title: "Pick the angle", description: "Choose 90° CW / 180° / 90° CCW. Optionally select 'rotate specific pages only' and enter page numbers." },
      { step: 3, title: "Rotate & download", description: "Hit 'Rotate PDF' and download the fixed file." },
    ],
    faq: [],
  },
});

/**
 * English translations for tool metadata & categories.
 * Single source of truth for the English locale; Chinese lives in tools.ts.
 * Keep slugs in sync — a missing slug here falls back to the Chinese name.
 */
import type { ToolDefinition } from "./tools";

export interface ToolEnCopy {
  name: string;
  shortName: string;
  description: string;
  metaDescription: string;
  keywords: string[];
}

export const categoriesEn: Record<string, { name: string; description: string }> = {
  "edit-read": { name: "Edit & Read", description: "Edit, annotate and read PDF documents" },
  "convert-from": { name: "Convert from PDF", description: "Turn PDFs into images and other formats" },
  "convert-to": { name: "Convert to PDF", description: "Turn images and documents into PDFs" },
  other: { name: "More Tools", description: "Sign, rotate, page management and more" },
};

export const toolsEn: Record<string, ToolEnCopy> = {
  "merge-pdf": {
    name: "Merge PDF",
    shortName: "Merge",
    description: "Combine multiple PDF files into one document, in your browser.",
    metaDescription:
      "Merge PDF files online for free. Combine multiple PDFs into a single document — order them, drag and drop, no upload, no sign-up.",
    keywords: ["merge pdf", "combine pdf", "pdf joiner", "pdf merger online"],
  },
  "split-pdf": {
    name: "Split PDF",
    shortName: "Split",
    description: "Split one PDF into several files by page ranges.",
    metaDescription:
      "Split PDF online for free. Extract page ranges into separate PDF files — processed locally in your browser, nothing is uploaded.",
    keywords: ["split pdf", "pdf splitter", "separate pdf pages", "extract pdf pages"],
  },
  "rotate-pdf": {
    name: "Rotate PDF",
    shortName: "Rotate",
    description: "Rotate PDF pages 90°, 180° or 270° and save the result.",
    metaDescription:
      "Rotate PDF pages online for free. Turn single pages or the whole document 90, 180 or 270 degrees — all locally in your browser.",
    keywords: ["rotate pdf", "turn pdf pages", "pdf page rotation", "fix sideways pdf"],
  },
  "delete-pages": {
    name: "Delete PDF Pages",
    shortName: "Delete",
    description: "Remove unwanted pages from a PDF document.",
    metaDescription:
      "Delete pages from PDF online for free. Remove any pages you don't need and download the trimmed document — local processing, no upload.",
    keywords: ["delete pdf pages", "remove pdf pages", "pdf page remover", "cut pdf pages"],
  },
  "extract-pages": {
    name: "Extract PDF Pages",
    shortName: "Extract",
    description: "Pick pages from a PDF and save them as a new file.",
    metaDescription:
      "Extract PDF pages online for free. Select the pages you need and download them as a separate PDF — runs entirely in your browser.",
    keywords: ["extract pdf pages", "pdf page extractor", "select pdf pages", "pdf subset"],
  },
  "crop-pdf": {
    name: "Crop PDF",
    shortName: "Crop",
    description: "Trim PDF margins or cut pages to a custom area.",
    metaDescription:
      "Crop PDF online for free. Trim margins or crop pages to any area — nothing leaves your device.",
    keywords: ["crop pdf", "trim pdf margins", "pdf cropper", "cut pdf edges"],
  },
  "highlight-pdf": {
    name: "Highlight PDF",
    shortName: "Highlight",
    description: "Mark text with colored highlights right in the browser.",
    metaDescription:
      "Highlight PDF text online for free. Add colored highlights to any text — processed locally, no upload needed.",
    keywords: ["highlight pdf", "pdf highlighter", "mark pdf text", "annotate pdf"],
  },
  "annotate-pdf": {
    name: "Annotate PDF",
    shortName: "Annotate",
    description: "Add notes, comments and shapes to PDF documents.",
    metaDescription:
      "Annotate PDF online for free. Add notes and comments to PDF files in your browser — nothing is uploaded.",
    keywords: ["annotate pdf", "pdf notes", "pdf comments", "mark up pdf"],
  },
  "unlock-pdf": {
    name: "Unlock PDF",
    shortName: "Unlock",
    description: "Remove the password from PDFs you own.",
    metaDescription:
      "Unlock PDF online for free. Remove passwords from PDFs you have permission to open — decryption runs locally in your browser.",
    keywords: ["unlock pdf", "remove pdf password", "pdf password remover", "decrypt pdf"],
  },
  "reorder-pages": {
    name: "Reorder PDF Pages",
    shortName: "Reorder",
    description: "Drag pages into a new order and save the result.",
    metaDescription:
      "Reorder PDF pages online for free. Drag-and-drop pages into the right order and download the fixed document — no upload.",
    keywords: ["reorder pdf pages", "organize pdf", "sort pdf pages", "arrange pdf"],
  },
  "pdf-info": {
    name: "PDF Document Info",
    shortName: "Info",
    description: "Inspect page count, size, and metadata of a PDF.",
    metaDescription:
      "Check PDF information online for free. Page count, file size, metadata and more — analyzed entirely in your browser.",
    keywords: ["pdf info", "pdf metadata", "pdf page count", "inspect pdf"],
  },
  "create-blank-pdf": {
    name: "Create Blank PDF",
    shortName: "Blank PDF",
    description: "Generate empty PDFs with custom size and page count.",
    metaDescription:
      "Create a blank PDF online for free. Choose page size and count, then download an empty PDF — generated locally in your browser.",
    keywords: ["create blank pdf", "empty pdf", "generate pdf", "new pdf file"],
  },
  "pdf-to-word": {
    name: "PDF to Word",
    shortName: "PDF→Word",
    description: "Convert PDFs into editable Word documents.",
    metaDescription:
      "Convert PDF to Word online for free. Turn PDFs into editable DOCX files — conversion runs in your browser, no upload required.",
    keywords: ["pdf to word", "pdf to docx", "convert pdf document", "pdf word converter"],
  },
  "pdf-to-jpg": {
    name: "PDF to JPG",
    shortName: "PDF→JPG",
    description: "Export PDF pages as JPG images.",
    metaDescription:
      "Convert PDF to JPG online for free. Export PDF pages as high-quality JPG images — processed locally, nothing is uploaded.",
    keywords: ["pdf to jpg", "pdf to image", "pdf to jpeg", "convert pdf pages to images"],
  },
  "pdf-to-png": {
    name: "PDF to PNG",
    shortName: "PDF→PNG",
    description: "Export PDF pages as PNG images.",
    metaDescription:
      "Convert PDF to PNG online for free. Export PDF pages as lossless PNG images — runs entirely in your browser.",
    keywords: ["pdf to png", "pdf to image", "convert pdf to png", "pdf image export"],
  },
  "pdf-to-excel": {
    name: "PDF to Excel",
    shortName: "PDF→Excel",
    description: "Extract PDF tables into editable spreadsheets.",
    metaDescription:
      "Convert PDF to Excel online for free. Extract tables from PDFs into editable XLSX files — local processing, no upload.",
    keywords: ["pdf to excel", "pdf to xlsx", "extract pdf tables", "pdf spreadsheet"],
  },
  "pdf-to-ppt": {
    name: "PDF to PPT",
    shortName: "PDF→PPT",
    description: "Turn PDF pages into presentation slides.",
    metaDescription:
      "Convert PDF to PowerPoint online for free. Turn PDF pages into editable slides — processed in your browser.",
    keywords: ["pdf to ppt", "pdf to powerpoint", "pdf slides", "convert pdf to presentation"],
  },
  "jpg-to-pdf": {
    name: "JPG to PDF",
    shortName: "JPG→PDF",
    description: "Combine JPG images into one PDF document.",
    metaDescription:
      "Convert JPG to PDF online for free. Combine multiple JPG images into a single PDF — ordering, page size and margins included, all locally.",
    keywords: ["jpg to pdf", "jpeg to pdf", "image to pdf converter", "photo to pdf"],
  },
  "png-to-pdf": {
    name: "PNG to PDF",
    shortName: "PNG→PDF",
    description: "Combine PNG images into one PDF document.",
    metaDescription:
      "Convert PNG to PDF online for free. Combine PNG images into one PDF file — everything runs in your browser, no upload.",
    keywords: ["png to pdf", "png image to pdf", "convert png to pdf", "png pdf converter"],
  },
  "image-to-pdf": {
    name: "Image to PDF",
    shortName: "Image→PDF",
    description: "Turn JPG, PNG and WebP images into a PDF.",
    metaDescription:
      "Convert images to PDF online for free. JPG, PNG and WebP into one document — page size, orientation and ordering included.",
    keywords: ["image to pdf", "picture to pdf", "photo to pdf", "images into one pdf"],
  },
  "word-to-pdf": {
    name: "Word to PDF",
    shortName: "Word→PDF",
    description: "Convert Word documents into shareable PDFs.",
    metaDescription:
      "Convert Word to PDF online for free. Turn DOCX files into clean PDFs — conversion runs locally in your browser.",
    keywords: ["word to pdf", "docx to pdf", "word converter", "document to pdf"],
  },
  "excel-to-pdf": {
    name: "Excel to PDF",
    shortName: "Excel→PDF",
    description: "Convert spreadsheets into fixed-layout PDFs.",
    metaDescription:
      "Convert Excel to PDF online for free. Turn XLSX spreadsheets into clean PDF documents — nothing is uploaded.",
    keywords: ["excel to pdf", "xlsx to pdf", "spreadsheet to pdf", "excel pdf converter"],
  },
  "ppt-to-pdf": {
    name: "PPT to PDF",
    shortName: "PPT→PDF",
    description: "Convert presentations into shareable PDFs.",
    metaDescription:
      "Convert PowerPoint to PDF online for free. Turn slides into a shareable PDF — processed locally in your browser.",
    keywords: ["ppt to pdf", "powerpoint to pdf", "pptx to pdf", "slides to pdf"],
  },
  "sign-pdf": {
    name: "Sign PDF",
    shortName: "Sign",
    description: "Draw or type your signature and place it on a PDF.",
    metaDescription:
      "Sign PDF online for free. Draw, type or upload your signature and place it anywhere in the document — local processing, no upload.",
    keywords: ["sign pdf", "pdf signature", "esign pdf", "add signature to pdf"],
  },
  "protect-pdf": {
    name: "Protect PDF",
    shortName: "Protect",
    description: "Add an open password to a PDF document.",
    metaDescription:
      "Password protect PDF online for free. Encrypt a PDF with a password before sharing it — encryption runs in your browser.",
    keywords: ["protect pdf", "password protect pdf", "encrypt pdf", "secure pdf"],
  },
  "insert-pages": {
    name: "Insert Pages into PDF",
    shortName: "Insert",
    description: "Add pages from one PDF into another at any position.",
    metaDescription:
      "Insert pages into PDF online for free. Merge pages from another PDF at any position — all locally, no upload.",
    keywords: ["insert pdf pages", "add pages to pdf", "combine pdf pages", "pdf insert"],
  },
  "compress-pdf": {
    name: "Compress PDF",
    shortName: "Compress",
    description: "Shrink PDF file size with quality presets.",
    metaDescription:
      "Compress PDF online for free. Reduce PDF file size up to 85% with screen, ebook, printer or press presets — powered by Ghostscript in your browser.",
    keywords: ["compress pdf", "reduce pdf size", "pdf compressor", "shrink pdf", "make pdf smaller"],
  },
  "ocr-text": {
    name: "OCR PDF to Text",
    shortName: "OCR",
    description: "Recognize text in scanned PDFs and export it.",
    metaDescription:
      "OCR PDF online for free. Extract text from scanned PDFs in multiple languages — recognition runs locally in your browser.",
    keywords: ["ocr pdf", "pdf to text", "scanned pdf ocr", "extract text from pdf"],
  },
  "watermark-pdf": {
    name: "Watermark PDF",
    shortName: "Watermark",
    description: "Stamp text watermarks across PDF pages.",
    metaDescription:
      "Add a watermark to PDF online for free. Stamp custom text across every page — processed locally, nothing is uploaded.",
    keywords: ["watermark pdf", "pdf watermark", "stamp pdf", "add text to pdf"],
  },
  "page-number": {
    name: "Add Page Numbers",
    shortName: "Numbers",
    description: "Insert page numbers with custom position and format.",
    metaDescription:
      "Add page numbers to PDF online for free. Choose position, format and start number — everything runs in your browser.",
    keywords: ["add page numbers to pdf", "pdf page numbers", "number pdf pages", "pdf pagination"],
  },
};

/** Resolve the English copy for a tool, falling back to the Chinese metadata. */
export function toolEn(tool: ToolDefinition): ToolEnCopy {
  const en = toolsEn[tool.slug];
  if (en) return en;
  return {
    name: tool.name,
    shortName: tool.shortName,
    description: tool.description,
    metaDescription: tool.metaDescription,
    keywords: tool.keywords,
  };
}

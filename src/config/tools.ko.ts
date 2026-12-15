/**
 * Korean translations for tool metadata & categories.
 * Single source of truth for the ko locale; Chinese lives in tools.ts.
 * Keep slugs in sync — a missing slug here falls back to the Chinese name.
 */
import type { ToolDefinition } from "./tools";

export interface ToolKoCopy {
  name: string;
  shortName: string;
  description: string;
  metaDescription: string;
  keywords: string[];
}

export const categoriesKo: Record<string, { name: string; description: string }> = {
  "edit-read": { name: "편집 · 읽기", description: "PDF 문서를 편집하고 주석을 달아 읽습니다" },
  "convert-from": { name: "PDF 변환", description: "PDF를 이미지 등 다른 형식으로 바꿉니다" },
  "convert-to": { name: "PDF 만들기", description: "이미지와 문서를 PDF로 변환합니다" },
  other: { name: "더보기", description: "서명, 회전, 페이지 관리 등" },
};

export const toolsKo: Record<string, ToolKoCopy> = {
  "merge-pdf": {
    name: "PDF 병합",
    shortName: "병합",
    description: "여러 PDF 파일을 하나의 문서로 합칩니다. 브라우저에서 처리됩니다.",
    metaDescription:
      "PDF 무료 온라인 병합. 여러 PDF를 하나의 문서로 합치세요 — 순서 조정, 드래그 앤 드롭, 업로드 없음, 가입 불필요, 기기를 벗어나지 않아 안전합니다.",
    keywords: ["pdf 병합", "pdf 합치기", "pdf 병합 온라인", "무료 pdf 병합"],
  },
  "split-pdf": {
    name: "PDF 분할",
    shortName: "분할",
    description: "PDF 하나를 페이지 범위별로 여러 파일로 나눕니다.",
    metaDescription:
      "PDF 무료 온라인 분할. 페이지 범위를 추출해 별도 PDF 파일로 만드세요 — 브라우저에서 로컬 처리, 업로드 없이 무료로 사용할 수 있습니다.",
    keywords: ["pdf 분할", "pdf 나누기", "pdf 분할 온라인", "pdf 페이지 추출"],
  },
  "rotate-pdf": {
    name: "PDF 회전",
    shortName: "회전",
    description: "PDF 페이지의 방향을 회전합니다.",
    metaDescription:
      "PDF 무료 온라인 회전. 페이지를 90도 단위로 돌려 방향을 바로잡으세요 — 로컬 처리, 무료, 문서는 기기 밖으로 나가지 않습니다.",
    keywords: ["pdf 회전", "pdf 페이지 회전", "pdf 방향", "pdf 세로 가로"],
  },
  "delete-pages": {
    name: "PDF 페이지 삭제",
    shortName: "삭제",
    description: "PDF에서 원하지 않는 페이지를 삭제합니다.",
    metaDescription:
      "PDF 무료 페이지 삭제. 불필요한 페이지를 골라 삭제하고 새 PDF로 저장하세요 — 브라우저에서 로컬 처리, 업로드 없이 무료입니다.",
    keywords: ["pdf 페이지 삭제", "pdf 페이지 제거", "pdf 삭제 온라인", "무료 pdf 편집"],
  },
  "extract-pages": {
    name: "PDF 페이지 추출",
    shortName: "추출",
    description: "PDF에서 지정한 페이지를 추출합니다.",
    metaDescription:
      "PDF 무료 페이지 추출. 필요한 페이지만 골라 새 PDF로 만드세요 — 업로드 없이 브라우저에서 처리되며 무료로 제한 없이 사용할 수 있습니다.",
    keywords: ["pdf 페이지 추출", "pdf 페이지 분리", "pdf 일부 추출", "pdf 추출 온라인"],
  },
  "crop-pdf": {
    name: "PDF 자르기",
    shortName: "자르기",
    description: "PDF 페이지의 여백을 잘라냅니다.",
    metaDescription:
      "PDF 무료 온라인 자르기. 여백을 제거해 페이지를 원하는 크기로 다듬으세요 — 로컬 처리로 문서가 업로드되지 않아 안전합니다.",
    keywords: ["pdf 자르기", "pdf 여백 제거", "pdf 크기 조정", "pdf 크롭"],
  },
  "unlock-pdf": {
    name: "PDF 잠금 해제",
    shortName: "해제",
    description: "비밀번호를 알고 있는 PDF의 보호를 해제합니다.",
    metaDescription:
      "PDF 무료 잠금 해제. 비밀번호를 알고 있는 PDF의 암호를 제거하세요 — 파일은 기기를 벗어나지 않으며, 무료로 가입 없이 사용할 수 있습니다.",
    keywords: ["pdf 잠금 해제", "pdf 비밀번호 제거", "pdf 암호 해제", "pdf unlock"],
  },
  "reorder-pages": {
    name: "PDF 페이지 재정렬",
    shortName: "정렬",
    description: "PDF 페이지 순서를 바꿉니다.",
    metaDescription:
      "PDF 무료 페이지 재정렬. 드래그로 페이지 순서를 바꾸고 새 PDF로 저장하세요 — 로컬 처리, 업로드 없이 무료로 사용할 수 있습니다.",
    keywords: ["pdf 페이지 순서", "pdf 재정렬", "pdf 페이지 이동", "pdf 순서 바꾸기"],
  },
  "pdf-info": {
    name: "PDF 정보 보기",
    shortName: "정보",
    description: "PDF의 페이지 수, 크기, 메타데이터를 확인합니다.",
    metaDescription:
      "PDF 정보 무료 확인. 페이지 수, 파일 크기, 제작 도구 등 메타데이터를 브라우저에서 바로 보세요 — 업로드 없이 로컬에서 읽습니다.",
    keywords: ["pdf 정보", "pdf 메타데이터", "pdf 페이지 수", "pdf 속성 확인"],
  },
  "create-blank-pdf": {
    name: "빈 PDF 만들기",
    shortName: "빈 PDF",
    description: "원하는 규격의 빈 PDF를 만듭니다.",
    metaDescription:
      "빈 PDF 무료 생성. A4, Letter 등 규격과 페이지 수를 정해 빈 PDF를 바로 만드세요 — 설치 없이 브라우저에서 무료로 생성됩니다.",
    keywords: ["빈 pdf 만들기", "백지 pdf", "pdf 생성", "무료 pdf 만들기"],
  },
  "pdf-to-jpg": {
    name: "PDF를 JPG로",
    shortName: "→ JPG",
    description: "PDF 페이지를 JPG 이미지로 변환합니다.",
    metaDescription:
      "PDF를 JPG로 무료 변환. PDF 페이지를 고품질 JPG 이미지로 저장하세요 — 브라우저에서 로컬 처리되어 문서가 업로드되지 않습니다.",
    keywords: ["pdf jpg 변환", "pdf 이미지 변환", "pdf jpg 저장", "pdf to jpg"],
  },
  "pdf-to-png": {
    name: "PDF를 PNG로",
    shortName: "→ PNG",
    description: "PDF 페이지를 PNG 이미지로 변환합니다.",
    metaDescription:
      "PDF를 PNG로 무료 변환. 투명 배경도 지원하는 PNG 이미지로 저장하세요 — 업로드 없이 브라우저에서 무료로 변환됩니다.",
    keywords: ["pdf png 변환", "pdf png 저장", "pdf 이미지 추출", "pdf to png"],
  },
  "jpg-to-pdf": {
    name: "JPG를 PDF로",
    shortName: "JPG →",
    description: "JPG 이미지를 PDF 문서로 변환합니다.",
    metaDescription:
      "JPG를 PDF로 무료 변환. 여러 이미지를 하나의 PDF로 합치고 순서와 페이지 크기를 조절하세요 — 브라우저 로컬 처리, 가입 불필요.",
    keywords: ["jpg pdf 변환", "이미지 pdf", "jpg 합치기", "jpg to pdf"],
  },
  "png-to-pdf": {
    name: "PNG를 PDF로",
    shortName: "PNG →",
    description: "PNG 이미지를 PDF 문서로 변환합니다.",
    metaDescription:
      "PNG를 PDF로 무료 변환. 여러 PNG를 하나의 PDF로 합치세요 — 브라우저에서 로컬 처리되며 무료로 제한 없이 사용할 수 있습니다.",
    keywords: ["png pdf 변환", "png 합치기", "png to pdf", "이미지 pdf 만들기"],
  },
  "image-to-pdf": {
    name: "이미지를 PDF로",
    shortName: "이미지 →",
    description: "여러 이미지를 하나의 PDF로 합칩니다.",
    metaDescription:
      "이미지를 PDF로 무료 변환. JPG, PNG, WebP 등 여러 이미지를 하나의 PDF 문서로 만드세요 — 업로드 없이 무료로 처리됩니다.",
    keywords: ["이미지 pdf 변환", "사진 pdf", "이미지 합치기", "무료 이미지 pdf"],
  },
  "sign-pdf": {
    name: "PDF 서명",
    shortName: "서명",
    description: "PDF에 서명이나 도장을 추가합니다.",
    metaDescription:
      "PDF 무료 서명. 문서에 서명을 그려 넣거나 이미지 서명을 삽입하세요 — 서류는 기기를 벗어나지 않으며, 무료로 가입 없이 사용할 수 있습니다.",
    keywords: ["pdf 서명", "pdf 사인", "전자 서명 pdf", "pdf 도장"],
  },
  "protect-pdf": {
    name: "PDF 암호 설정",
    shortName: "암호",
    description: "PDF에 비밀번호 보호를 설정합니다.",
    metaDescription:
      "PDF 무료 암호 설정. 열기 비밀번호로 PDF를 보호하세요 — 브라우저에서 로컬 처리로 문서가 업로드되지 않으며, 무료이고 가입도 필요 없습니다.",
    keywords: ["pdf 암호", "pdf 비밀번호", "pdf 보호", "pdf 잠금"],
  },
  "insert-pages": {
    name: "PDF 페이지 삽입",
    shortName: "삽입",
    description: "PDF 중간에 다른 PDF의 페이지를 삽입합니다.",
    metaDescription:
      "PDF 무료 페이지 삽입. 다른 PDF의 페이지를 원하는 위치에 끼워 넣으세요 — 업로드 없이 브라우저에서 무료로 처리됩니다.",
    keywords: ["pdf 페이지 삽입", "pdf 합치기 중간", "pdf 페이지 추가", "pdf 삽입"],
  },
  "compress-pdf": {
    name: "PDF 압축",
    shortName: "압축",
    description: "PDF 파일 크기를 줄입니다.",
    metaDescription:
      "PDF 무료 압축. 파일 크기를 줄이면서 품질을 지키세요 — 목표 크기 지정 지원, 브라우저 로컬 처리로 문서가 업로드되지 않습니다.",
    keywords: ["pdf 압축", "pdf 용량 줄이기", "pdf 압축 무료", "pdf 파일 크기"],
  },
  "ocr-text": {
    name: "PDF 텍스트 인식",
    shortName: "OCR",
    description: "스캔 PDF에서 텍스트를 인식해 추출합니다.",
    metaDescription:
      "PDF 무료 OCR. 스캔한 PDF에서 텍스트를 인식해 복사·검색 가능한 형태로 추출하세요 — 브라우저에서 처리되어 문서가 업로드되지 않습니다.",
    keywords: ["pdf ocr", "pdf 텍스트 추출", "스캔 pdf 인식", "pdf 문자 인식"],
  },
  "watermark-pdf": {
    name: "PDF 워터마크",
    shortName: "워터마크",
    description: "PDF에 텍스트 워터마크를 추가합니다.",
    metaDescription:
      "PDF 무료 워터마크 추가. 문서에 텍스트 워터마크를 넣어 소유권을 표시하세요 — 로컬 처리로 파일이 업로드되지 않고 무료입니다.",
    keywords: ["pdf 워터마크", "pdf 워터마크 추가", "pdf 텍스트 추가", "pdf 인쇄 방지"],
  },
  "page-number": {
    name: "PDF 쪽수 추가",
    shortName: "쪽수",
    description: "PDF에 페이지 번호를 추가합니다.",
    metaDescription:
      "PDF 무료 쪽수 추가. 페이지 번호의 위치와 형식을 골라 삽입하세요 — 브라우저에서 로컬 처리되어 무료로 안전하게 사용할 수 있습니다.",
    keywords: ["pdf 쪽수", "pdf 페이지 번호", "pdf 번호 추가", "pdf 페이지 매기기"],
  },
};

/** Mirrors toolEn(): Korean copy with Chinese fallback. */
export function toolKo(tool: ToolDefinition): ToolKoCopy {
  const ko = toolsKo[tool.slug];
  if (ko) return ko;
  return {
    name: tool.name,
    shortName: tool.shortName,
    description: tool.description,
    metaDescription: tool.metaDescription,
    keywords: tool.keywords,
  };
}

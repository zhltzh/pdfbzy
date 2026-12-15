// CI guard (build output): every exported page must carry a 70+ char meta
// description in the page's own locale (en/zh/ko). Catches regressions of
// the two Bing-audit bugs before Pages deploy:
//   (1) short descriptions, (2) wrong-language descriptions (e.g. the old
//   seo.ts bug that put Chinese shortIntro text on /en/ and /ko/ pages).
import { readFileSync, readdirSync, statSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const out = join(dirname(fileURLToPath(import.meta.url)), '..', 'out')
const CJK = /[\u3040-\u30ff\u3400-\u4dbf\u4e00-\u9fff\uf900-\ufaff\uac00-\ud7af]/
const HAN = /[\u4e00-\u9fff]/
const HANGUL = /[\uac00-\ud7af]/
const LOCALES = new Set(['en', 'zh', 'ko'])

let errors = 0
const bad = (msg) => {
  errors++
  console.error(`META-GUARD ${msg}${msg.includes('ch < 70') || msg.includes('CJK') || msg.includes('Hangul') || msg.includes('Chinese') ? '' : ''}`)
}

const checkPage = (file, rel) => {
  const html = readFileSync(file, 'utf8')
  if (rel.endsWith('404.html') || rel.endsWith('404/index.html') || /name="robots" content="noindex/.test(html) || html.length < 1500) return
  const m = html.match(/<meta\s+name="description"\s+content="([^"]*)"/)
  if (!m || !m[1]) return bad(`${rel}: missing meta description`)
  const d = m[1]
  const parts = rel.replace(/index\.html$/, '').split('/')
  const lang = parts[0] || (html.includes('<html lang="zh-CN"') ? 'zh' : 'en')
  if (d.length < 70) bad(`${rel}: ${d.length}ch < 70 "${d.slice(0, 30)}..."`)
  if (lang === 'en' && CJK.test(d)) bad(`${rel}: CJK text in en description`)
  if (lang === 'zh' && !HAN.test(d)) bad(`${rel}: no Chinese chars in zh description`)
  if (lang === 'ko' && !HANGUL.test(d)) bad(`${rel}: no Hangul in ko description`)
}

const walk = (dir) => {
  for (const f of readdirSync(dir)) {
    const p = join(dir, f)
    if (statSync(p).isDirectory()) walk(p)
    else if (f.endsWith('.html')) checkPage(p, p.slice(out.length + 1).replace(/\\/g, '/'))
  }
}
walk(out)
console.log(`meta-guard checked ${out}`)
if (errors) { console.error(`FAILED: ${errors} violation(s)`); process.exit(1) }
console.log('OK: all descriptions 70+ chars and language-correct')

#!/usr/bin/env node
/**
 * 알면 맛있는 오사카 (osaka-story) CSS · Tailwind v4 · CSP · 모바일 호버 가드 불변식 자동 검증
 * (회사 홈페이지 website/scripts/verify-css-architecture.mjs 표준 정합 승계)
 */

import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const stylesDir = path.join(root, 'src', 'styles');
const srcDir = path.join(root, 'src');
const errors = [];

function walkFiles(dir, exts) {
  const out = [];
  if (!existsSync(dir)) return out;
  for (const entry of readdirSync(dir)) {
    if (entry === 'node_modules' || entry === 'dist' || entry === '.astro') continue;
    const full = path.join(dir, entry);
    const st = statSync(full);
    if (st.isDirectory()) out.push(...walkFiles(full, exts));
    else if (exts.some((ext) => entry.endsWith(ext))) out.push(full);
  }
  return out;
}

const stripCssComments = (css) => css.replace(/\/\*[\s\S]*?\*\//g, '');

// 1) 구 stylelint 설정 잔존 금지 & 단일 스타일시트(src/styles/app.css) 확인
if (existsSync(path.join(root, '.stylelintrc.json'))) {
  errors.push('.stylelintrc.json: 구 stylelint 설정 잔존 금지 (verify-css-architecture.mjs로 일원화)');
}

const cssFiles = walkFiles(stylesDir, ['.css']).sort();
if (cssFiles.length !== 1 || path.basename(cssFiles[0]) !== 'app.css') {
  errors.push(
    `src/styles/: 단일 진입점 app.css 1개만 허용합니다 (found=${cssFiles.map((f) => path.relative(root, f)).join(', ') || '없음'})`
  );
}

const declaredVars = new Set();

for (const file of cssFiles) {
  const rel = path.relative(root, file);
  const clean = stripCssComments(readFileSync(file, 'utf8'));

  if (!/@layer\s+tokens,\s*theme,\s*base,\s*components,\s*utilities\s*;/.test(clean)) {
    errors.push(`${rel}: 5단 @layer tokens, theme, base, components, utilities; 선언 필수`);
  }
  if (!/@import\s+["']tailwindcss["']\s*;/.test(clean)) {
    errors.push(`${rel}: @import "tailwindcss"; 선언 필수`);
  }
  if (/!\s*important/i.test(clean)) {
    errors.push(`${rel}: !important 사용 금지 위반`);
  }
  if (/font-size\s*:\s*[0-9.]+px\b/i.test(clean)) {
    errors.push(`${rel}: CSS font-size에 px 하드코딩 금지 (표준 rem/토큰만 허용)`);
  }
  if (/backdrop-filter\s*:\s*[^;]*blur\(/i.test(clean) || /\bfilter\s*:\s*[^;]*blur\(/i.test(clean)) {
    errors.push(`${rel}: backdrop-filter/filter blur() 사용 금지 위반`);
  }
  if (/:global\(/i.test(clean)) {
    errors.push(`${rel}: 비표준 Astro :global() 문법 잔존 금지`);
  }
  if (/overflow-x\s*:\s*(?:auto|scroll)\b/i.test(clean)) {
    errors.push(`${rel}: 내부 가로 스크롤 레일(overflow-x: auto|scroll) 사용 금지 (줄바꿈·그리드 또는 모바일 접기/펼치기 토글 사용)`);
  }

  for (const m of clean.matchAll(/(--[a-zA-Z0-9_-]+)\s*:/g)) {
    declaredVars.add(m[1]);
  }

  // 탑레벨 Unlayered CSS 검사 & :hover가 @media (hover: hover) 내부에만 있는지 검사
  let depth = 0;
  let topBuf = '';
  let blockBuf = '';
  const blockStack = []; // 각 중괄호 깊이의 헤더 저장

  for (let i = 0; i < clean.length; i += 1) {
    const ch = clean[i];
    if (ch === '{') {
      const header = (depth === 0 ? topBuf : blockBuf).trim();
      if (depth === 0) {
        if (!/^@(?:layer|theme|font-face|keyframes|utility|custom-variant)\b/.test(header)) {
          errors.push(`${rel}: Unlayered CSS 탑레벨 규칙 발견 ("${header.slice(0, 60)}")`);
        }
        topBuf = '';
      } else {
        // :hover 선택자가 @media (hover: hover) 가드 없이 쓰였는지 검사
        if (/:hover\b/.test(header)) {
          const inHoverGuard = blockStack.some((h) => /@media[^{]*\(\s*hover\s*:\s*hover\s*\)/.test(h));
          if (!inHoverGuard) {
            errors.push(`${rel}: @media (hover: hover) 가드 없는 :hover 규칙 금지 ("${header.slice(0, 60)}")`);
          }
        }
        blockBuf = '';
      }
      blockStack.push(header);
      depth += 1;
    } else if (ch === '}') {
      blockStack.pop();
      blockBuf = '';
      depth -= 1;
    } else if (ch === ';' && depth === 0) {
      const stmt = topBuf.trim();
      if (stmt && !/^@(?:layer|charset|import|custom-variant)\b/.test(stmt)) {
        errors.push(`${rel}: Unlayered CSS 탑레벨 선언 발견 ("${stmt.slice(0, 60)}")`);
      }
      topBuf = '';
    } else if (ch === ';') {
      blockBuf = '';
    } else if (depth === 0) {
      topBuf += ch;
    } else {
      blockBuf += ch;
    }
  }

  if (depth !== 0) {
    errors.push(`${rel}: CSS 중괄호 짝 불일치 (남은 깊이=${depth})`);
  }
}

// 2) src/** 전 파일 검증 (미정의 var, 임의 px 폰트/행간, blur, <style>, 인라인 style/script, space-x/y, 외부 CDN)
const sourceFiles = walkFiles(srcDir, ['.css', '.astro', '.ts', '.tsx', '.mjs']);
for (const file of sourceFiles) {
  const rel = path.relative(root, file);
  const raw = readFileSync(file, 'utf8');
  const clean = file.endsWith('.css') ? stripCssComments(raw) : raw;

  if (/cdn\.jsdelivr\.net|unpkg\.com|fonts\.googleapis\.com/i.test(clean)) {
    errors.push(`${rel}: 외부 폰트/CSS CDN 참조 금지 위반`);
  }

  for (const m of clean.matchAll(/var\(\s*(--[a-zA-Z0-9_-]+)\s*(?:,|\))/g)) {
    if (!declaredVars.has(m[1])) {
      errors.push(`${rel}: 미정의 CSS 변수 참조 ${m[1]}`);
    }
  }

  if (file.endsWith('.astro') || file.endsWith('.ts') || file.endsWith('.tsx')) {
    const pxTextMatches = [...raw.matchAll(/(?:[a-z0-9-]+:)*text-\[[0-9.]+px\]/g)].map((m) => m[0]);
    if (pxTextMatches.length > 0) {
      errors.push(`${rel}: 임의 픽셀 폰트 클래스 금지 (${[...new Set(pxTextMatches)].join(', ')})`);
    }
    const pxLeadingMatches = [...raw.matchAll(/(?:[a-z0-9-]+:)*leading-\[[0-9.]+px\]/g)].map((m) => m[0]);
    if (pxLeadingMatches.length > 0) {
      errors.push(`${rel}: 고정 픽셀 행간 금지 (${[...new Set(pxLeadingMatches)].join(', ')})`);
    }
    if (/\bbackdrop-blur\b/.test(raw)) {
      errors.push(`${rel}: backdrop-blur(글래스모피즘) 사용 금지`);
    }

    if (file.endsWith('.astro')) {
      if (/<style\b/i.test(raw)) {
        errors.push(`${rel}: Astro 인라인 <style> 금지 (src/styles/app.css로 통합)`);
      }
      if (/\sstyle\s*=\s*["'{]/i.test(raw)) {
        errors.push(`${rel}: 인라인 style 속성 금지 (style-src 'self' CSP 위반)`);
      }
      if (/<script\b[^>]*\bis:inline\b/i.test(raw)) {
        errors.push(`${rel}: <script is:inline> 금지 (script-src 'self' CSP 위반)`);
      }
      if (/\bspace-[xy]-/.test(raw)) {
        errors.push(`${rel}: Tailwind v4 space-x/y 금지 (flex/grid gap-* 사용)`);
      }
    }
  }
}

if (errors.length > 0) {
  console.error(`✖ [verify:css] CSS·CSP·모바일 가드 불변식 위반 (${errors.length}건):`);
  for (const e of errors) console.error(`  - ${e}`);
  process.exit(1);
}

console.log(
  `✅ [verify:css] PASS (CSS ${cssFiles.length}파일 · 토큰 ${declaredVars.size}개 · <style> 0 · 인라인 style/script 0 · !important 0 · blur 0 · 무가드 :hover 0 · 가로 스크롤 0 · 외부 CDN 0)`
);

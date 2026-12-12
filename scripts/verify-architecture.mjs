#!/usr/bin/env node
/**
 * 알면 맛있는 오사카 (osaka-story) 아키텍처 · DESIGN.md · Zod v4 데이터 정합성 · 빌드 산출물 자동 검증
 * (회사 홈페이지 website/scripts/verify-architecture.mjs 표준 정합 승계)
 */

import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { z } from 'zod';

import * as S from '../src/data/schemas.ts';
import { places } from '../src/data/places.ts';
import { stories } from '../src/data/stories.ts';
import { chapterMeta } from '../src/data/storiesMeta.ts';
import { dialects } from '../src/data/dialect.ts';
import { mediaWorks, photoSpots, specialThemes } from '../src/data/media.ts';
import {
  busanComparison,
  districts,
  homePortalCards,
  markets,
  specialties,
  storyTeasers,
} from '../src/data/city.ts';
import {
  airportRoutes,
  etiquetteRules,
  showCardEntrancePhrases,
  showCardOrderOptions,
  signboards,
  transitTips,
} from '../src/data/survival.ts';
import {
  decStories,
  decemberHeroImage,
  decemberIllumHighlights,
  mcdMenuItems,
} from '../src/data/december.ts';
import { catalogSections } from '../src/data/catalog.ts';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const distDir = path.join(root, 'dist');
const errors = [];

// 1) DESIGN.md YAML 프론트매터 + 구글 공식 8대 섹션 순서 검증
const designPath = path.join(root, 'DESIGN.md');
if (!existsSync(designPath)) {
  errors.push('DESIGN.md 파일이 없습니다.');
} else {
  const designRaw = readFileSync(designPath, 'utf8');
  if (!/^---\n[\s\S]+?\n---\n/.test(designRaw)) {
    errors.push('DESIGN.md: YAML 프론트매터가 누락되었습니다.');
  }
  const requiredSections = [
    'Overview',
    'Colors',
    'Typography',
    'Layout',
    'Elevation & Depth',
    'Shapes',
    'Components',
    "Do's and Don'ts",
  ];
  const foundHeadings = [...designRaw.matchAll(/^##\s+(.+?)\s*$/gm)].map((m) => m[1]);
  if (JSON.stringify(foundHeadings) !== JSON.stringify(requiredSections)) {
    errors.push(`DESIGN.md: 8대 공식 섹션 불일치 (found=${JSON.stringify(foundHeadings)})`);
  }
}

// 2) 필수 정본 파일 및 설정 검증
for (const reqFile of ['ADR.md', 'AGENTS.md', 'README.md', 'tsconfig.json', 'wrangler.jsonc', 'public/_headers', 'public/favicon.ico', 'public/legacy-redirect.js']) {
  if (!existsSync(path.join(root, reqFile))) {
    errors.push(`필수 파일 누락: ${reqFile}`);
  }
}

if (existsSync(path.join(root, 'wrangler.jsonc'))) {
  const wranglerRaw = readFileSync(path.join(root, 'wrangler.jsonc'), 'utf8');
  if (!/"directory"\s*:\s*"\.\/dist"/.test(wranglerRaw)) {
    errors.push('wrangler.jsonc: assets.directory는 "./dist"여야 합니다.');
  }
  if (!/"not_found_handling"\s*:\s*"404-page"/.test(wranglerRaw)) {
    errors.push('wrangler.jsonc: assets.not_found_handling은 "404-page"여야 합니다.');
  }
}

// 3) Zod v4 .strict() 전 데이터 스키마 검증
function validateSchema(label, schema, data) {
  const res = schema.safeParse(data);
  if (!res.success) {
    const first = res.error.issues[0];
    errors.push(`Zod 스키마 실패 [${label}]: ${first?.path?.join('.') || '(root)'} — ${first?.message}`);
  }
}

validateSchema('places', z.array(S.PlaceSchema).min(1), places);
validateSchema('stories', z.array(S.StoryChapterSchema).min(1), stories);
validateSchema('chapterMeta', z.record(z.string(), S.StoryChapterMetaSchema), chapterMeta);
validateSchema('dialects', z.array(S.DialectItemSchema).min(1), dialects);
validateSchema('mediaWorks', z.array(S.MediaWorkSchema).min(1), mediaWorks);
validateSchema('photoSpots', z.array(S.PhotoSpotSchema).min(1), photoSpots);
validateSchema('specialThemes', z.array(S.SpecialThemeSchema).min(1), specialThemes);
validateSchema('busanComparison', S.BusanComparisonSchema, busanComparison);
validateSchema('districts', z.array(S.CityDistrictSchema).min(1), districts);
validateSchema('markets', z.array(S.TraditionalMarketSchema).min(1), markets);
validateSchema('specialties', z.array(S.SpecialtyItemSchema).min(1), specialties);
validateSchema('storyTeasers', z.array(S.StoryTeaserSchema).min(1), storyTeasers);
validateSchema('airportRoutes', z.array(S.AirportRouteSchema).min(1), airportRoutes);
validateSchema('transitTips', z.array(S.TransitTipSchema).min(1), transitTips);
validateSchema('signboards', z.array(S.SignboardItemSchema).min(1), signboards);
validateSchema('etiquetteRules', z.array(S.EtiquetteRuleSchema).min(1), etiquetteRules);
validateSchema('mcdMenuItems', z.array(S.McdMenuItemSchema).min(1), mcdMenuItems);
validateSchema('decStories', z.array(S.DecemberStorySchema).min(1), decStories);
validateSchema('homePortalCards', z.array(S.HomePortalCardSchema).min(1), homePortalCards);
validateSchema('decemberIllumHighlights', z.array(S.IlluminationHighlightSchema).min(1), decemberIllumHighlights);
validateSchema('showCardEntrancePhrases', z.array(S.ShowCardEntrancePhraseSchema).min(1), showCardEntrancePhrases);
validateSchema('showCardOrderOptions', z.array(S.ShowCardOrderOptionSchema).min(1), showCardOrderOptions);
validateSchema('catalogSections', z.array(S.CatalogSectionDefSchema).min(1), catalogSections);

// 4) ID 유일성 · 교차 참조 · 이미지 자산 실존 검증
const placeIds = new Set();
for (const p of places) {
  if (placeIds.has(p.id)) {
    errors.push(`places.ts: 중복 장소 ID "${p.id}"`);
  }
  placeIds.add(p.id);
}

const storyIds = new Set();
for (const s of stories) {
  if (storyIds.has(s.id)) {
    errors.push(`stories.ts: 중복 스토리 ID "${s.id}"`);
  }
  storyIds.add(s.id);
}

function checkImage(src, label) {
  const fullPath = path.join(root, 'src', 'assets', src);
  if (!existsSync(fullPath)) {
    errors.push(`이미지 누락 [${label}]: ${path.relative(root, fullPath)}`);
  }
}

function checkPlaceRef(id, label) {
  if (id && !placeIds.has(id)) {
    errors.push(`깨진 장소 참조 [${label}]: placeId="${id}"가 places.ts에 없습니다.`);
  }
}

for (const p of places) checkImage(p.image, `place:${p.id}`);

for (const s of stories) {
  if (!chapterMeta[s.id]) {
    errors.push(`storiesMeta.ts: 스토리 "${s.id}"의 메타데이터가 누락되었습니다.`);
  }
  for (const pid of s.featuredPlaceIds) {
    checkPlaceRef(pid, `story:${s.id}`);
  }
}

for (const [k, m] of Object.entries(chapterMeta)) {
  checkImage(m.heroImg, `chapterMeta:${k}`);
  for (const ph of m.paraPhotos) {
    checkImage(ph.img, `chapterMeta.para:${k}`);
  }
}

for (const m of mediaWorks) {
  checkImage(m.image, `media:${m.id}`);
  checkPlaceRef(m.placeId, `media:${m.id}`);
}
for (const p of photoSpots) {
  checkImage(p.image, `photoSpot:${p.id}`);
  checkPlaceRef(p.placeId, `photoSpot:${p.id}`);
}
for (const t of specialThemes) {
  checkImage(t.image, `specialTheme:${t.titleKo}`);
  checkPlaceRef(t.placeId, `specialTheme:${t.titleKo}`);
}
checkImage(busanComparison.heroImage, 'busanComparison.heroImage');
for (const d of districts) checkImage(d.image, `district:${d.id}`);
for (const m of markets) {
  checkImage(m.image, `market:${m.nameKo}`);
  checkPlaceRef(m.placeId, `market:${m.nameKo}`);
}
for (const s of specialties) {
  checkImage(s.image, `specialty:${s.nameKo}`);
  checkPlaceRef(s.placeId, `specialty:${s.nameKo}`);
}
for (const t of storyTeasers) {
  checkImage(t.image, `storyTeaser:${t.title}`);
  checkPlaceRef(t.placeId, `storyTeaser:${t.title}`);
}
checkImage(decemberHeroImage, 'decemberHeroImage');
for (const hl of decemberIllumHighlights) {
  checkPlaceRef(hl.placeId, `decemberIllum:${hl.title}`);
}
for (const m of mcdMenuItems) checkImage(m.image, `mcd:${m.id}`);
for (const ds of decStories) {
  checkImage(ds.image, `decStory:${ds.num}`);
  for (const pid of ds.relatedPlaceIds) checkPlaceRef(pid, `decStory:${ds.num}`);
}

// 도감 큐레이션(catalog.ts) ↔ 장소(places.ts) 100% 1:1 매핑 불변식
const mappedPlaceIds = [];
for (const sec of catalogSections) {
  checkImage(sec.storyImage, `catalog:${sec.id}`);
  if (!storyIds.has(sec.storyChapterId)) {
    errors.push(`catalog.ts: 깨진 스토리 참조 [${sec.id}] storyChapterId="${sec.storyChapterId}"`);
  }
  const items = sec.categoryFilter
    ? places.filter((p) => p.category === sec.categoryFilter).map((p) => p.id)
    : sec.placeIds || [];
  for (const pid of items) {
    checkPlaceRef(pid, `catalog:${sec.id}`);
    mappedPlaceIds.push(pid);
  }
}
const uniqueMapped = new Set(mappedPlaceIds);
if (uniqueMapped.size !== mappedPlaceIds.length) {
  errors.push(`catalog.ts: 도감 섹션 간 중복 매핑 발생 (${mappedPlaceIds.length - uniqueMapped.size}건)`);
}
for (const pid of placeIds) {
  if (!uniqueMapped.has(pid)) {
    errors.push(`catalog.ts: 도감 섹션에서 누락된 장소 ID "${pid}"`);
  }
}

// 5) 빌드 산출물(dist/) 필수 라우트 및 PWA 자산 검증
if (!existsSync(distDir)) {
  errors.push('dist/ 디렉토리가 없습니다. 먼저 npm run build를 실행하세요.');
} else {
  const requiredOutputs = [
    '_headers',
    'favicon.ico',
    'index.html',
    '404.html',
    'december/index.html',
    'stories/index.html',
    'stories/special-appendix/index.html',
    'places/index.html',
    'survival/index.html',
    'picks/index.html',
    'sw.js',
    'manifest.webmanifest',
    'sitemap.xml',
    'robots.txt',
    'legacy-redirect.js',
  ];
  for (const rel of requiredOutputs) {
    if (!existsSync(path.join(distDir, rel))) {
      errors.push(`dist/ 산출물 누락: ${rel}`);
    }
  }
  // 전 빌드 HTML 내 인라인 <style> · 인라인 실행 <script> 0건(style-src/script-src 'self' CSP 보장) & 404 noindex 검증
  const walkHtml = (dir) => {
    const out = [];
    for (const entry of readdirSync(dir)) {
      const full = path.join(dir, entry);
      if (statSync(full).isDirectory()) out.push(...walkHtml(full));
      else if (entry.endsWith('.html')) out.push(full);
    }
    return out;
  };
  for (const htmlFile of walkHtml(distDir)) {
    const html = readFileSync(htmlFile, 'utf8');
    const relHtml = path.relative(root, htmlFile);
    if (/<style\b/i.test(html)) {
      errors.push(`${relHtml}: 인라인 <style> 발견 (style-src 'self' CSP 위반)`);
    }
    for (const m of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)) {
      const attrs = m[1] || '';
      const body = (m[2] || '').trim();
      const isJsonData = /type\s*=\s*["']application\/json["']/i.test(attrs);
      const hasSrc = /\bsrc\s*=/i.test(attrs);
      if (!isJsonData && !hasSrc && body.length > 0) {
        errors.push(`${relHtml}: 인라인 실행 <script> 발견 (script-src 'self' CSP 위반)`);
      }
    }
  }
  const notFoundPath = path.join(distDir, '404.html');
  if (existsSync(notFoundPath)) {
    const notFoundHtml = readFileSync(notFoundPath, 'utf8');
    if (!/<meta\s+name="robots"\s+content="noindex,\s*nofollow"/i.test(notFoundHtml)) {
      errors.push('dist/404.html: noindex 메타 태그 누락');
    }
  }
  for (const p of places) {
    if (!existsSync(path.join(distDir, 'places', p.id, 'index.html'))) {
      errors.push(`dist/ 장소 상세 누락: places/${p.id}/index.html`);
    }
  }
  for (const s of stories) {
    if (!existsSync(path.join(distDir, 'stories', s.id, 'index.html'))) {
      errors.push(`dist/ 스토리 상세 누락: stories/${s.id}/index.html`);
    }
  }
}

if (errors.length > 0) {
  console.error(`✖ [verify:arch] 아키텍처·데이터·산출물 불변식 위반 (${errors.length}건):`);
  for (const e of errors) console.error(`  - ${e}`);
  process.exit(1);
}

console.log(
  `✅ [verify:arch] PASS (DESIGN.md 8대 섹션 · 장소 ${places.length}곳 · 스토리 ${stories.length}장 · 이미지/교차참조 100% · dist/ 산출물 완비)`
);

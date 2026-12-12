---
name: "Osaka Story — SNCR Editorial Web Design System"
description: "알면 맛있는 오사카(osaka-story) 소나기 Dynamic Editorial Web × KRDS Tailwind CSS v4 공식 디자인 시스템 (google-labs-code/design.md 규격)"
theme: "light"
colors:
  bg: "#F4F1EA"
  card: "#FFFFFF"
  dark: "#161514"
  dark-scrim: "rgb(22 21 20 / 0.78)"
  surface-subtle: "#F3F3F3"
  surface-warm: "#EFECE5"
  surface-tint-red: "#FBF3F1"
  ink: "#161514"
  body: "#2C2A28"
  text-sub: "#595550"
  text-muted: "#595959"
  dark-ink: "#FFFFFF"
  dark-lead: "#EAE6DF"
  dark-body: "#D2CEC8"
  dark-muted: "#C8C2B9"
  border: "#E2DDD3"
  border-light: "#E5E0D6"
  border-dark: "#34312E"
  control: "#767676"
  control-strong: "#4A4A4A"
  accent: "#A32E1A"
  accent-hover: "#862414"
  accent-dark: "#D95B43"
  accent-border: "#E6C8C2"
  ok: "#286141"
  ok-bg: "#EEF7F1"
  warn: "#8A5A00"
  warn-bg: "#FDF6EA"
  warn-border: "#F3D08A"
  err: "#9E2A2B"
  err-bg: "#FDF2F2"
  info: "#1B365D"
  info-bg: "#F2F6FA"
  info-border: "#C9D8EB"
typography:
  fontSans: "\"Pretendard Variable\", \"Pretendard Fallback\", -apple-system, BlinkMacSystemFont, system-ui, sans-serif"
  fontSerif: "\"AppleMyungjo\", \"Batang\", \"Noto Serif KR\", Georgia, serif"
  fontJa: "\"Hiragino Sans\", \"Hiragino Kaku Gothic ProN\", \"Yu Gothic\", YuGothic, Meiryo, \"Noto Sans CJK JP\", \"Noto Sans JP\", sans-serif"
  fontJaSerif: "\"Hiragino Mincho ProN\", \"Yu Mincho\", YuMincho, \"Noto Serif CJK JP\", \"Noto Serif JP\", serif"
  fontMono: "ui-monospace, \"SF Mono\", Menlo, Consolas, monospace"
  fs-2xs: "0.75rem"
  fs-xs: "0.8125rem"
  fs-sm: "0.875rem"
  fs-base: "1rem"
  fs-input: "max(16px, 1rem)"
  fs-md: "1.125rem"
  fs-lg: "1.25rem"
  fs-xl: "clamp(1.375rem, 2.2vw, 1.75rem)"
  fs-2xl: "clamp(1.75rem, 2.8vw, 2.25rem)"
shapes:
  sm: "4px"
  md: "6px"
  lg: "8px"
layout:
  containerMaxWidth: "1200px"
  containerPadding: "clamp(16px, 4vw, 40px)"
  cardGap: "clamp(16px, 2vw, 24px)"
  tapMin: "44px"
  mobileNavHeight: "60px"
---

# 알면 맛있는 오사카 (`osaka-story`) Design System

## Overview
- **Product Identity:** 친구에게 이야기 들려주듯 오사카 음식·역사·골목·발명·장인·생존팁을 풀어내는 **소나기 에디토리얼 웹 매거진 & 모바일 가이드북**.
- **Visual Alignment (SNCR Dynamic Editorial Web × KRDS):** 회사 홈페이지(`sncr.kr`)·사내 워크(`work.sncr.kr`)와 동일한 **85:10:5 플랫 에디토리얼 리듬, 3단계 절제 모서리(`4px/6px/8px`), 볼드 절제 타이포 위계, 1px 헤어라인 구획, 무장식·무이모지 원칙**을 공유한다.
- **Architecture & Token SSOT:** 순정 **Astro 7 SSG + Tailwind CSS v4 (`@tailwindcss/vite`) + Zod v4**로 운영하며, 모든 토큰과 컴포넌트 스타일은 단일 진입점 `src/styles/app.css`(`@layer tokens, theme, base, components, utilities` + `@theme static`)에 집약한다.

## Colors
- **85:10:5 Editorial Rhythm:** 따뜻한 웜페이퍼 바탕(`#F4F1EA`), 순백 지면 카드(`#FFFFFF`), 보조 중립 면(`#F3F3F3` / `#EFECE5`), 다크 헤더·배너·푸터(`#161514`, 순수 블랙 `#000000` 배제)로 단정한 명도 대비를 구성한다.
- **Ink & WCAG 2.2 AA+ Contrast:** 라이트 바탕 제목 `#161514`, 본문 `#2C2A28`, 보조 `#595550`, 메타 `#595959` / 다크 바탕 제목 `#FFFFFF`, 리드 `#EAE6DF`, 본문 `#D2CEC8`, 보조 `#C8C2B9`.
- **1-Point Terracotta Accent (`#A32E1A`):** 전체 면적 5% 이하로 절제 사용(호버 `#862414`, 틴트 `#FBF3F1`, 보더 `#E6C8C2`, 다크 바탕 포인트 `#D95B43`). 형광빛 원색(`#D63B22`, `#F59E0B`, `#2563EB`)과 장식용 `linear-gradient`를 금지한다(사진 위 가독성 스크림 제외).
- **KRDS Control Borders (WCAG 3:1+):** 모든 입력창·셀렉트·보조 버튼 테두리는 `#767676` → 호버 `#4A4A4A` → 포커스 `#161514`로 비대화형 헤어라인(`#E2DDD3` / `#E5E0D6`)과 엄격히 분리한다.
- **Semantic Status (1-Color = 1-Meaning):** Success `#286141`/`#EEF7F1`, Warning `#8A5A00`/`#FDF6EA`, Error `#9E2A2B`/`#FDF2F2`, Info `#1B365D`/`#F2F6FA`.

## Typography
- **Self-Hosted Pretendard Variable + Bilingual Japanese Support (외부 CDN 0건):**
  - 한국어 본문·제목·UI는 자가 호스팅 `Pretendard Variable` + `Pretendard Fallback`(`font-synthesis: none`) 단일 산세리프로 통일한다.
  - 일본어(`lang="ja"`) 요소는 `:lang(ja)` 규칙으로 히라기노/유고딕(`--font-ja`) 및 `word-break: normal; line-break: strict`로 자동 전환한다.
  - 명조(`--font-serif`)는 별도 웹폰트 인라인 주입 없이 OS 기본 명조 스택(`AppleMyungjo`, `Batang`)을 사용해 일본어 낙관 배지(`.stamp-badge`)와 인용 부호에만 제한 사용한다.
- **Restrained Weight Hierarchy (볼드 남발 영구 금지):**
  - `--fw-regular` (`400`): 본문, 카드 설명, 팁, 부제, 메타, 보조 문구
  - `--fw-medium` (`500`): 버튼, 탭, 필터 칩, 배지, 라벨, 네비게이션
  - `--fw-semibold` (`600`): 섹션 제목(`h2`), 카드 제목(`h3`), 핵심 항목명
  - `--fw-bold` (`700`): 페이지 대표 `h1`, 풀스크린 기사님 보여주기 상호
- **Standard `rem` Scale (임의 `px` 폰트 금지):** `--fs-2xs`(0.75rem 하한) · `--fs-xs`(0.8125rem) · `--fs-sm`(0.875rem) · `--fs-base`(1rem, 장문 본문) · `--fs-input`(`max(16px, 1rem)`) · `--fs-md`(1.125rem) · `--fs-lg`(1.25rem) · `--fs-xl`(`clamp(1.375rem, 2.2vw, 1.75rem)`) · `--fs-2xl`(`clamp(1.75rem, 2.8vw, 2.25rem)`). 수치·가격·전화번호는 `tabular-nums`를 기본 적용한다.

## Layout
- **Container & Rhythm:** 최대 폭 `1200px`(`--container-max`), 좌우 여백 `clamp(16px, 4vw, 40px)`(`--container-pad`), 카드 간격 `clamp(16px, 2vw, 24px)`.
- **360px / 375px 무오버플로우 & 44px 터치 타깃:** 모든 라우트는 최소 `360px` 폭과 데스크톱(`1280px`)에서 문서·내부 가로 스크롤 `0건`과 인터랙티브 컨트롤 `min-height: 44px`(`--tap-min`)을 보장한다.
- **No Horizontal Scroll Rails (반응형 목차·필터 원칙):** 다항목 필터·챕터·섹션 목차에 `overflow-x: auto|scroll` 가로 레일을 금지한다. 데스크톱(`768px+`)은 줄바꿈·그리드로 한눈에 펼치고, 모바일(`<768px`)은 공용 접기·펼치기 토글(`.responsive-disclosure`)로 첫 화면 밀림을 방지한다.
- **Flat Navigation Shell:** 데스크톱(`768px+`)은 플랫 불투명 상단 헤더 + 1줄 탭바, 모바일(`<768px`)은 하단 고정 5대 탭(`60px` + `env(safe-area-inset-bottom)`)으로 구성한다.

## Elevation & Depth
- **Flat-First Surface Hierarchy:** 모든 평면 카드·배너·패널은 그림자(`box-shadow`) 없이 배경 명도(`#F4F1EA` ↔ `#FFFFFF`)와 `1px` 실선 헤어라인(`#E2DDD3` / `#E5E0D6`)으로만 구획한다. 두꺼운 3~6px 컬러 `border-top`/`border-left` 띠와 `Box-in-Box` 카드 중첩을 금지한다.
- **Strict Floating Shadows (부유 레이어 전용):**
  - Subtle Floating (`--shadow-float`): `0 4px 14px rgba(22, 21, 20, 0.14)` (맨 위로 FAB)
  - Modal / Toast Top Layer (`--shadow-modal`): `0 12px 32px rgba(22, 21, 20, 0.22)` (`<dialog>`, 토스트)
  - Dual Focus Ring: `outline: 2px solid #161514; box-shadow: 0 0 0 4px #FFFFFF` (다크 바탕 반전)

## Shapes
- **Concentric 3-Step Radius (소나기·워크 완전 일치):**
  - `sm: 4px` (`--radius-sm`): 태그·배지·낙관·작은 세그먼트
  - `md: 6px` (`--radius-md`): 버튼·입력창·셀렉트·필터 칩·탭·토스트
  - `lg: 8px` (`--radius-lg`): 카드·배너·모달·미디어 프레임
- **No Bloated Rounds:** `10px~24px` 둥근 카드·알약형 필터 버튼(`22px`)을 전면 금지한다. 원형(`50%`)은 소형 단일 아이콘 버튼(하트 찜 버튼)에만 제한 허용한다.

## Components
- **Core Primitives (`.btn`, `.chip`, `.icon-btn`, `.badge`, `.card`):** `4px/6px/8px` 직각 기반 모서리, `500(medium)` 라벨, `1px` 헤어라인/컨트롤 테두리, `@media (hover: hover)` 전용 호버 규칙으로 단일화한다.
- **Eyebrow Kicker & Stamp Badge (`.stamp-badge`):** 장식 이모지 대신 `12×1.5px` 테라코타 아이브로우 바 또는 단정한 낙관 배지(`4px`, `1px solid`)로 구획한다.
- **Flat Tab Navigation (`.kifuda-tab`):** 입체 베벨과 그림자를 제거한 플랫 1줄 탭바(활성 탭 `#161514` 잉크 + `#A32E1A` 하단 인디케이터).
- **Native `<dialog>` Show Card (`ShowCardDialog.astro`):** 기사님 보여주기·식당 입구·손가락 주문판은 네이티브 `<dialog>.showModal()` Top Layer와 고대비 대형 일본어 서체로 구현한다.

## Do's and Don'ts
- **DO:**
  - `4px/6px/8px` 3단계 모서리, `400/500/600/700` 절제된 굵기 위계, `1px` 헤어라인 평면 지면을 엄수한다.
  - 일본어 텍스트에는 반드시 `lang="ja"`를 부여하고, 모든 변경 후 `npm run verify` 전 항목을 통과시킨다.
- **DON'T:**
  - `10px` 초과 라운드, 알약형 필터 버튼, 평면 카드 그림자, 두꺼운 3~6px 컬러 띠, 장식 그라데이션, 장식 이모지를 사용하지 않는다.
  - UI 버튼·칩·설명·팁에 볼드(`600+`)를 남발하거나, `overflow-x: auto|scroll` 가로 스크롤 레일·`.astro` 내 `<style>`·인라인 `style=`·`<script is:inline>`·`!important`·`blur()`를 사용하지 않는다.

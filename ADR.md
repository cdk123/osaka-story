---
title: "알면 맛있는 오사카 (osaka-story) 아키텍처 결정 기록 (ADR)"
status: "current"
updated: "2026-12-12"
---

# Architecture Decision Record (`osaka-story`)

이 문서는 **왜(Why)** 이 구조를 택했는지와 **하지 말 것(Non-Goals)**만 기록한다. 가변 수치·세부 구현·명령은 코드와 실행형 불변식(`npm run verify`)이 정본이다.

## Why (핵심 설계 결정)

1. **순정 정적 SSG (`Astro 7` + `Cloudflare Workers` 정적 에셋)**
   - 읽기 중심 여행 가이드북이며 개인 상태는 기기 내 찜(`localStorage`)과 공유 쿼리(`?picks=`)로 완결된다. 서버 DB와 런타임 프레임워크를 배제해 빌드 타임에 전 라우트를 확정하고 운영 장애면과 번들을 최소화한다.
2. **데이터와 메커니즘의 완전 분리 (`src/data/` + `Zod v4 .strict()`)**
   - 모든 장소·스토리·도시·생존·사투리·미디어·12월 특집·도감 큐레이션 데이터는 UI 컴포넌트에서 분리해 `src/data/` 단일 정본에 둔다. 스키마·교차 참조·이미지 실존·도감 1:1 매핑은 빌드 게이트가 자동 검증한다.
3. **단일 CSS 아키텍처 (`Tailwind CSS v4` + `src/styles/app.css` 5단 `@layer`)**
   - 컴포넌트별 수기 `<style>` 분산은 중복과 캐스케이드 충돌을 만든다. `@layer tokens, theme, base, components, utilities`와 `@theme static` 단일 파일로 모아 예측 가능한 계층을 유지한다.
4. **소나기 에디토리얼 디자인 일관성 (`DESIGN.md` ↔ `app.css`)**
   - 과도한 라운드, 볼드 남발, 평면 그림자, 장식 이모지가 정보 위계를 흐렸다. 회사 표준과 같은 절제된 모서리, 4단계 굵기 위계, Flat-First 1px 헤어라인, 자가 호스팅 `Pretendard Variable` + `:lang(ja)` 자동 전환으로 통일한다.
5. **실행형 불변식 (`npm run verify`)**
   - 문서 경고는 코드와 떨어지는 순간 썩는다. 타입(`tsc`·`astro check`), 데이터 계약(`Zod v4`), CSS/CSP·접근성 계약(`verify:css`), 아키텍처 계약(`verify:arch`), 실브라우저 모바일·대비 계약(`audit:mobile`)을 단일 게이트로 자동 강제한다.

## Non-Goals (하지 말 것)

- React·Vue·Hono·Drizzle·D1 같은 런타임 앱/DB 스택을 도입하지 않는다.
- UI 컴포넌트(`.astro`) 안에 가변 콘텐츠 데이터나 `<style>`·인라인 `style=`·`<script is:inline>`을 넣지 않는다.
- `!important`, `backdrop-filter: blur()`, 무가드 `:hover`, 외부 웹폰트/CSS CDN을 사용하지 않는다.
- 문서(`ADR.md`·`AGENTS.md`·`README.md`)에 가변 수치(장소 건수·줄 수·비율·특정 슬러그)나 타 문서 세부 규칙을 복제하지 않는다(`Pointer-Only`).
- 코드·검증 스크립트에 문체 취향·임의 Allowlist 같은 자의적 검열을 넣지 않고, 구조·보안·접근성·데이터 계약 불변식만 유지한다.
- 오류를 삼키는 빈 `catch`나 원천 규칙을 남겨둔 채 하단에 덮어쓰는 패치를 금지한다.

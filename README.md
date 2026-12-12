---
title: "알면 맛있는 오사카 (osaka-story)"
status: "current"
updated: "2026-12-12"
---

# 알면 맛있는 오사카 (`osaka-story`)

오사카 음식·역사·골목·생존팁을 담은 순정 정적 웹 매거진 & 모바일 가이드북이다.

## 정본 문서
- **설계 의도 · 금지선**: [ADR.md](ADR.md)
- **작업 지침**: [AGENTS.md](AGENTS.md)
- **디자인 시스템**: [DESIGN.md](DESIGN.md) (`src/styles/app.css`)
- **데이터 · Zod 스키마**: `src/data/` (`schemas.ts` 외 정본 데이터 모듈)
- **초기 기획 원문**: [CHAT_HISTORY_FULL.md](CHAT_HISTORY_FULL.md)
- **글로벌 확장 계획서 (보류)**: [docs/GLOBAL_EXPANSION_PLAN.md](docs/GLOBAL_EXPANSION_PLAN.md)

## 사전 요구 환경
- **Node.js**: `>= 24.0.0` (`package.json` `engines` 기준)
- **Google Chrome**: `npm run audit:mobile` 실행 시 필요 (`CHROME_PATH`로 경로 지정 가능)

## 실행 및 검증

| 목적 | 명령 |
| :--- | :--- |
| 로컬 개발 | `npm run dev` |
| 타입 · Astro 검사 | `npm run check` |
| 정적 빌드 (`dist/`) | `npm run build` |
| CSS · CSP 불변식 검증 | `npm run verify:css` |
| 문서 · Zod 데이터 · 산출물 검증 | `npm run verify:arch` |
| 전 라우트 360/375px 모바일 감사 | `npm run audit:mobile` |
| **전체 통합 검증 게이트** | **`npm run verify`** |
| 검증 후 Cloudflare Workers 배포 | `npm run deploy` |

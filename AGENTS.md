---
title: "알면 맛있는 오사카 (osaka-story) 작업 지침"
status: "current"
updated: "2026-12-12"
---

# `osaka-story` 작업 지침

## 정본 포인터 (SSOT · 중복 기재 금지)
- **설계 이유·금지선 (Why & Non-Goals)**: [ADR.md](ADR.md)
- **디자인 토큰·규격**: [DESIGN.md](DESIGN.md) (`src/styles/app.css` 1:1 정합)
- **실행·검증 명령**: [README.md](README.md)
- **데이터·계약 스키마**: `src/data/schemas.ts` (`Zod v4 .strict()`)
- **클라우드 환경 · CI/CD**: [.agents/environment.json](.agents/environment.json) · [.github/workflows/deploy.yml](.github/workflows/deploy.yml)

## 실행 규율
1. `dist/`를 직접 수정하지 않는다.
2. 변경 전 [ADR.md](ADR.md)의 Non-Goals를 확인하고, 증상 덮어쓰기 대신 원천 선언을 직접 수정한다.
3. 커밋·배포 전 **`npm run verify`** 전 항목 통과를 강제한다(실패를 통과시키려 불변식을 약화하지 않는다).

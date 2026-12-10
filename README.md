---
title: "알면 맛있는 오사카 (osaka-story) 프로젝트 진입점"
version: "v3.0.0"
status: "current"
category: "프로젝트 개요"
updated: "2026-12-10"
---

# 🏮 알면 맛있는 오사카 (`osaka-story`)

친구에게 옛날이야기 들려주듯 알려주는 **오사카 음식·역사·골목·발명·장인·생존팁 웹 매거진 & 스마트 가이드북**입니다.

## 📂 정본 안내

- **장소·스토리·생존 데이터 정본**: `src/data/` (`places.ts`, `stories.ts`, `city.ts`, `survival.ts`, `dialect.ts`, `media.ts`)
- **타이포그래피·색상·부품 토큰 정본**: `src/layouts/Layout.astro` (`.stylelintrc.json`으로 토큰 외 임의 값 차단)
- **초기 기획 대화 원문**: [CHAT_HISTORY_FULL.md](CHAT_HISTORY_FULL.md)

## 🚀 아키텍처 & 품질 기준

1. **기술 스택**: 순정 Astro SSG + PWA(`sw.js`, `manifest.webmanifest`, `sitemap.xml`, `robots.txt`) + GitHub Actions 검증 후 Cloudflare Workers 배포
2. **디자인·타이포그래피**:
   - 나니와(浪華) 에디토리얼 팔레트(`#FBF8F3` 화지, `#1E293B` 노렌 남색, `#D63B22`·`#B52812` 주홍)
   - 순정 `1rem = 16px` 기준 본문(`--fs-base`), 시스템 고딕 + 한국어 제목 명조(`Noto Serif KR` 셀프호스팅), `lang="ja"` 일본어 서체·줄바꿈 자동 전환
3. **페이지 구성 (하단 고정 5대 탭 + 12월 특집 + 개별 상세)**:
   - `/` 홈·도시: 12월 특집 배너, 부산 비교, 스토리 포털, 6대 비화, 6대 구역, 3대 시장, 5대 특산물
   - `/stories/` · `/stories/[id]/`: 프롤로그~제8장 + 별책부록 화보 리더
   - `/december/`: 일루미네이션, 연말연시 풍습 4선, 일본 맥도날드 겨울 한정판 음성 주문판
   - `/places/` · `/places/[id]/`: 미식·다실·랜드마크·골목·캐릭터·장인 통합 도감(빌드 시 정본 100% 매핑 검증) 및 풀스크린 `<dialog>` 기사님·직원 보여주기
   - `/survival/`: 공항·교통·노렌 해독·식당 예절·Web Speech API(`ja-JP`) 사투리 10선·배경 작품·포토존
   - `/picks/`: `localStorage` 찜 저장 + 권역별 동선 정리 + 공유 URL(`?picks=...`)
4. **자동 검증 게이트 (`npm run lint:css`, `npm run build`, `npm run audit:mobile`)**:
   - CSS 토큰 강제 + `:hover` 모바일 가드(`.stylelintrc.json`)
   - 전 라우트 × `360px`/`375px` Headless Chrome 검사: 가로 오버플로우, 44px 터치 타깃, 입력창 16px, 최소 글자(12px) 및 장문 본문 16px 기준, 단일 `<h1>`·헤딩 계층, `img alt`, `<dialog>` 동작, 콘솔 오류 0건

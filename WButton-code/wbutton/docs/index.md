# Wave To Meditate 디자인 시스템 목차

값과 속성은 여기에 적지 않습니다. 각 항목의 링크에서 읽어 주세요.

## 토큰
- 토큰 계획 (프로젝트 문서 `claude/디자인시스템_토큰계획_v1.md`) — 이름 규칙, 층 구조, 전체 토큰 목록과 Figma 등록 현황
- [Figma 변수](https://www.figma.com/design/RhLtguEHZKRGEbKpZ8hR8V/?node-id=2056-943) — 토큰의 원본 (Variables 패널의 `Atomic`·`Semantic`·`Layout`)
- [Figma 변수 원본](../tokens/figma-variables.json) — Figma `Atomic`·`Semantic`·`Layout` Collection에서 내보낸 값
- [tokens.css](../src/tokens/tokens.css) — 위 원본에서 자동 생성한 CSS Variables (직접 수정 금지)
- [pending-tokens.css](../src/tokens/pending-tokens.css) — 계획에는 있지만 Figma에 아직 등록하지 않은 토큰
- [build-tokens.mjs](../scripts/build-tokens.mjs) — Figma 변수 원본을 tokens.css로 바꾸는 스크립트

## 컴포넌트
- **WButton** — 화면의 행동을 실행하는 버튼 (Main · Alternative · Outlined · Ghost)
  - [계약](./WButton.contract.md) — 가져오는 곳, 허용 값, Figma 대응표, 확인 방법, 반례, 접근성
  - [코드](../src/components/WButton/) — React + TypeScript 구현
  - [Figma](https://www.figma.com/design/RhLtguEHZKRGEbKpZ8hR8V/?node-id=2064-627) — Component Set `WButton` (페이지 WFMv2)

## 검사
- [check-contract.mjs](../scripts/check-contract.mjs) — 컴포넌트와 앱 코드의 계약 위반 검사 (`npm run check`)
- [types.test.tsx](../tests/types.test.tsx) — 허용되지 않는 Prop 값이 타입 오류가 되는지 확인 (`npm run typecheck`)

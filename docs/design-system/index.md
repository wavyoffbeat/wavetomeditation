# Wave To Meditate 디자인 시스템 목차

값과 속성은 여기에 적지 않습니다. 각 항목의 링크에서 읽어 주세요.

## 디자인 규칙
- [DESIGN.md](./DESIGN.md) — 승인된 디자인 규칙과 Figma 등록 토큰 (Google DESIGN.md 형식)

## 토큰
- [토큰 계획](./디자인시스템_토큰계획_v1.md) — 이름 규칙, 층 구조, 전체 토큰 목록과 Figma 등록 현황
- [Figma 변수](https://www.figma.com/design/RhLtguEHZKRGEbKpZ8hR8V/?node-id=2056-943) — 토큰의 원본 (Variables 패널의 `Atomic`·`Semantic`·`Layout`)
- 코드 토큰 (코드 패키지 `src/tokens/`) — Figma 변수에서 생성한 `tokens.css`와 미등록 토큰 `pending-tokens.css`

## 컴포넌트
- **WButton** — 화면의 행동을 실행하는 버튼 (Main · Alternative · Outlined · Ghost)
  - [계약](./WButton_계약.md) — 가져오는 곳, 허용 값, Figma 대응표, 확인 방법, 반례, 접근성
  - [Figma](https://www.figma.com/design/RhLtguEHZKRGEbKpZ8hR8V/?node-id=2064-627) — Component Set `WButton` (페이지 WFMv2)
  - 코드 (코드 패키지 `src/components/WButton/`) — React + TypeScript 구현

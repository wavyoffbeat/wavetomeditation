# 04 근거 — 기술 확인 기록

- 확인 시각: 2026-12-06 17:50 (KST)
- 방법: 웹 검색 (공식 문서·공식 블로그 우선)

## 1. View Transitions API (화면 전환 애니메이션)

| 항목 | 확인 내용 | 출처 |
|---|---|---|
| 같은 문서 안 전환 (`document.startViewTransition`, `view-transition-name`) | Chrome·Edge 111, Safari 18, Firefox 144부터 지원. Firefox 144 출시로 Baseline Newly available이 됨 (2025-10) | web.dev "Same-document view transitions are now Baseline Newly available" (2025-10-16), Chrome for Developers "Smooth transitions with the View Transition API" |
| 주의 | Firefox 첫 구현에는 view transition types가 없음 | web.dev 같은 글 |
| React 지원 | React 팀이 View Transition 지원을 React 코어에 넣는 작업을 진행 중이라고 밝힘 | Chrome for Developers "What's new in view transitions (2025 update)" (2025-10-08) |

## 2. React Router

| 항목 | 확인 내용 | 출처 |
|---|---|---|
| 최신 주 버전 | v8 출시. 연 1회 주 버전 출시 체계의 첫 릴리스 | reactrouter.com 8.0.1 changelog |
| v8 요구사항 | React 19.2.7 이상, Vite 7 이상 | reactrouter.com 8.0.1 changelog |
| 개발 도구 패키지 Node 최소 버전 | `@react-router/dev` 등은 Node 22.22.0 이상 | reactrouter.com 8.0.0 changelog |
| 패키지 이름 | `react-router-dom` 제거. `react-router`, `react-router/dom`으로 가져옴 | reactrouter.com 8.0.1 changelog |

## 3. 결론에 반영한 점

- 화면 전환은 별도 애니메이션 라이브러리 없이 브라우저 기본 View Transitions로 충분히 주요 브라우저를 덮을 수 있습니다. 지원하지 않는 브라우저는 애니메이션 없이 바로 바뀌게 둡니다.
- 라우터 버전은 구현 시점에 다시 확인하고 `package.json`에 정확한 버전을 고정합니다.
- 사용자 PC의 Node 버전이 22.22 미만이면 실행 환경 문제가 생길 수 있어 구현 전에 확인합니다 (계획서 위험 K4).

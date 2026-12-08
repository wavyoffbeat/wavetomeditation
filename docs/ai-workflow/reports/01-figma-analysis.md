# 01 · 보고 — 프로젝트 확인 · Figma 분석

- 프롬프트: [../prompts/01-figma-analysis.md](../prompts/01-figma-analysis.md)
- 단계 유형: 조사 (문서 기록만, 코드 없음)
- 상세 원본 기록: [../../../WORKLOG.md](../../../WORKLOG.md) "Step 1"

## 결과

- 프로젝트 폴더: `CLAUDE.md`, `DESIGN.md`만 있었음. 소스·에셋·폰트 파일 없음, 기술 스택 미정, git 저장소 아님.
- Figma 접근 성공 (Figma MCP). 노드 `2056:943` = 캔버스 `WFMv2`.
- 화면 10개 + WButton 시트. 모두 **모바일 390×844**, **PC 시안 없음**.

| # | 화면 | Node ID |
|---|---|---|
| 1 | 시작 | 2092:124 |
| 2 | 로그인 | 2092:129 |
| 3 | 회원가입 | 2092:134 |
| 4 | 홈 (Main_v2) | 2056:944 |
| 5 | 루틴 (Page1_v2) | 2056:1069 |
| 6 | 설정 (Settings_v2) | 2058:8 |
| 7 | 알림 시간 | 2089:23 |
| 8 | 배경 사운드 | 2089:160 |
| 9 | 도움말 및 문의 | 2089:297 |
| 10 | 앱 정보 | 2089:434 |
| — | WButton 컴포넌트 시트 | 2064:627 |

- 토큰: Figma 변수 이름이 DESIGN.md Semantic과 일치. raw 색이 남은 곳 3곳(구버전 CTA, Pill/Status, Fade).
- 폰트: Noto Sans KR 400/500/700, 행간 AUTO, 자간 0. 로컬 폰트 없음 → 웹폰트 필요.
- 이미지·아이콘: 전부 SVG. 래스터 없음.

## 구현 전 보고 (CLAUDE.md 형식)

1. **핵심 행동**: 홈에서 `명상 시작하기`.
2. **적용 규칙**: Semantic 토큰만, `window` 배경 그라데이션, `logo` 토큰, Noto Sans KR, CardBottom CTA는 WButton `Main/Large/CardBottom` 그림자 없음, 버튼 토큰, Pill/Status 토큰 교체.
3. **임의 결정 필요**: 기술 스택, PC 레이아웃, 화면 전환, hover/focus/오류 상태, 슬라이더·체크박스·라디오 토큰, 데이터 처리, 애니메이션, 인사말, 일부 버튼 목적지.
4. **규칙 충돌**: 앱 이름 15px vs `title/t1` 14px / 구버전 CTA + 그림자 / raw 색 / Toggle·Field/Select 외부 라이브러리 연결.

## 근거

- Figma 캡처: [../evidence/01-figma/](../evidence/01-figma/) (캔버스 전체 + 화면 10개)
- 디자인 규칙: [../../../DESIGN.md](../../../DESIGN.md), 작업 규칙: [../../../CLAUDE.md](../../../CLAUDE.md)

## 미해결 사항

- 없음 (모두 02·03 단계에서 결정)

## 승인 상태

- ✅ **승인됨** — 사용자가 다음 질문(기술 스택)에 답하며 진행 (02)

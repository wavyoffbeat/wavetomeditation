# 04 · 보고 — 구현 (HTML / CSS / JS)

- 프롬프트: [../prompts/04-implementation.md](../prompts/04-implementation.md)
- 단계 유형: 구현
- 상세 원본 기록: [../../../WORKLOG.md](../../../WORKLOG.md) "Step 4" (임의 결정 전체 목록)

## 결과 — 만든 파일

| 파일 | 역할 |
|---|---|
| [index.html](../../../index.html) | 화면 10개, PC 사이드 내비, 모바일 곡선 탭바, 토스트 |
| [css/tokens.css](../../../css/tokens.css) | DESIGN.md 토큰 (Atomic → Semantic) + `--elevation-raised-small` |
| [css/base.css](../../../css/base.css) | 리셋, 텍스트 스타일, 앱 셸, focus 링 |
| [css/components.css](../../../css/components.css) | Icon, Header, Scene, Pill, WButton, Card, Row, Toggle, Select, 입력란, 체크박스, 라디오, 슬라이더, 요일 칩, 타일, 탭바 |
| [css/screens.css](../../../css/screens.css) | 모바일 화면 배치, 토스트 |
| [css/responsive.css](../../../css/responsive.css) | 태블릿 / PC / 좁은 PC |
| [js/app.js](../../../js/app.js) | 라우팅, 상태 저장, 폼 검증, 설정, 인사말 |
| [assets/figma/](../../../assets/figma/) | Figma SVG 26개 |
| [.claude/launch.json](../../../.claude/launch.json) | 미리보기 서버 설정 (localhost:5173) |

## 결과 — 주요 임의 결정 (요약)

- 로고는 일러스트에서 분리해 헤더에 배치. iOS 홈 인디케이터 생략.
- Select 폰트를 외부 `Asta Sans` → Noto Sans KR로 교체.
- 이동할 화면이 없는 버튼(명상 시작·이어하기, 알림, 비밀번호 찾기, 루틴 추가, 약관)은 토스트 안내.
- 시안에 없는 **로그아웃** 버튼을 설정 목록 아래에 추가 (목업 흐름 확인용).
- 회원가입 버튼은 약관 체크 전 Disabled.

## 근거 — 검증 결과

- 브라우저 캡처: [../evidence/04-browser/](../evidence/04-browser/)
- 측정·동작·규칙 검사 로그: [../evidence/04-verification-log.md](../evidence/04-verification-log.md)

| 항목 | 결과 |
|---|---|
| 390×844 화면 10개 시안 비교 | ✅ 위치 오차 3px 이내 (홈 카드 483 vs 486) |
| 768×1024 태블릿 | ✅ 480px 가운데, 일러스트 확대 (수정 후) |
| 1024×768 · 1280×800 PC | ✅ 사이드 내비 + 2단, 설정 분할 (1024 사이드 내비 줄바꿈 수정 후) |
| 인터랙션 (가입·검증·알림·사운드·토글·탭 순서) | ✅ 스크립트로 확인 |
| 화면 CSS raw 색 / Palette 직접 참조 | ✅ 0건 (1건 발견 → 토큰으로 수정) |
| 콘솔 오류 | ✅ 없음 |

## 미해결 사항

| # | 내용 | 영향 |
|---|---|---|
| U-1 | 실제 모바일 기기, Safari·Firefox, 스크린리더 미검증 | 최종 검증 전 필요 |
| U-2 | 미리보기 서버 스크립트가 프로젝트 밖 임시 폴더에 있고, `.claude/launch.json`에 로컬 절대 경로(사용자 폴더 경로)가 들어 있음 | 재부팅 시 서버 실행 불가 · GitHub 업로드 전 정리 필요 |
| U-3 | 명상 진행 화면 등 버튼 목적지 화면이 시안에 없음 | 디자인 추가 또는 현행(토스트) 유지 결정 필요 |
| U-4 | 로그아웃 버튼 유지 여부 | 사용자 결정 필요 |
| U-5 | Pill 높이 33px (시안 30px), 홈 카드 높이 107px (시안 104px) — 글꼴 행간 차이 | 허용 여부 결정 필요 |
| U-6 | Google Fonts 외부 요청 (네트워크 없으면 기본 글꼴로 표시) | 폰트 로컬 포함 여부 결정 필요 |

## 승인 상태

- ✅ **승인됨** — 사용자 응답 "승인, 미해결 결정" ([06](../prompts/06-approval-open-items.md)). 미해결 사항 결정은 [06 보고](06-approval-open-items.md)에서 진행.

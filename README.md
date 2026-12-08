# Wave To Meditate — HTML/CSS/JS 구현

잠들기 전 호흡에 맞춰 명상하는 앱 **Wave To Meditate**의 Figma 시안(페이지 `WFMv2`)을 빌드 도구 없는 HTML · CSS · JavaScript로 구현한 버전입니다. 시안과 같은 해상도(390×844)에서 위치·크기·색을 측정해 비교 검증했습니다.

> 이 브랜치(`html-implementation`)는 `main` 브랜치의 React + TypeScript 구현과 **별개의 구현**입니다. `main`과 GitHub Pages 배포에는 영향을 주지 않습니다.

## 화면

| 구분 | 화면 | 주소 |
|---|---|---|
| 인증 | 시작 · 로그인 · 회원가입 | `#/start` `#/login` `#/signup` |
| 탭 | 홈 · 루틴 · 설정 | `#/home` `#/routine` `#/settings` |
| 설정 상세 | 알림 시간 · 배경 사운드 · 도움말 및 문의 · 앱 정보 | `#/settings/alarm` `…/sound` `…/help` `…/about` |
| 명상 진행 (시안 없음, 승인된 구성안) | 10분 타이머 · 호흡 안내 | `#/meditate` |

## 주요 기능

- **명상 진행**: 10분 카운트다운, 들이쉬기 4초 / 내쉬기 6초 호흡 원과 Breath Mesh 연동, 일시정지·다시 시작, 끝내면 들어온 화면으로 복귀
- **설정 저장**: 명상 알림·호흡 가이드·햅틱 스위치, 알림 시간(오전/오후·시·분·요일), 배경 사운드·음량을 `localStorage`에 저장 (서버 없음, 비밀번호는 저장하지 않음)
- **시간대별 인사말**, 하단 곡선 탭에서 활성 탭이 가운데로 이동
- **반응형**: 모바일(시안 그대로) / 태블릿(480px 가운데) / PC ≥1024(사이드 내비 + 2단, 설정은 목록·상세 분할)
- **접근성**: 스위치 `role="switch"`, 현재 탭 `aria-current`, 화면 이동 후 제목으로 포커스, `prefers-reduced-motion` 지원
- 소리 재생은 없음 (음원 자산 없음). 알림·비밀번호 찾기·루틴 추가·약관은 "준비 중" 안내

## 실행 방법

빌드나 설치가 필요 없습니다. 정적 파일 서버 하나만 있으면 됩니다.

```powershell
# Windows (추가 설치 없이 PowerShell만으로)
powershell -NoProfile -ExecutionPolicy Bypass -File tools/serve.ps1
# → http://localhost:5173/
```

다른 정적 서버도 됩니다(예: `python -m http.server 5173`, `npx serve`). `index.html`을 파일로 바로 열면(`file://`) 일부 브라우저에서 동작하지 않을 수 있습니다.

## 기술 · 구조

- HTML / CSS / JavaScript (프레임워크·빌드 없음), 해시 라우팅, CSS 변수 토큰
- 글꼴: Noto Sans KR woff2를 프로젝트에 포함 (SIL OFL 1.1, `assets/fonts/noto-sans-kr/OFL.txt`)

```text
├─ index.html                 화면 11개 섹션 + 아이콘 스프라이트
├─ css/
│  ├─ fonts.css               @font-face (로컬 woff2)
│  ├─ tokens.css              Atomic → Semantic 디자인 토큰
│  ├─ base.css                reset, 텍스트 스타일
│  ├─ components.css          WButton, Pill, Card, Switch, Select, Slider, Tabbar …
│  ├─ screens.css             화면별 배치 (모바일 기준)
│  └─ responsive.css          태블릿 · PC
├─ js/app.js                  상태·저장, 라우팅, 폼, 설정, 명상 세션
├─ assets/figma/              Figma에서 내보낸 SVG 26개 (디자인 리소스)
├─ assets/fonts/              Noto Sans KR woff2 124개 + 라이선스
├─ tools/serve.ps1            로컬 미리보기 서버
├─ DESIGN.md                  디자인 규칙 (토큰·컴포넌트)
├─ CLAUDE.md                  UI 작업 규칙
├─ WORKLOG.md                 초기 작업 기록 (01–04 원본)
└─ docs/ai-workflow/          단계별 프롬프트 · 보고서 · 검증 근거
```

## 디자인 시스템

- 화면 CSS는 **Semantic 토큰만** 사용 (`Palette/*` 직접 참조 0건, raw 색 0건 — 검사 결과는 보고서 12)
- 텍스트 스타일 10종(`title/t1`, `head/h1·h2`, `inside/i1–i4`, `button/b1–b3`), 행간은 Figma AUTO 실측값 1.2
- WButton: Main · Alternative · Outlined · Ghost × Large · Small × Standalone · CardBottom × Default · Disabled. 카드 하단 CTA는 그림자 없음(DESIGN.md)

## 작업 기록 (AI 협업 워크플로)

단계마다 **프롬프트 원문 → 보고서(결과 · 근거 · 미해결 · 승인 상태) → 근거 자료**를 같은 번호로 남겼습니다. 전체 목차와 검증 기준: [docs/ai-workflow/README.md](docs/ai-workflow/README.md)

| # | 단계 | 프롬프트 | 보고서 |
|---|---|---|---|
| 01 | 프로젝트 확인 · Figma 분석 | [01](docs/ai-workflow/prompts/01-figma-analysis.md) | [01](docs/ai-workflow/reports/01-figma-analysis.md) |
| 02 | 기술 스택 결정 | [02](docs/ai-workflow/prompts/02-stack-decision.md) | [02](docs/ai-workflow/reports/02-stack-decision.md) |
| 03 | 남은 결정 · PC 레이아웃 | [03](docs/ai-workflow/prompts/03-remaining-decisions.md) | [03](docs/ai-workflow/reports/03-remaining-decisions.md) |
| 04 | 구현 | [04](docs/ai-workflow/prompts/04-implementation.md) | [04](docs/ai-workflow/reports/04-implementation.md) |
| 05 | 작업 기록 체계 | [05](docs/ai-workflow/prompts/05-workflow-docs-setup.md) | [05](docs/ai-workflow/reports/05-workflow-docs-setup.md) |
| 06 | 미해결 사항 결정 | [06](docs/ai-workflow/prompts/06-approval-open-items.md) | [06](docs/ai-workflow/reports/06-approval-open-items.md) |
| 07 | Figma · 프로젝트 조사 | [07](docs/ai-workflow/prompts/07-design-project-investigation.md) | [07](docs/ai-workflow/reports/07-design-project-investigation.md) |
| 08 | 명상 화면 구성안 · 폰트 | [08](docs/ai-workflow/prompts/08-meditation-screen-proposal.md) | [08](docs/ai-workflow/reports/08-meditation-screen-proposal.md) |
| 09 | 수정 단계 | [09](docs/ai-workflow/prompts/09-fix-step.md) | [09](docs/ai-workflow/reports/09-fix-step.md) |
| 10 | 구현 계획 | [10](docs/ai-workflow/prompts/10-implementation-plan.md) | [10](docs/ai-workflow/reports/10-implementation-plan.md) |
| 11 | 웹 구현 (명상 화면) | [11](docs/ai-workflow/prompts/11-web-implementation.md) | [11](docs/ai-workflow/reports/11-web-implementation.md) |
| 12 | 요구사항 대비 검증 | [12](docs/ai-workflow/prompts/12-verification.md) | [12](docs/ai-workflow/reports/12-verification.md) |
| 13 | 행간 수정 · 재검증 | [13](docs/ai-workflow/prompts/13-line-height.md) | [13](docs/ai-workflow/reports/13-line-height.md) |
| 14 | GitHub 업로드 | [14](docs/ai-workflow/prompts/14-github-upload.md) | [14](docs/ai-workflow/reports/14-github-upload.md) |

## 검증 결과 요약 (12 · 13)

| 항목 | 결과 |
|---|---|
| Figma 대비 위치·크기 (390×844, 화면 10개 38곳, ±4px) | **PASS 38/38** |
| 폰트 · 컬러 토큰(15곳) · 이미지 64개 | PASS |
| 390 / 768 / 1024 / 1280 × 화면 11개 잘림·가로 스크롤·겹침 | PASS |
| 링크 · 입력 · 상태 (회원가입, 로그인, 알림 시간, 배경 사운드, 문의, 명상, 로그아웃) | PASS |
| 접근성 자동 점검 (이름·라벨·alt·중복 id) · 콘솔 오류 | PASS |
| 키보드 이동 | WARNING (일부만 확인) |
| 색 대비 | WARNING — Main 버튼 흰 글자 2.09:1, 카드 부제 4.30:1 (토큰 값, 디자인 결정 대기) |
| 빌드 · Lint · 타입 | N/A (빌드 도구 없음) |
| 스크린리더 · Safari/Firefox · 실제 기기 · 정속 10분 | NOT TESTED |

캡처: [Figma 원본](docs/ai-workflow/evidence/01-figma/) · [구현 04](docs/ai-workflow/evidence/04-browser/) · [검증 12](docs/ai-workflow/evidence/12-browser/) · 테스트 로그: [04 검증 로그](docs/ai-workflow/evidence/04-verification-log.md)

## 알려진 문제

- 색 대비 WCAG AA 미달 2곳 (위 표)
- 음량 슬라이더에 시안에 없는 손잡이가 있음
- Safari·Firefox, 실제 기기, 스크린리더는 확인하지 않음

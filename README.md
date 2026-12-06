# Wave To Meditate

잠들기 전, 호흡에 맞춰 파도 소리를 듣는 **명상 서비스의 UX/UI 포트폴리오 구현**입니다.
Figma 시안(페이지 `WFMv2`)의 홈 · 루틴 · 설정 세 화면을 디자인 토큰과 컴포넌트 계약을 지키는 웹(React + TypeScript)으로 만들고, 시안과 같은 해상도에서 비교 검증했습니다.

| 홈 | 루틴 | 설정 |
|---|---|---|
| ![홈](docs/ai-workflow/evidence/07_verification/visual/web_home_390x844.png) | ![루틴](docs/ai-workflow/evidence/07_verification/visual/web_routine_390x844.png) | ![설정](docs/ai-workflow/evidence/07_verification/visual/web_settings_390x844.png) |

> 배포 주소: https://wavyoffbeat.github.io/wavetomeditation/
>
> 현재 상태: **구현·1차 검증 완료.** 남은 항목(색 대비 보정, Ghost 버튼 폭 등)은 디자인 결정 대기입니다 → [검증 보고서](docs/ai-workflow/reports/07_verification.md)

## 주요 기능

- **화면 3개**: 홈(오늘의 명상) · 루틴(오늘 밤의 흐름) · 설정(알림 · 명상 환경 · 앱 정보)
- **화면 전환**: 하단 내비로 이동할 때 View Transitions로 부드럽게 넘어감 (240ms). "동작 줄이기" 설정을 따르고, 지원하지 않는 브라우저에서는 바로 바뀜
- **반응형**: 320 ~ 1920 폭, 짧은 높이·가로 모드에서 본문만 스크롤되고 하단 내비 고정. 600 이상은 앱 열(최대 430)을 가운데 배치
- **설정 스위치**: 명상 알림 · 호흡 가이드 · 햅틱 피드백 켜고 끄기 (화면을 옮겨도 유지)
- **접근성**: 키보드 이동, 스위치 `role="switch"`, 현재 탭 `aria-current`, 화면 이동 후 제목으로 포커스, 아직 없는 기능은 화면 읽기 프로그램에 "준비 중" 안내

## 실행 방법

필요한 것: **Node.js 22.22 이상** (`node -v`로 확인)

```bash
git clone https://github.com/wavyoffbeat/wavetomeditation.git
cd wavetomeditation
npm install
npm run dev        # → http://localhost:5173
```

배포용 결과 확인: `npm run build` → `npm run preview` (→ http://localhost:4173)

### GitHub Pages 배포

`main`에 Push하면 GitHub Actions(`.github/workflows/deploy-pages.yml`)가 테스트 → `npm run build:pages` → 배포를 자동으로 합니다.
- 처음 한 번: 저장소 **Settings → Pages → Source**를 **GitHub Actions**로 설정
- `build:pages`는 기준 경로를 `/wavetomeditation/`로 바꿔 빌드하고, 바로 연 하위 주소(`/routine` 등)도 열리도록 `404.html`을 만듭니다

| 주소 | 화면 |
|---|---|
| `/` | 홈 |
| `/routine` | 루틴 |
| `/settings` | 설정 |

## 명령

| 명령 | 하는 일 |
|---|---|
| `npm run dev` | 개발 서버 |
| `npm run build` | 타입 검사 → 계약 검사 → `dist/` 생성 |
| `npm run build:pages` | GitHub Pages용 빌드 (기준 경로 `/wavetomeditation/`, `404.html` 포함) |
| `npm run preview` | 빌드 결과 확인 |
| `npm run typecheck` | TypeScript 타입 검사 (WButton 반례가 실제로 막히는지 포함) |
| `npm run check` | 디자인 시스템 계약 검사 (원시 색·px, Atomic 직접 사용, 정의 없는 토큰, WButton 우회) |
| `npm run tokens` | Figma 변수(`tokens/figma-variables.json`) → `src/tokens/tokens.css` 생성, 이름 대응표 확인 |
| `npm test` | 단위·회귀 테스트 (Vitest, 20개) |

## 기술 스택

React 19 · TypeScript 7 · Vite 8 · React Router 8 · Vitest 5 · Noto Sans KR(@fontsource, 자체 호스팅)
선택 이유와 대안 비교는 [구현 계획](docs/ai-workflow/reports/04_implementation-plan.md)에 있습니다.

## 디자인 시스템

- **토큰**: Figma 변수 Atomic 26 · Semantic 27 · Layout 5 → CSS 변수. 화면과 컴포넌트는 Semantic 이름만 씀
  - `src/tokens/tokens.css` — Figma 변수에서 자동 생성 (직접 수정 금지)
  - `src/tokens/pending-tokens.css` — 토큰 계획에는 있지만 Figma에 아직 등록하지 않은 토큰
  - `tokens/figma-name-map.json` — Figma에서 다른 이름으로 쓰인 변수를 코드 이름으로 바꾸는 대응표
- **컴포넌트**: `WButton`(Figma Component Set과 1:1, 24 Variant), StatusPill, StateTile, Card, Timeline, Settings, Switch, BottomNav 등
- **디자인 시스템 문서**: [docs/design-system/](docs/design-system/index.md) — 디자인 규칙([DESIGN.md](docs/design-system/DESIGN.md)), [토큰 계획](docs/design-system/디자인시스템_토큰계획_v1.md), [WButton 계약](docs/design-system/WButton_계약.md)
- **디자인 리소스**: `src/assets/illustrations/` (Figma에서 내보낸 SVG: 숲 일러스트, Breath Mesh, 내비 곡선 2종, 로고, 카드 인물), Figma 원본 캡처는 `docs/ai-workflow/evidence/`

## 폴더 구조

```text
├── src/
│   ├── components/      공통 컴포넌트 (WButton, AppShell, BottomNav, Card, Switch …)
│   ├── screens/         Home · Routine · Settings
│   ├── state/           설정 스위치 상태 (React Context)
│   ├── tokens/          디자인 토큰 CSS
│   ├── styles/          CSS 계층 순서, 기본 스타일, 화면 전환
│   └── assets/          Figma에서 내보낸 SVG
├── tokens/              Figma 변수 원본 JSON, 이름 대응표
├── scripts/             토큰 생성, 계약 검사
├── tests/               단위 · 회귀 · 타입 테스트
├── docs/ai-workflow/    단계별 프롬프트 · 보고서 · 근거(스크린샷, 테스트 결과)
├── docs/design-system/  디자인 규칙 · 토큰 계획 · WButton 계약
└── WButton-code/wbutton/  WButton 원본 패키지 (앱의 토큰·WButton·스크립트 출처, 원본 보존)
```

## 작업 기록 (AI 협업 워크플로)

단계마다 **프롬프트 원문 → 보고서(결과 · 근거 · 미해결 · 승인 상태) → 근거 자료**를 같은 번호로 남겼습니다. 전체 목차: [docs/ai-workflow/README.md](docs/ai-workflow/README.md)

| 단계 | 내용 | 프롬프트 | 보고서 |
|---|---|---|---|
| 01 | 작업 공간 설정 | [01](docs/ai-workflow/prompts/01_workspace-setup.md) | [01](docs/ai-workflow/reports/01_workspace-setup.md) |
| 02 | Figma · 프로젝트 조사 | [02](docs/ai-workflow/prompts/02_research-figma-project.md) | [02](docs/ai-workflow/reports/02_research-figma-project.md) |
| 03 | 구현 전 결정 | [03](docs/ai-workflow/prompts/03_decisions.md) | [03](docs/ai-workflow/reports/03_decisions.md) |
| 04 | 구현 계획 | [04](docs/ai-workflow/prompts/04_implementation-plan.md) | [04](docs/ai-workflow/reports/04_implementation-plan.md) |
| 05 | 프로젝트 설정 | [05](docs/ai-workflow/prompts/05_project-setup.md) | [05](docs/ai-workflow/reports/05_project-setup.md) |
| 06 | 웹 구현 | [06](docs/ai-workflow/prompts/06_implementation.md) | [06](docs/ai-workflow/reports/06_implementation.md) |
| 07 | 구현 검증 | [07](docs/ai-workflow/prompts/07_verification.md) | [07](docs/ai-workflow/reports/07_verification.md) |
| 08 | GitHub 업로드 | [08](docs/ai-workflow/prompts/08_github-upload.md) | [08](docs/ai-workflow/reports/08_github-upload.md) |
| 09 | GitHub Pages 흰 화면 수정 | [09](docs/ai-workflow/prompts/09_pages-blank-fix.md) | [09](docs/ai-workflow/reports/09_pages-blank-fix.md) |

## 검증 결과 요약 (07)

Figma 원본과 같은 해상도(390 × 844)에서 비교하고, 기기 11종(모바일 · 태블릿 · PC)과 자동 검사를 수행했습니다.

| 항목 | 결과 |
|---|---|
| 위치 · 크기 (68항목) | PASS 65 · WARNING 3 · FAIL 0 |
| 글꼴 22 · 색 38 · 모양 12 | 전부 PASS |
| 기기 11종 × 3화면 잘림 · 링크 · 입력 · 상태 | PASS |
| 빌드 · 타입 · 계약 검사 · 단위/회귀 테스트 | PASS |
| 접근성 자동 검사 (axe-core) | 색 대비 18곳 FAIL (토큰 결정 대기), 그 밖 위반 0 |
| Lint · Firefox/Safari · 실제 기기 | NOT TESTED |

Figma · 웹 · 차이 비교 이미지: [docs/ai-workflow/evidence/07_verification/visual/](docs/ai-workflow/evidence/07_verification/visual/)

## 알려진 문제 (결정 대기)

- 색 대비 WCAG AA 미달: 청록 버튼의 흰 글자 2.09 : 1, 보라 라벨 3.99 : 1, 보조문구 4.29 : 1, "예정" 글자 2.91 : 1
- Ghost 버튼 폭: WButton 계약(테두리 자리 유지)과 Figma(2px 좁음)가 다름
- 포커스 표시는 브라우저 기본 외곽선, 스위치·작은 버튼의 터치 영역 44 미만

## 참고

- 시안: Figma `WFMv2` 페이지 (홈 `Main_v2` · 루틴 `Page1_v2` · 설정 `Settings_v2` · `WButton`)
- `src/assets`와 `docs/ai-workflow/evidence`의 SVG · PNG 일부에는 파일 전달 과정에서 붙은 출처 표시 메타데이터(C2PA)가 들어 있습니다. 화면 표시에는 영향이 없습니다.

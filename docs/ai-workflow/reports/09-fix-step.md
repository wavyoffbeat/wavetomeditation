# 09 · 보고 — 수정 단계 (진행 중 멈춤)

- 프롬프트: [../prompts/09-fix-step.md](../prompts/09-fix-step.md)
- 단계 유형: 구현
- 상태: **⏸ 멈춤.** 작업 중에 새 지시([10](../prompts/10-implementation-plan.md) "사용자 승인 전에는 구현 코드를 생성하거나 수정하지 마")가 와서 코드 수정을 멈췄다. 이후 구현은 [10 계획](10-implementation-plan.md)이 승인되면 재개한다.

---

## 1. 끝난 항목

| 항목 | 변경 | 파일 | 측정 (390×844, Chromium) |
|---|---|---|---|
| U-2 | 서버 스크립트를 프로젝트 안 `tools/serve.ps1`로 옮김. 루트는 스크립트 위치 기준으로 계산하고, `launch.json`은 상대 경로 `tools/serve.ps1`만 씀. woff2 MIME 추가, 요청 오류 시 500 | `tools/serve.ps1`(새 파일), `.claude/launch.json` | 서버 재시작 후 정상 응답 |
| U-6 | Noto Sans KR woff2를 Google Fonts에서 받아 프로젝트에 포함. Google `<link>` 3줄 삭제, `css/fonts.css` 연결. OFL 라이선스 전문 함께 저장 | `assets/fonts/noto-sans-kr/`(새 폴더), `css/fonts.css`(새 파일), `index.html` | Google 요청 0건, 로컬 조각 10개 로드 (홈 화면 기준) |
| U-5 | Pill 높이 고정 30px. 홈 카드 제목·부제 간격 6→3px | `css/components.css`, `css/screens.css` | Pill **30px**, 홈 카드 **104px** (시안과 같음) |
| R-1 | Outlined 테두리 `Border/Neutral/Primary`, Disabled 테두리 `Border/Neutral/Secondary` | `css/components.css` | 기본 `#C2CDDD`, Disabled `#D5DEE6` |

### 폰트 실측 (U-6)

- Google CSS에는 `@font-face` 372개(굵기 3 × 글자 범위 124)가 있지만, 세 굵기가 **같은 가변 글꼴 파일**을 가리킨다. 처음 받았을 때 굵기별 파일 해시가 같았다.
- 그래서 조각 124개를 한 벌만 두고 `font-weight: 400 700` 범위로 선언했다.
- **파일 124개, 합계 3,507,740바이트(약 3.35MB)**. `css/fonts.css` 84,533바이트. 페이지는 화면에 쓰인 글자의 조각만 받는다.
- 08 보고의 추정("굵기당 수 MB, 총 수백 개")보다 훨씬 작다.

## 2. 하다 만 항목 — 명상 진행 화면 (U-3)

| 파일 | 상태 |
|---|---|
| `index.html` | `data-screen="meditate"` 섹션 추가함 (헤더, Pill, 제목, 호흡 원, 타이머, 버튼 2개) |
| `css/screens.css` | 모바일 스타일과 집중 모드 탭 숨김 추가함 |
| `js/app.js` | **아직 안 함.** 라우트, 세션 타이머, 호흡 단계, 햅틱, 움직임 줄이기, 완료 처리 |
| `css/responsive.css` | **아직 안 함.** PC 장면 배치 |

- 지금 상태: 라우트가 없어 섹션이 항상 숨겨져 있다(`display: none` 확인). 홈·루틴 버튼은 이전처럼 토스트만 띄운다. **화면에 보이는 변화와 오류는 없다**(콘솔 오류 0건).

## 근거

- 측정은 미리보기(localhost:5173)에서 `getBoundingClientRect`, `getComputedStyle`, Resource Timing으로 확인했다.
- 시안 수치: [06 보고](06-approval-open-items.md) U-5 (Pill 30px, 카드 104px).

## 미해결 사항

- 명상 진행 화면의 남은 구현 (JS, PC CSS) — [10 계획](10-implementation-plan.md)에 포함.
- 전체 회귀 확인(768/1024/1280 캡처)은 아직 안 함 — 최종 검증에서.
- 프로젝트 밖 임시 폴더에 남은 예전 서버 스크립트와 폰트 다운로드 스크립트는 프로젝트에 포함되지 않음.

## 승인 상태

- ⏸ **멈춤** — 10 계획 승인 후 재개. 끝난 4개 항목을 유지할지도 10에서 함께 확인한다.
- ▶ 이어서 [11](11-web-implementation.md)에서 명상 화면을 마무리했고, [12](12-verification.md)에서 검증했다. U-5의 간격 조정(6→3px)은 12의 L-1이 승인되면 되돌린다.

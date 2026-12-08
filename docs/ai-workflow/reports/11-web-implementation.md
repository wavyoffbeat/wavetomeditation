# 11 · 보고 — 실제 웹 구현 (명상 진행 화면 마무리)

- 프롬프트: [../prompts/11-web-implementation.md](../prompts/11-web-implementation.md)
- 단계 유형: 구현
- 근거 문서: [08 구성안](08-meditation-screen-proposal.md)(승인), [10 계획](10-implementation-plan.md)
- 새 의존성 0개 · 디자인 변경 0건 · 범위 변경 0건

## 1. 확인한 것 (사용자 작업 보존)

- 기존 화면 10개와 [WORKLOG.md](../../../WORKLOG.md), 01–10 기록은 그대로 두었다.
- 09에서 끝낸 U-2·U-5·U-6·R-1 변경을 유지했다.

## 2. 구현 순서와 변경 파일

| 순서 | 층 | 파일 | 내용 |
|---|---|---|---|
| 1 | 디자인 토큰 | `css/tokens.css` | 변경 없음. 새 화면도 기존 Semantic 토큰만 사용 |
| 2 | 공통 컴포넌트 | `css/screens.css` | 호흡 원 `.breath`(면 Surface/Glass, 선 Border/Glass, 빛 Status/Active), 타이머 `.med-timer`. Pill·WButton·Scene은 재사용 |
| 3 | 레이아웃 | `css/screens.css`, `css/responsive.css` | 내용 열 최대 480px 가운데 정렬(모든 구간). PC ≥1024: `focus` 셸에서 `.main` 폭 제한 해제, 숲을 화면 아래에 전체 폭으로. 집중 모드에서 탭바 숨김 |
| 4 | 페이지 · 기능 | `index.html`, `js/app.js` | `#/meditate` 섹션. 라우트·`focus` 셸, 홈 `명상 시작하기`·루틴 `숨결 명상 이어하기` 진입, 10분 타이머, 일시정지/다시 시작, 끝내기·완료 후 들어온 화면으로 복귀 + 토스트, 호흡 4초/6초, 메시 연동(`--breath`), 햅틱, 호흡 가이드 끔, 움직임 줄이기, 라우트 이탈 시 세션 정지 |

`git`이 없는 폴더라 diff 대신 파일 목록으로 기록한다. 09–11에서 바뀐 파일 전체:
`index.html`, `css/fonts.css`(새), `css/components.css`, `css/screens.css`, `css/responsive.css`, `js/app.js`, `assets/fonts/noto-sans-kr/`(새, 125개), `tools/serve.ps1`(새), `.claude/launch.json`.

## 3. 임의로 정한 것 (08 구성안에 없던 세부)

| 항목 | 결정 |
|---|---|
| 이어하기 문구 | 제목만 "숨결 명상 이어하기". 시간은 새로 10분 (이전 진행 기록 없음) |
| 일찍 끝냈을 때 토스트 | 1분 이상: "명상을 끝냈어요 · N분 함께했어요." / 1분 미만: "명상을 끝냈어요." |
| 일시정지 중 Pill | "일시정지 · {사운드}" |
| 호흡 원 크기 | 168px, 0.72배 ↔ 1배. 가운데 빛 56px |
| 움직임 줄이기 | 원·메시를 들이쉰 크기(1배)로 고정, 문구만 바뀜 |
| 주소로 바로 진입 | 로그인 상태면 홈, 아니면 시작 화면으로 돌아감 |

## 4. 실행 · 기본 테스트

- 실행 주소: **http://localhost:5173/** (명상 화면 직접: http://localhost:5173/#/meditate)
- 실행 방법: `.claude/launch.json`의 `static` 또는 `powershell -NoProfile -ExecutionPolicy Bypass -File tools/serve.ps1`

| 검사 (390×844, 시간은 `performance.now` 가속으로 확인) | 결과 |
|---|---|
| 홈 `명상 시작하기` → `#/meditate`, 셸 `focus`, 탭바 숨김 | ✅ |
| 일시정지: 버튼 "다시 시작", Pill "일시정지 · 잔잔한 파도", 60초가 지나도 시계 멈춤 | ✅ |
| 다시 시작 후 2분 경과: "07 : 44", "10분 명상 · 2/10분" | ✅ |
| 명상 끝내기 → `#/home`, "명상을 끝냈어요 · 2분 함께했어요." | ✅ |
| 루틴 `숨결 명상 이어하기` → 제목 "숨결 명상 이어하기", 10분 경과 → `#/routine`, "오늘의 명상을 마쳤어요." | ✅ |
| 호흡 값 0s 0.016 · 2s 0.670 · 4s 0.978(→내쉬어요) · 7s 0.323 · 10s 들이쉬어요, 원 scale 0.72–0.99 | ✅ |
| 햅틱 켬: 단계 전환 2회에 `vibrate` 2회 (첫 표시는 진동 없음) | ✅ (stub로 확인) |
| 호흡 가이드 끔: 원 `display:none`, 타이머·버튼이 아래(820px)에 붙음 | ✅ |
| 움직임 줄이기: 미리보기 창이 실제로 `reduce` 상태 → `--breath` 1로 고정 | ✅ |
| 768 · 1280 캡처: 잘림 없음, PC는 숲 전체 폭 + 가운데 열 | ✅ (육안, 수치는 12에서) |
| 콘솔 오류 | 0건 |
| 테스트 후 설정값 원래대로 복구 (`breathGuide: true`, `haptic: false`) | ✅ |

## 미완료 사항

- 최종 비교 검증(Figma 대비, 4구간, 접근성)은 [12](12-verification.md)에서.
- 실제 기기 진동, Safari·Firefox, 스크린리더는 확인 못 함 (U-1).
- 배경 사운드 재생 없음 (08 결정).

## 승인 상태

- ⏳ **검토 대기** — 12 검증 결과와 함께 확인. 12에서 인증 화면 하단 여백(24→48px)을 추가로 고쳤다(`css/screens.css`).

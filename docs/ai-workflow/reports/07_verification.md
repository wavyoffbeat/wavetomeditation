# 07 구현 검증 — 보고서

- 단계 번호: 07
- 단계 성격: 검증 (구현 오류 수정 포함, 결정 변경 없음)
- 작성 시각: 2026-12-06 (KST)
- 프롬프트 원문: [../prompts/07_verification.md](../prompts/07_verification.md)
- 검증 대상: PC 폴더의 파일 그대로 만든 빌드 (`npm run build` → `vite preview`), Figma `WFMv2` (18:27에 다시 받은 원본, 02 단계 캡처와 픽셀 단위로 같음)
- 실행 환경: Claude 작업 공간, Chrome(헤드리스). 다른 브라우저와 실제 기기는 쓸 수 없었음

## 결과

### 판정 기준

| 판정 | 뜻 |
|---|---|
| PASS | 기준을 만족함을 직접 확인 |
| FAIL | 기준을 만족하지 못함 |
| WARNING | 기준은 넘지 않지만 차이·위험이 남아 있음, 또는 결정이 필요한 차이 |
| NOT TESTED | 확인하지 못함 (도구·환경 없음, 또는 승인 필요) |
| N/A | 이 프로젝트 범위에 해당 없음 |

- 위치·크기: Figma 좌표와 차이 1px 이하 PASS, 2px 이하 WARNING, 2px 초과 FAIL. 글자 길이로 폭이 정해지는 요소(상태 필)는 폭 차이 2% 이내를 WARNING.
- 글자 상자: 가로는 실제 글자, 세로는 줄 상자(Figma 글자 상자와 같은 기준)로 잼.
- 색·글꼴·모양: 계산된 값이 Figma 변수·스타일과 정확히 같아야 PASS.
- 픽셀 비교: 같은 해상도(390 × 844, 1배율)에서 채널 차이 40 초과 픽셀 비율과 평균 차이를 기록. 완전히 같지 않으면 PASS로 하지 않음.

### 요약

| 영역 | PASS | WARNING | FAIL | NOT TESTED | N/A |
|---|---|---|---|---|---|
| 1. 동일 해상도 픽셀 비교 | 0 | 4 | 0 | 0 | 0 |
| 2. 속성 (위치·크기·간격·폰트·컬러·모양·이미지·컴포넌트) | 6 | 3 | 1 | 0 | 0 |
| 3. 기기별 (잘림·링크·입력·상태) | 4 | 3 | 0 | 3 | 3 |
| 4. 자동 검사 (빌드·Lint·타입·접근성·회귀) | 10 | 0 | 1 | 2 | 0 |
| 5. 승인된 요구사항 대비 | 14 | 3 | 3 | 0 | 0 |

### 이번 단계에서 고친 오류 (결정 변경 없음, 수정 후 재검증 완료)

| # | 오류 | 원인 | 수정 | 재검증 |
|---|---|---|---|---|
| X1 | 상태 필·타일의 유리 흐림(배경 흐림 10)이 빌드에서 사라짐 | CSS 압축기가 `-webkit-backdrop-filter`만 남기고 표준 `backdrop-filter`를 지웠고, Chrome은 접두어 속성을 쓰지 않음 | 접두어 줄 삭제 (Safari 18 이상은 표준 속성 지원) | 계산값 `blur(5px)` 확인, 회귀 테스트 추가 |
| X2 | 글자 줄높이가 시안보다 0.4px 커서 설정 화면 아래쪽 요소가 1.4px씩 밀림 | 06에서 줄높이를 1.2배로 둠 (12px → 14.4) | 줄높이를 시안 글자 상자 높이 그대로(31/18/14/13px) | 설정 위치 17항목 전부 PASS |
| X3 | 루틴 단계 시각("밤 10시")이 2.8px 아래 | 세로 가운데 정렬로 둠. 시안은 아이콘 원 위쪽 + 10 | 위쪽 정렬 + `--layout-timeline-time-top` | PASS |
| X4 | 루틴·설정 내비 배경의 별 점 위치가 시안과 다름 | 홈 화면 내비 배경을 세 화면에 같이 씀 | 루틴·설정용 배경(2056:1197 = 2058:97) 추가, 탭에 따라 바꿔 씀 | 내비 영역 픽셀 차이 0.18% → 0.02% |

검증 스크립트 자체의 오류(내비 아이콘 선택자가 다른 요소를 집음, 글자 상자를 글리프 높이로 잼, `color(srgb …)` 표기 비교)도 고친 뒤 다시 돌렸습니다. 제품 코드와는 관계없습니다.

### 1. 동일 해상도 비교 (390 × 844, 1배율)

| # | 항목 | 판정 | 근거 |
|---|---|---|---|
| 1-1 | 홈 | WARNING | 차이 40 초과 2.08%, 평균 4.34. 차이는 글자 가장자리(래스터화)에 몰려 있고 배치·색 차이는 없음 |
| 1-2 | 루틴 | WARNING | 2.98%, 평균 5.78. 큰 글자(26px 인사말) 가장자리와 Breath Mesh 빛 번짐 |
| 1-3 | 설정 | WARNING | 1.34%, 평균 2.09. 글자 가장자리, 스위치 테두리 |
| 1-4 | WButton 세트 24종 | WARNING | 0.99%, 평균 1.34. Ghost 폭 차이(2-6) 포함 |

이미지: [홈](../evidence/07_verification/visual/compare_home_figma_web_diff.png) · [루틴](../evidence/07_verification/visual/compare_routine_figma_web_diff.png) · [설정](../evidence/07_verification/visual/compare_settings_figma_web_diff.png) · [WButton](../evidence/07_verification/visual/compare_wbutton_set_figma_web_diff.png) (왼쪽 Figma · 가운데 웹 · 오른쪽 차이)

### 2. 속성 대조 (390 × 844)

| # | 항목 | 판정 | 근거 |
|---|---|---|---|
| 2-1 | 위치·크기·간격 | WARNING | 68항목: PASS 65 · WARNING 3 · FAIL 0. WARNING: 상태 필 폭 홈 +1.1(0.6%) · 루틴 +2.4(1.4%) — 글자 폭이 Figma보다 약 1% 넓게 그려짐 / 루틴 "+" 아이콘 세로 −2.0 (아래 2-8) |
| 2-2 | 글꼴 (글꼴·크기·굵기) | PASS | 22항목 전부 일치. Noto Sans KR 400 · 500 · 700 로드 확인 |
| 2-3 | 줄높이 | PASS | 31/18/14/13px (X2 수정 후) |
| 2-4 | 색 | PASS | 38항목 전부 Figma 변수 값과 일치 (대응표로 바꾼 `border-neutral-strong` 포함) |
| 2-5 | 모양 (모서리·그림자·그라데이션·흐림) | PASS | 12항목 일치 (X1 수정 후) |
| 2-6 | 이미지 | PASS | 일러스트 6종이 모두 로컬 파일로 불러와지고 표시 크기 일치(숲 390×480, Mesh 390×124, 내비 390×150, 로고 28×33, 인물 30×35). 외부 주소(figma.com 등) 참조 0건. 내용 일치는 1번 픽셀 비교로 확인 |
| 2-7 | 컴포넌트 사용 | PASS | CTA = WButton Main/Large/CardBottom, "+ 추가" = WButton Ghost/Small, 예전 `Button/Primary-CardBottom` 0개, 스위치 3개 `role="switch"`, 계약 검사 통과 |
| 2-8 | "+ 추가" 아이콘 위치 | WARNING | 세로 −2.0px. 시안은 "+"와 "추가"를 따로 놓았고 "+" 그림이 14×14 상자의 위쪽에 그려져 있음. WButton은 아이콘 상자를 가운데 정렬하므로 2px 높게 보임 → **결정 필요** |
| 2-9 | WButton 크기 vs Figma 세트 | WARNING | 24종 중 20종 PASS. Ghost는 Figma보다 2px 넓음(Large 137 vs 135, Small 99.6 vs 97). WButton 계약은 "모든 종류에 1px 테두리 자리"를, Figma는 Ghost 테두리 없음을 택해 서로 다름 → **결정 필요** |
| 2-10 | Ghost Small 폭 | FAIL | 기준(2px) 초과 2.6px. 원인은 2-9와 같음 (계약 vs Figma). 결정 전이라 고치지 않음 |

### 3. 기기별 테스트 (Chrome 엔진)

기기 11종 × 3화면: 모바일 360×740 · 375×667 · 390×844 · 430×932 · 320×568 (터치), 태블릿 768×1024 · 1024×768 · 1024×1366 (터치), PC 1280×800 · 1440×900 · 1920×1080

| # | 항목 | 판정 | 근거 |
|---|---|---|---|
| 3-1 | 잘림·가로 넘침·겹침·내비 가림 | PASS | 33경우 모두 0건. 600 이상은 앱 열 430 가운데 |
| 3-2 | 말줄임 | WARNING | 320×568에서 루틴 단계 보조문구 2개가 "…"로 줄어듦 (03 초안 규칙대로지만 내용이 잘림) |
| 3-3 | 링크 | PASS | 11기기: 내비 3개 `href` 맞음, 이동 · `aria-current` · 문서 제목 · 제목(h1) 일치, 뒤로/앞으로, `/routine` 새로고침, 없는 주소 → 홈 |
| 3-4 | 입력 | PASS | 스위치 3개 탭/클릭 전환 · 키보드 Enter·Space 전환 · 화면 이동 후 유지, 버튼 4종(설정 행 · 종 · 추가 · CTA) 누르면 "준비 중" 안내 |
| 3-5 | 상태 표시 | PASS | 활성 탭만 점·라벨·청록 아이콘, 스위치 On/Off 색과 손잡이 위치, 키보드 포커스 11곳 모두 표시됨, 포인터 커서 |
| 3-6 | 포커스 표시 디자인 | WARNING | 보이긴 하지만 브라우저 기본 외곽선. 디자인된 포커스 스타일 없음 (계약 7장 2번) |
| 3-7 | 터치 영역 | WARNING | 모두 24×24 이상(WCAG 2.5.8 PASS). 44 미만: 스위치(60×28), "+ 추가"(69×32) |
| 3-8 | 마우스 올림(hover) 상태 | N/A | 시안에 정의 없음 |
| 3-9 | 글자 입력 칸 | N/A | 범위 화면에 입력 칸 없음 |
| 3-10 | 화면 안 비활성(Disabled) 상태 | N/A | 화면에 쓰이지 않음 (WButton 세트 비교에서 비활성 12종 확인) |
| 3-11 | Firefox · Safari(WebKit) | NOT TESTED | 작업 공간에 브라우저 없음 (Playwright Firefox·WebKit 미설치, 내려받기 불가) |
| 3-12 | 실제 기기 (iPhone 안전 영역, Android) | NOT TESTED | 실제 기기 없음 |
| 3-13 | 사용자 PC에서 실행 | NOT TESTED | PC에서 명령을 실행할 수 없음 (파일만 쓸 수 있음) |

### 4. 자동 검사

| # | 항목 | 판정 | 근거 |
|---|---|---|---|
| 4-1 | 빌드 `npm run build` | PASS | 타입 검사 → 계약 검사 → 빌드 성공 |
| 4-2 | Lint | NOT TESTED | 프로젝트에 Lint 설정·명령이 없음. ESLint 추가는 새 의존성이라 승인 필요 |
| 4-3 | 타입 `npm run typecheck` | PASS | 오류 0, WButton 반례 6개 막힘 확인 |
| 4-4 | 계약 검사 `npm run check` | PASS | 원시 색·px 0, Atomic 직접 사용 0, 정의 없는 토큰 0 |
| 4-5 | 토큰 `npm run tokens` | PASS | 다시 만든 `tokens.css`가 저장본과 같음, 대응표 확인 4건 · 미확정 1건 |
| 4-6 | 단위·회귀 테스트 `npm test` | PASS | 4파일 20개 통과 (이번에 회귀 테스트 4개 추가) |
| 4-7 | 접근성 자동 검사 (axe-core, WCAG 2.2 AA + best-practice, 390·1280) | FAIL | `color-contrast` 위반(serious, WCAG 1.4.3) 홈 4 · 루틴 7 · 설정 7곳. 그 밖의 규칙 위반 0. 보라 라벨 3.99, 보조문구 4.29, Main 버튼 흰 글자 2.09, 청록 글자 2.09, "예정" 글자 2.91 |
| 4-8 | 접근성: 자동 판단 불가 항목 | PASS | 그라데이션·흐림 배경 위 글자 20개를 실제 배경 색으로 계산: 최저 5.55(타일 라벨, 흰색 65%) ≥ 4.5 |
| 4-9 | 키보드 · 화면 읽기 | PASS | 탭 순서가 화면 순서와 같음, 스위치 이름·상태, 내비 `aria-current`, 이동 후 제목 포커스 |
| 4-10 | 동작 줄이기 · 전환 미지원 브라우저 · 글자 200% | PASS | 120ms 투명도만 / 바로 이동 / 195px에서 가로 넘침 없음 |
| 4-11 | 기능 회귀 (06 대비) | PASS | 06 상호작용 테스트 10항목 결과 동일 |
| 4-12 | 화면 회귀 (06 캡처 대비) | PASS | 바뀐 곳은 X1–X4 수정 위치뿐 (홈: 상태 필 / 루틴: 필·타일·시각·내비 / 설정: 그룹 위치·내비) |
| 4-13 | 화면·접근성 자동 테스트를 프로젝트 명령으로 | NOT TESTED | 계획의 `npm run e2e`(Playwright + axe-core)는 새 의존성이라 프로젝트에 없음. 이번 검사는 작업 공간에서만 실행 |

### 5. 승인된 요구사항 대비

| # | 요구사항 | 판정 | 근거 |
|---|---|---|---|
| 5-1 | 03 D1 이 폴더에서 구현 | PASS | `src/` 등 프로젝트 폴더에 구현, `WButton-code/` 원본 보존(수정 시각 17:47 그대로) |
| 5-2 | 03 D2 이름 대응표 | WARNING | 5건 중 4건 연결, `spacing-scale-10` 미확정 |
| 5-3 | 03 D3 반응형 규칙 | PASS | 3번 표. (수치는 03 초안 값, 확정 승인 대기) |
| 5-4 | 03 D4 화면 이동 전환만 | PASS | 240ms 전환, 다른 애니메이션 없음 |
| 5-5 | 03 D5 대비를 토큰으로 해결 | FAIL | 미적용. A안/B안 선택 승인 대기 |
| 5-6 | 04 V-T1 타입 | PASS | 4-3 |
| 5-7 | 04 V-T2 계약 검사 | PASS | 4-4 |
| 5-8 | 04 V-T3 토큰 | PASS | 4-5 |
| 5-9 | 04 V-V1 시각 일치 | WARNING | 1번 · 2번 |
| 5-10 | 04 V-V2 WButton vs Figma 세트 | FAIL | 2-10 (Ghost 폭). 데모 페이지는 프로젝트에 없고 작업 공간 확인 페이지로 비교 |
| 5-11 | 04 V-R1 너비 · V-R2 높이 · V-R3 글자 확대 | PASS | 3-1, 4-10 |
| 5-12 | 04 V-A1 대비 | FAIL | 4-7 |
| 5-13 | 04 V-A2 키보드 | PASS | 3-5, 4-9 |
| 5-14 | 04 V-A3 화면 읽기 | PASS | 4-9 |
| 5-15 | 04 V-M1 전환 · V-M2 동작 줄이기 · V-M3 미지원 | PASS | 4-10, 06 기록 |
| 5-16 | 04 V-P1 크기 | PASS | 첫 화면 JS 105 KB + CSS 84 KB + SVG 17 KB = 206 KB (압축) ≤ 300 KB, 글꼴 파일 제외 |
| 5-17 | 04 V-S1 비밀키·개인정보 | PASS | 코드·문서 검색 0건 |
| 5-18 | 04 V-G1 원격 저장소 없음 | PASS | Git 미생성, 업로드·배포 없음 |
| 5-19 | DESIGN.md: 색은 Semantic만 | PASS | 계약 검사 |
| 5-20 | DESIGN.md: 버튼은 WButton, Main은 화면당 1개 | WARNING | 지켜짐. 단 "+ 추가" 아이콘 2px(2-8) |

### 수정한 파일

| 구분 | 파일 |
|---|---|
| 수정 | `src/components/StatusPill/StatusPill.css`, `src/components/StateTile/StateTile.css` (X1) · `src/tokens/pending-tokens.css` (X2, X3 토큰) · `src/components/TimelineItem/TimelineItem.css` (X3) · `src/components/BottomNav/BottomNav.tsx` (X4) · `README.md` (상태 줄) |
| 새로 | `src/assets/illustrations/nav-curve-alt.svg` (X4), `tests/regression.test.ts` |
| 수정 없음 | `WButton-code/` 전체, WButton 컴포넌트, Figma |

## 근거

- 검증 결과 원자료: `evidence/07_verification/data/` — `visual.json`(속성 대조 전체), `devices.json`(기기별), `a11y.json`(axe), `a11y_incomplete.json`(배경 계산), `interaction_regression.json`
- 비교 이미지: [visual/](../evidence/07_verification/visual/) — Figma 원본 4장, 웹 캡처 4장, Figma·웹·차이 3단 비교 4장
- 기기별 캡처: [devices_sheet.png](../evidence/07_verification/devices/devices_sheet.png)
- 검증 스크립트(다시 돌리기용, 프로젝트에는 넣지 않음): `evidence/07_verification/scripts/` — Python Playwright, axe-core 필요
- 자세한 수치: [07 검증 기록](../evidence/07_verification.md)

## 미해결 사항

### 결정 변경이라 승인이 필요한 것 (고치지 않음)

1. **대비 보정 (FAIL 4-7, 5-5, 5-12):** 03의 A안 또는 B안(권장) 선택 + "예정" 글자 색. 토큰 변경이라 Figma → 문서 → 코드 순서로 반영
2. **Ghost 버튼 폭 (FAIL 2-10, 5-10):** WButton 계약(테두리 자리 유지)과 Figma(Ghost 테두리 없음, 2px 좁음) 중 어느 쪽에 맞출지
3. **"+ 추가" 아이콘 2px (WARNING 2-8):** 그대로 / plus 아이콘 그림을 상자 가운데로 옮김(자산 수정) / 시안처럼 버튼 밖에 따로 놓기
4. **포커스 표시 스타일 (WARNING 3-6)**, **터치 영역 44 (WARNING 3-7)**, **320 폭 말줄임 (WARNING 3-2)**
5. **Lint 추가 (NOT TESTED 4-2)**, **화면·접근성 테스트를 프로젝트 명령으로 (NOT TESTED 4-13)** — 둘 다 새 의존성

### 확인하지 못한 것

6. Firefox · Safari, 실제 기기, 사용자 PC 실행 (NOT TESTED 3-11 ~ 3-13)

### 이전 단계에서 이어진 것

7. `spacing-scale-10` 대응 이름, 임시 이름 토큰 확정, 03 반응형·전환 수치 확정, 스위치 값 저장 방식, 01 · 02 · 03 · 05 · 06 승인 표시

## 승인 상태

- 상태: **승인 대기**
- 승인자: (사용자)
- 승인 일시: —
- 비고: 이번 수정(X1–X4)은 시안과 다르게 만든 오류를 고친 것이며 결정은 바꾸지 않았습니다. GitHub 업로드·배포 없음.

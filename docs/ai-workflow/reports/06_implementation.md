# 06 웹 구현 — 보고서

- 단계 번호: 06 (구현 계획 04의 2단계 자산 · 3단계 토큰 · 4단계 WButton · 5단계 공통 컴포넌트 · 7단계 화면 · 8단계 라우팅·전환·상태 · 9단계 반응형)
- 단계 성격: 구현
- 작성 시각: 2026-12-06 (KST)
- 프롬프트 원문: [../prompts/06_implementation.md](../prompts/06_implementation.md)

## 결과

### 요약

- 홈 · 루틴 · 설정 3화면을 Figma 시안과 같은 배치(390 × 844에서 차이 ±1px)로 구현했습니다.
- 하단 내비로 화면을 옮길 때 부드러운 전환 애니메이션(240ms)이 동작하고, "동작 줄이기" 설정을 따릅니다.
- 320 ~ 1280 너비, 짧은 높이, 가로 모드, 글자 200% 확대에서 가로 넘침·잘림·내비 가림이 없습니다.
- 설정 스위치 3개가 켜고 꺼지며, 화면을 옮겨도 값이 유지됩니다.
- 디자인 변경(대비 보정)은 승인 전이라 적용하지 않았습니다. 그래서 색 대비 문제는 그대로 남아 있습니다.

### 실행 주소

PC 프로젝트 폴더에서:

```bash
npm install
npm run dev
```

→ **http://localhost:5173** (루틴 `/routine`, 설정 `/settings`)

배포용 결과 확인: `npm run build` → `npm run preview` → http://localhost:4173

Node.js 22.22 이상이 필요합니다. 이 단계의 실행·테스트는 Claude 작업 공간에서 했고, PC에서는 아직 실행해 보지 않았습니다.

### 구현 순서와 내용

| 순서 | 내용 |
|---|---|
| 1. 토큰 | `WButton-code/wbutton/`의 Figma 변수 JSON(Atomic 26 · Semantic 27 · Layout 5)과 생성 스크립트를 복사. 미등록 토큰 파일에 토큰 계획 v1의 화면용 간격·모서리·크기·글꼴·그림자·그라데이션을 추가. 이름 대응표(`tokens/figma-name-map.json`) 작성 |
| 2. 공통 컴포넌트 | WButton(원본 복사, 코드 변경 없음), Icon 8종, StatusPill, StateTile, Card(+ FeaturedSession, FigureBadge), Timeline, SettingsGroup·Row, Switch, Announcer(준비 중 안내) |
| 3. 레이아웃 | AppShell(배경 그라데이션 · 숲 일러스트 · Breath Mesh · Fade 고정층, 최대 430 앱 열), AppHeader, BottomNav(곡선 배경 · 3탭 · 활성 점) |
| 4. 페이지 | HomeScreen, RoutineScreen, SettingsScreen. 홈·루틴 하단 버튼은 예전 `Button/Primary-CardBottom` 대신 **WButton Main CardBottom**, 루틴 "+ 추가"는 **WButton Ghost Small** (DESIGN.md 규칙) |
| 5. 기능·인터랙션 | React Router 주소 3개, View Transitions 전환, 전환 후 제목 포커스, 문서 제목 변경, 설정 상태(Context), 동작 없는 버튼의 준비 중 안내 |
| 6. 반응형 | 03 초안 규칙: 너비 XS(<360) 여백 16 · 최대 430 앱 열 · 600 이상 가운데 정렬, 높이 짧으면 본문 스크롤 · 내비 고정, 안전 영역 |

### 변경 파일

기준: 05 단계 끝에 PC에 쓴 파일. `WButton-code/` 안의 파일은 하나도 고치지 않았습니다.

| 구분 | 파일 |
|---|---|
| 수정 (7) | `package.json`(명령 `tokens`·`check` 추가, `build`에 계약 검사 포함, React Router 추가), `package-lock.json`, `vite.config.ts`(타입 전용 테스트 제외), `README.md`, `src/App.tsx`(라우터), `src/main.tsx`(토큰·전환 CSS 불러오기) · `src/styles/layers.css`(설명만) |
| 새로 (토큰·스크립트 6) | `tokens/figma-variables.json`*, `tokens/figma-name-map.json`, `scripts/build-tokens.mjs`*, `scripts/check-contract.mjs`*, `src/tokens/tokens.css`*, `src/tokens/pending-tokens.css`* |
| 새로 (컴포넌트 32) | `src/components/WButton/`* 4개, `Icon/` 2, `Announcer/` 3, `StatusPill/` 2, `StateTile/` 2, `Card/` 2, `TimelineItem/` 2, `Settings/` 2, `Switch/` 2, `AppShell/` 2, `AppHeader/` 2, `BottomNav/` 2, `src/index.ts`, `src/routes.ts`, `src/vite-env.d.ts`, `src/state/SettingsContext.tsx` |
| 새로 (화면·스타일 8) | `src/screens/` Home·Routine·Settings 각 2개, `src/screens/useScreenFocus.ts`, `src/styles/transitions.css` |
| 새로 (자산 5) | `src/assets/illustrations/` night-forest · breath-mesh · nav-curve · logo-figure · card-figure `.svg` |
| 새로 (테스트 3) | `tests/tokens.test.ts`, `tests/app-logic.test.ts`, `tests/types.test.tsx`* |

`*` 표시: `WButton-code/wbutton/`에서 복사. 복사 뒤 바꾼 것은 아래 "원본과 달라진 점"에 적었습니다.

### 원본(WButton-code)과 달라진 점

| 파일 | 바꾼 점 | 이유 |
|---|---|---|
| `scripts/build-tokens.mjs` | 경로를 `fileURLToPath`로 읽음, 이름 대응표 대상 확인 추가 | 원본 방식(`URL.pathname`)은 Windows에서 `/C:/...` 경로가 되어 실패할 수 있음. 03 D2 |
| `scripts/check-contract.mjs` | 위와 같은 경로 처리, 앱 검사에 원시 색·px · Atomic 직접 사용 · 정의 없는 토큰 검사 추가 (`@media`·`@container` 조건 줄과 토큰 정의 파일은 예외) | 04 검증 기준 V-T2 |
| `src/tokens/pending-tokens.css` | 토큰 추가, 기존 글꼴 토큰의 줄높이 `normal` → `1.2` | 시안 글자 상자 높이(12→14, 15→18, 26→31)와 맞추기 위해. 브라우저 `normal`은 Noto Sans KR에서 약 1.45. 버튼은 높이가 고정이라 모양 변화 없음 |
| WButton 컴포넌트 · 타입 테스트 · 토큰 JSON | 변경 없음 | — |

### 자산 처리

- Figma 임시 다운로드 주소가 작업 공간 네트워크에서 막혀 있어(403), Figma 파일을 읽기 전용 스크립트로 SVG 텍스트를 내보내 저장했습니다. Figma 파일은 고치지 않았습니다.
- 숲 일러스트: 좌표를 소수점 1자리로 반올림, 헤더에서 따로 쓰는 로고 인물은 뺐습니다.
- Breath Mesh: 내보낸 점 좌표로 선 24개를 다시 만들었습니다(모양 같음).
- 아이콘 8종: 모양은 그대로 두고 색만 `currentColor`로 바꿔 Semantic 아이콘 토큰을 따르게 했습니다 (WButton 아이콘과 같은 방식).
- 내비 곡선 배경은 홈 화면 것(2056:1045)을 세 화면에 같이 씁니다. 시안은 화면마다 별 점 위치가 조금 다릅니다.
- PC에 쓴 SVG·PNG에는 파일 전달 과정에서 출처 표시(C2PA, "Claude provided this file")가 자동으로 붙어 SVG마다 약 7.7 KB 커졌습니다. 개인정보는 없고, PC의 파일 그대로 다시 빌드해 화면이 픽셀 단위로 같음을 확인했습니다 (근거 6장).

### 계획(04)·초안(03)과 다르게 한 점

| 항목 | 계획·초안 | 실제 | 이유 |
|---|---|---|---|
| 헤더 | 화면 위 고정 (03 3-2) | 본문과 함께 스크롤 | 고정하면 짧은 화면에서 본문 글자가 투명한 헤더 아래로 겹쳐 지나감. 배경을 깔면 디자인 변경이 됨 |
| 앱 열 너비 구간 | 화면 너비 기준 | 앱 열 폭 기준(컨테이너 쿼리) | 계획 7장 추천안 그대로. 600 이상에서도 열 안은 430 기준으로 같게 보임 |
| WButton 데모 페이지 (`npm run demo`) | 4단계에 포함 | 만들지 않음 | 원본 스크립트가 esbuild(계획에 없는 새 의존성)를 씀 → 승인 필요 |
| 화면·접근성 자동 테스트 (`npm run e2e`) | Playwright + axe-core를 프로젝트에 추가 | 작업 공간에서만 실행, 프로젝트에는 미추가 | 새 의존성 범위를 늘리지 않기 위해. 결과는 근거 파일에 기록 |
| 계획에 없는 토큰 | — | 임시 이름 토큰 추가 (`pending-tokens.css` "계획에 없는 시안 값" 묶음) | 시안 좌표(라벨 점 간격 7, 인사말 줄 간격 5, 내비 아이콘 위치 등)를 원시값 없이 쓰기 위해. 이름 확정 필요 |

## 근거

- 실행·테스트 기록: [../evidence/06_test-results.md](../evidence/06_test-results.md)
- 시안 비교: [../evidence/06_implementation/compare_figma_vs_web_390x844.png](../evidence/06_implementation/compare_figma_vs_web_390x844.png)
- 화면 캡처: [홈](../evidence/06_implementation/web_home_390x844.png) · [루틴](../evidence/06_implementation/web_routine_390x844.png) · [설정](../evidence/06_implementation/web_settings_390x844.png)
- 반응형: [크기별](../evidence/06_implementation/responsive_fullpage_sheet.png) · [짧은 화면 맨 아래](../evidence/06_implementation/short_screens_scrolled_bottom.png) · [200% 확대](../evidence/06_implementation/zoom200_195px.png)
- 따른 문서: [04 구현 계획](./04_implementation-plan.md), [03 결정](./03_decisions.md), Claude 프로젝트 `DESIGN.md` · `WButton_계약.md` · `디자인시스템_토큰계획_v1.md`

| 04 검증 기준 | 결과 |
|---|---|
| V-T1 타입 | 통과 |
| V-T2 계약 검사 | 통과 |
| V-T3 토큰 | 통과 (대응표 1건 미확정) |
| V-V1 시각 일치 | 390 × 844에서 ±1px |
| V-V2 WButton 데모 비교 | **미실시** (데모 미작성) |
| V-R1 너비 · V-R2 높이 · V-R3 글자 확대 | 통과 |
| V-A1 대비 | **미통과** — 대비 보정 승인 대기 |
| V-A2 키보드 · V-A3 화면 읽기 | 통과 (포커스 표시는 브라우저 기본 외곽선) |
| V-M1 전환 · V-M2 동작 줄이기 · V-M3 미지원 브라우저 | 통과 |
| V-P1 크기 | 첫 화면 약 212 KB (글꼴 제외) |
| V-S1 비밀키·개인정보 | 0건 |
| V-G1 원격 저장소 | Git 미생성, 업로드·배포 없음 |

## 미해결 사항

### 승인이 필요해서 하지 않은 것

1. **색 대비 보정 (디자인 변경):** 자동 검사에서 대비 위반 18곳. 03의 A안/B안 선택과 공통 보정 승인이 필요합니다. 이번에 **"예정" 항목 글자**(Disabled 색, 2.91 : 1)도 새로 찾았습니다 — 정보 글자라 기준 적용 대상입니다.
2. **포커스 표시 스타일:** 지금은 브라우저 기본 외곽선입니다. 04 제안값(Teal/400·Teal/700 2px)을 넣으려면 디자인 변경 승인이 필요합니다.
3. **WButton 데모 페이지:** esbuild 추가(새 의존성) 승인 또는 Vite로 다시 만드는 방식 중 선택이 필요합니다.
4. **화면·접근성 자동 테스트를 프로젝트에 넣을지:** Playwright + axe-core (계획에는 있었지만 의존성 범위가 큼).

### 결정이 필요한 것

5. **`spacing-scale-10` 대응 이름:** Figma에서 쓰인 레이어 확인 필요 (읽기만 함).
6. **임시 이름 토큰 확정:** `pending-tokens.css`의 "계획에 없는 시안 값" 묶음 (토큰 계획 v1에 추가할지).
7. **03 반응형·전환 수치 확정**, 헤더 스크롤 방식 확인.
8. **동작 없는 버튼:** 지금은 화면 읽기 프로그램에만 "준비 중" 안내. 눈으로 보는 사용자에게는 아무 반응이 없습니다 (토스트 등은 디자인 추가라 승인 필요).
9. **스위치 값 저장:** 지금은 메모리만 (새로고침하면 시안 기본값).

### 미완료

10. PC에서 직접 실행 확인 (`npm install` → `npm run dev`).
11. 실제 기기(iPhone 안전 영역, Android) 확인.
12. 이동 대상 화면(명상 재생, 알림, 루틴 추가, 설정 하위)은 범위 밖으로 만들지 않았습니다.
13. 이전 단계 승인 표시: 01 · 02 · 03 · 05는 아직 "승인 대기"입니다. 이번 지시의 "승인된 조사-결정 MD"가 02 · 03을 승인한다는 뜻인지 확인이 필요합니다.

## 승인 상태

- 상태: **승인 대기**
- 승인자: (사용자)
- 승인 일시: —
- 비고: GitHub 업로드·운영 배포는 하지 않았습니다.

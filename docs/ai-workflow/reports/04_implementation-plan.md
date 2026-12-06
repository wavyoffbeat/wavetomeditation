# 04 구현 계획 — 보고서

- 단계 번호: 04
- 단계 성격: 계획 (문서 기록만, 구현 코드 생성·수정 없음)
- 작성 시각: 2026-12-06 (KST)
- 프롬프트 원문: [../prompts/04_implementation-plan.md](../prompts/04_implementation-plan.md)
- 바탕 문서: [02 조사](./02_research-figma-project.md), [03 결정](./03_decisions.md), Claude 프로젝트 `CLAUDE.md` · `DESIGN.md` · `WButton_계약.md` · `디자인시스템_토큰계획_v1.md`

## 결과

### 0. 이 계획의 전제

| # | 전제 | 근거 | 바뀌면 |
|---|---|---|---|
| P1 | 코드는 이 폴더에서 새로 만든다 | 03 D1 (확정) | — |
| P2 | Figma 이름과 다른 이름은 코드의 대응표로 처리한다 | 03 D2 (확정) | — |
| P3 | 반응형·전환 수치는 03 초안 값을 쓴다 | 03 3장·4장 (승인 대기) | 토큰·CSS 값만 바뀜, 구조는 같음 |
| P4 | 대비 보정은 **B안**(밝은 청록 유지, 버튼 글자 남색)으로 가정한다 | 03 5-2 권장안 (선택 대기) | A안이면 토큰 1개만 바뀌고 신규 토큰 3개가 빠짐. 구현 순서는 같음 |
| P5 | 토큰은 Figma → 문서 → 코드 순서로 반영한다 | WButton 계약 8장 | Figma 변경 담당이 정해져야 3단계(토큰)를 시작할 수 있음 |
| P6 | 명령 실행(설치, 빌드, 테스트)은 Claude 작업 공간에서 하고, 결과 파일만 이 폴더에 씁니다 | 지금 연결된 도구는 파일 읽기·쓰기만 가능하고 PC에서 명령을 실행할 수 없음 | PC에서 직접 실행하려면 Node 22.22 이상이 필요 (K4) |

### 1. 구현 범위

#### 포함

| 구분 | 내용 |
|---|---|
| 화면 | 홈(Main_v2), 루틴(Page1_v2), 설정(Settings_v2) |
| 화면 사이 이동 | 하단 내비 3탭 + 부드러운 전환 애니메이션 (03 4장) |
| 디자인 토큰 | 승인 토큰(Atomic 26 · Semantic 27 · Layout 5) + 대비 보정 + 미등록 토큰(화면 간격·모서리·크기·그림자·글꼴·그라데이션)을 "미등록" 표시와 함께 |
| 이름 대응표 | 설정 화면 변수 5건 (03 2장) |
| 컴포넌트 | WButton(계약 v0.1.0 그대로) + 화면용 컴포넌트 11개 (아래 4장) |
| 반응형 | 너비 4구간 · 높이 3구간 · 안전 영역 · 글자 200% (03 3장) |
| 상태 | 현재 탭(주소), 설정 스위치 3개의 켜짐/꺼짐 |
| 검사 도구 | 타입 검사, 계약 검사 스크립트, 토큰 생성 스크립트, 화면 캡처 비교, 접근성 자동 검사 |
| 자산 | 배경 일러스트, Breath Mesh, 내비 곡선, 인물 그래픽, 아이콘 10종을 Figma에서 SVG로 내보내기 |

#### 제외

명상 재생, 알림 기능, 루틴 추가, 설정 하위 화면(알림 시간·배경 사운드·도움말·앱 정보), Breath Mesh 물결 움직임, Live dot 깜박임, 버튼 눌림 효과, 서버·로그인·데이터 저장소, 다국어, 다크/라이트 전환, 앱 설치(PWA), GitHub 연결·업로드(최종 검증 후 별도 단계)

#### 화면에는 있지만 동작이 없는 요소 (CLAUDE.md ③ "임의로 정할 것")

| 요소 | 제안 |
|---|---|
| "명상 시작하기", "숨결 명상 이어하기" | 버튼은 활성 상태로 두고, 누르면 "준비 중" 안내만 화면 읽기 프로그램에 알림 (이동 없음) |
| "+ 추가", 종 아이콘, 설정 화살표 행 4개 | 위와 같음 |
| 설정 값 텍스트 ("오후 10:00", "잔잔한 파도", "버전 1.0.0") | 고정 표시 |
| 인사말 문구 | 시안 문구 고정 (시간대별 변경 없음) |

### 2. 기술 스택

#### 비교

| 기준 | A. Vite + React + TypeScript (추천) | B. Next.js + React + TypeScript | C. HTML + CSS + JavaScript (프레임워크 없음) |
|---|---|---|---|
| 기존 문서와 맞음 | ✅ WButton 계약이 React + TS(`.tsx`), npm 스크립트를 전제 | ✅ React + TS | ❌ 계약의 Props·타입 검사를 쓸 수 없음 |
| 필요한 기능 대비 크기 | 작음. 화면 3개짜리 단일 페이지 앱에 맞음 | 큼. 서버 렌더링·API가 필요 없음 | 가장 작음 |
| 화면 전환 | 브라우저 View Transitions + 라우터 연동 | 같은 API 사용 가능하나 설정이 늘어남 | 직접 구현 |
| 나중에 정적 파일로 올리기 (GitHub Pages 등) | 쉬움 (`dist/` 정적 파일) | 정적 내보내기 설정 필요 | 쉬움 |
| 위험 | 라우터·빌드 도구 주 버전이 자주 바뀜 → 버전 고정 | 학습·설정 부담, 과한 구조 | 계약 검사(`typecheck`) 불가, 문서와 어긋남 |

추천 근거: 기존 계약 문서가 요구하는 React + TypeScript와 npm 스크립트를 그대로 쓰면서, 서버가 필요 없는 화면 3개짜리 앱에 가장 가볍습니다.

#### 추천 스택 (버전은 구현 시점에 확인 후 고정)

| 역할 | 선택 | 메모 |
|---|---|---|
| 언어 | TypeScript (strict) | 계약의 타입 제약(R4, R5)을 지키기 위해 |
| UI | React 19 | React Router 8이 React 19.2.7 이상을 요구 |
| 빌드·개발 서버 | Vite | React Router 8이 Vite 7 이상을 요구 |
| 라우팅 | React Router 8 (라이브러리 방식, 프레임워크 기능 미사용) | 아래 3장 |
| 글꼴 | Noto Sans KR 자체 호스팅 (400 · 500 · 700, 한글 하위 집합) | 외부 서비스 요청 없음. OFL 라이선스 |
| 단위 테스트 | Vitest | 토큰 생성·대응표·상태 로직 |
| 화면·접근성 테스트 | Playwright + axe-core | 화면 크기별 캡처, 대비·키보드·동작 줄이기 확인 |
| 실행 환경 | Node 22.22 이상 | React Router 8 도구 요구사항 |

### 3. 라우팅

| 기준 | A. React Router, 주소 3개 (추천) | B. 라우터 없이 탭 상태만 | C. 해시 주소 (`#/routine`) |
|---|---|---|---|
| 새로고침·뒤로 가기 | ✅ 현재 탭 유지, 뒤로 가기 동작 | ❌ 새로고침하면 홈으로 | ✅ |
| 전환 애니메이션 | 라우터의 View Transition 연동 사용 | 직접 `startViewTransition` 호출 | A와 같음 |
| 정적 호스팅 | 없는 주소 요청 시 `index.html`로 돌려보내는 설정(404 대체) 필요 | 설정 불필요 | 설정 불필요 |
| 나중에 하위 화면 추가 | 쉬움 | 어려움 | 쉬움 |

추천: **A**. 주소는 `/`(홈) · `/routine`(루틴) · `/settings`(설정). 배포처가 정해졌을 때 404 대체 설정이 어렵다면 C로 바꾸는 것은 한 줄 변경입니다.

- 없는 주소는 홈으로 보냅니다.
- 각 화면은 `<title>`을 바꾸고(예: "루틴 · Wave To Meditate"), 전환 후 화면 제목에 포커스를 둡니다.

### 4. 파일 및 컴포넌트 구조

```text
wavetomeditation/
├── package.json · tsconfig.json · vite.config.ts · index.html · .gitignore · .nvmrc
├── tokens/
│   ├── figma-variables.json      Figma 변수 원본 (Atomic · Semantic · Layout + 대비 보정)
│   ├── figma-name-map.json       이름 대응표 (03 D2)
│   └── pending-tokens.json       Figma 미등록 토큰 (간격·모서리·크기·그림자·글꼴·그라데이션)
├── scripts/
│   ├── build-tokens.mjs          JSON → CSS 변수 생성 (`npm run tokens`)
│   └── check-contract.mjs        원시값·Atomic 직접 사용·WButton 우회 검사 (`npm run check`)
├── src/
│   ├── main.tsx · App.tsx · router.tsx · index.ts
│   ├── tokens/                   tokens.css · pending-tokens.css (자동 생성, 직접 수정 금지)
│   ├── styles/                   base.css (글꼴·초기화) · layers.css (CSS 계층 순서) · transitions.css
│   ├── assets/illustrations/     night-forest.svg · breath-mesh.svg · nav-curve.svg · figure.svg
│   ├── components/
│   │   ├── WButton/              WButton.tsx · WButton.css · icons.tsx · index.ts
│   │   ├── Icon/                 아이콘 10종 (currentColor SVG)
│   │   ├── AppShell/             배경층(그라데이션·일러스트·Breath Mesh·Fade) + 헤더 + 본문 + 내비 배치
│   │   ├── AppHeader/            로고 + 종 아이콘
│   │   ├── BottomNav/            곡선 배경 + 3탭 + 활성 점
│   │   ├── StatusPill/           유리 효과 필
│   │   ├── StateTile/            루틴 상태 타일
│   │   ├── Card/                 흰 카드 (위 모서리만 둥금) + 라벨 줄 + 하단 버튼 자리
│   │   ├── TimelineItem/         아이콘 원 + 제목·보조문구 + 시간 (진행 중 / 예정)
│   │   ├── SettingsGroup/        흰 그룹 + 라벨
│   │   ├── SettingsRow/          제목 · 설명 · 값 · 화살표 · 스위치 자리
│   │   └── Switch/               스위치 (role="switch")
│   ├── screens/                  Home/ · Routine/ · Settings/
│   └── state/                    SettingsContext.tsx
├── tests/                        types.test.tsx · tokens.test.ts · e2e/(Playwright)
└── demo/index.html               WButton 24개 Variant 비교 페이지
```

컴포넌트와 Figma 대응

| 컴포넌트 | Figma | 쓰는 화면 |
|---|---|---|
| WButton | Component Set `WButton` (2064:627) | 홈, 루틴 (예전 `Button/Primary-CardBottom` 대신) |
| StatusPill | `Pill/Status` | 홈, 루틴 |
| Switch | `Switch / On · Off` | 설정 |
| AppShell · AppHeader · BottomNav | 세 화면 공통 Frame | 전부 |
| Card · TimelineItem | `Card / 오늘의 명상`, `Card / 오늘 밤의 흐름` | 홈, 루틴 |
| StateTile | `Tile/숨결 · 심장 · 마음` | 루틴 |
| SettingsGroup · SettingsRow | `알림 설정` 등 그룹·행 Frame | 설정 |

### 5. 디자인 토큰 처리 방식

| 기준 | A. 자체 스크립트로 JSON → CSS 변수 (추천) | B. Style Dictionary | C. Tailwind 테마 |
|---|---|---|---|
| 토큰 수 (약 120개)에 맞음 | ✅ 스크립트 100줄 안팎 | 과함 (설정 파일·플러그인) | 클래스 체계 전체를 바꿔야 함 |
| 이름 대응표, "모르는 이름이면 멈춤" 규칙 | 직접 넣기 쉬움 | 사용자 정의 변환 작성 필요 | 어려움 |
| 계약 검사(원시값 금지)와 맞음 | ✅ CSS 변수만 사용 | ✅ | ❌ 클래스 안의 값 검사 방식이 달라짐 |
| 기존 문서의 명령·파일 이름 | ✅ `npm run tokens`, `tokens.css`, `pending-tokens.css` 그대로 | 이름 맞추기 가능 | 어긋남 |
| 위험 | 스크립트를 직접 유지보수 | 의존성 추가 | 문서·검사 도구 전면 수정 |

추천: **A**.

- CSS 변수 이름 규칙: Figma Web 코드 이름 규칙(`{용도}/{역할}/{변형}` → `--용도-역할-변형`)을 그대로 따름.
- Atomic(`--palette-*`)은 생성은 하되 앱 코드에서는 쓰지 않음 (계약 검사로 막음).
- 미등록 토큰은 `pending-tokens.css`에 따로 두고 파일 머리에 "Figma 미등록" 표시.
- `figma-variables.json` 만드는 법: Figma 변수 전체를 한 번에 내려받는 공식 경로(REST Variables API)는 Enterprise 요금제가 필요하므로, Figma에서 화면별로 읽은 값(02 근거)과 `DESIGN.md`를 합쳐 작성한 뒤 Figma 값과 하나씩 대조합니다 (위험 K2).

### 6. CSS 작성 방식

| 기준 | A. 일반 CSS + 접두어 클래스 + CSS 계층(@layer) (추천) | B. CSS Modules | C. CSS-in-JS (styled-components 등) | D. Tailwind |
|---|---|---|---|---|
| 계약과 맞음 | ✅ 계약이 `.wbutton` 클래스와 그 덮어쓰기 검사를 전제 | ⚠️ 클래스 이름이 바뀌어 `.wbutton` 검사가 맞지 않음 | ❌ 계약 검사 스크립트가 CSS 파일을 읽는 방식과 맞지 않음 | ❌ |
| 스타일 충돌 방지 | 컴포넌트별 접두어(`.wbutton`, `.settings-row`) + 계층 순서 | 자동 | 자동 | 자동 |
| 실행 시 비용 | 없음 | 없음 | 있음 | 없음 |
| View Transitions와 함께 쓰기 | 쉬움 (`::view-transition-*` 전역 선택자) | 전역 선택자를 따로 써야 함 | 따로 써야 함 | 따로 써야 함 |

추천: **A**. 계층 순서는 `tokens → base → layout → components → screens → transitions`. 컴포넌트 CSS는 컴포넌트 폴더에 같이 둡니다.

### 7. 반응형 구현 방식

| 기준 | A. 앱 열 + 컨테이너 쿼리(너비) + 미디어 쿼리(높이) (추천) | B. 미디어 쿼리만 | C. `clamp()`로 연속 크기 조절만 |
|---|---|---|---|
| 03 규칙 표현 | 너비 구간은 앱 열(최대 430) 폭 기준, 높이 구간은 화면 높이 기준으로 그대로 표현 | 화면 너비가 600 이상일 때 앱 열 폭과 화면 폭이 달라 계산이 복잡해짐 | 구간별 다른 처리(타일 여백, 스크롤 전환)를 표현하기 어려움 |
| 브라우저 지원 | 컨테이너 쿼리는 주요 브라우저 지원 | 전부 | 전부 |
| 시안과의 일치 | 390에서 시안 값 그대로 | 같음 | 값이 연속으로 변해 390에서도 미세하게 달라질 수 있음 |

추천: **A**.

- 앱 열: `width: min(100%, 430px)`, 가운데 정렬. 600 이상에서는 바깥에 배경 그라데이션만 이어 칠함.
- 높이: 작은 화면 높이 단위(`dvh`)와 `@media (max-height: …)`로 Tall / Medium / Short 구분.
- 고정 높이 대신 최소 높이(`min-height`) 사용.
- 안전 영역: `env(safe-area-inset-top / bottom)`.

### 8. 상태 관리 방식

필요한 상태는 **현재 탭**과 **설정 스위치 3개**뿐입니다.

| 기준 | A. 주소(탭) + React Context(스위치) (추천) | B. Zustand 같은 상태 라이브러리 | C. 컴포넌트 안 `useState`만 |
|---|---|---|---|
| 탭 이동 후에도 스위치 값 유지 | ✅ | ✅ | ❌ 설정 화면을 떠나면 초기화 |
| 의존성 | 없음 | 1개 추가 | 없음 |
| 나중에 저장(새로고침 후 유지) 추가 | Context 안에서 `localStorage` 읽기·쓰기만 추가 | 미들웨어로 쉬움 | 어려움 |

추천: **A**. 새로고침 후에도 스위치 값을 유지할지(브라우저 저장)는 미해결 4번에서 확인합니다.

### 9. 화면 전환 방식

| 기준 | A. 브라우저 View Transitions + 라우터 연동 (추천) | B. 애니메이션 라이브러리 (Motion) | C. 직접 만든 CSS 전환 |
|---|---|---|---|
| 지원 | Chrome·Edge 111+, Safari 18+, Firefox 144+ (근거 04) | 전부 | 전부 |
| Breath Mesh 위치 이동, 내비 점 이동 | 같은 이름(`view-transition-name`)을 주면 브라우저가 자연스럽게 이어줌 | 공유 요소 기능으로 가능 | 위치 계산을 직접 해야 함 |
| 의존성 | 없음 | 1개 추가 (용량 증가) | 없음 |
| 동작 줄이기 | CSS `prefers-reduced-motion` 한 곳에서 처리 | 라이브러리 설정 | CSS |
| 미지원 브라우저 | 애니메이션 없이 즉시 전환 (기능은 정상) | — | — |

추천: **A**.

### 10. 위험 요소

| # | 위험 | 가능성 · 영향 | 대응 |
|---|---|---|---|
| K1 | 대비 보정 방식·Figma 변경 담당이 정해지지 않아 토큰 단계에서 멈춤 | 높음 · 중간 | 1–2단계(설정, 자산)를 먼저 진행. 토큰은 결정 후 진행 |
| K2 | Figma 변수 전체를 자동으로 내려받을 수 없어 `figma-variables.json`을 손으로 만들다 값이 틀릴 수 있음 | 중간 · 높음 | 화면별 Figma 조회 값과 하나씩 대조하는 검사 표를 근거 파일로 남김 |
| K3 | 일러스트 SVG(벡터 약 80개)가 커서 첫 화면이 느려질 수 있음 | 중간 · 중간 | SVG 최적화(SVGO), 별 점은 하나의 경로로 합치기, 크기 목표 설정 |
| K4 | 사용자 PC의 Node 버전이 22.22 미만이면 PC에서 실행 불가 | 중간 · 중간 | 구현 전 `node -v` 확인 요청. 작업 공간에서는 빌드·테스트 가능 |
| K5 | 라우터·빌드 도구 주 버전이 바뀌는 시기 (React Router 8이 최근 출시) | 중간 · 낮음 | 정확한 버전 고정, 잠금 파일(`package-lock.json`) 포함 |
| K6 | 320 너비에서 타일 글자가 넘침 | 높음 · 낮음 | 03 제안대로 XS 타일 여백 12, 그래도 넘치면 말줄임 |
| K7 | 포커스 표시 토큰이 Figma에 없음 (계약 7장 2번) | 확정 · 중간 | 미해결 5번에서 값 결정. 정해지기 전에는 미등록 토큰으로 임시 사용 |
| K8 | 긴 라벨 처리 규칙 없음 (계약 7장 3번) | 중간 · 낮음 | 시안 문구는 모두 한 줄에 들어감. 규칙은 말줄임으로 제안 |
| K9 | 명령 실행 결과(`node_modules`, 빌드 결과)를 PC로 옮기지 않으므로 PC에서는 `npm install`을 한 번 해야 함 | 확정 · 낮음 | README에 실행 방법 기재 |

### 11. 수정·생성 대상 파일

| 구분 | 파일 | 단계 |
|---|---|---|
| 새로 만듦 | 위 4장의 모든 코드·설정·테스트 파일 (약 60개) | 1–9 |
| 새로 만듦 | 프로젝트 루트 `README.md` (실행 방법, 명령, 폴더 설명) | 1 |
| 수정 | `docs/ai-workflow/README.md`, 각 단계 보고서 | 매 단계 |
| 수정 (Claude 프로젝트 문서) | `DESIGN.md`, `디자인시스템_토큰계획_v1.md`, `WButton_계약.md` — 대비 보정 반영 | 3 |
| 수정 (Figma) | 변수 Atomic 3개 추가, Semantic 연결 변경 (B안 기준 신규 Semantic 3개) | 3 (담당 결정 후) |
| 수정하지 않음 | Figma 화면·컴포넌트 구조, 01–03 기록 원문 | — |

### 12. 구현 순서

각 단계는 `prompts/NN`·`reports/NN`으로 기록하고, 단계마다 승인을 받습니다.

| 단계 | 할 일 | 끝났다고 보는 기준 | 선행 조건 |
|---|---|---|---|
| 1. 프로젝트 설정 | Vite + React + TS 뼈대, 스크립트 이름(`dev`·`build`·`typecheck`·`check`·`tokens`·`test`·`e2e`·`demo`), 글꼴, CSS 계층 | 빈 앱이 빌드되고 `typecheck` 통과 | 이 계획 승인 |
| 2. 자산 내보내기 | Figma에서 일러스트·아이콘 SVG 추출, 최적화, `currentColor` 처리 | 아이콘 10종 + 일러스트 4종, 원본 대비 시각 차이 없음 | 1 |
| 3. 토큰 | Figma 변수 변경(담당자) → 문서 갱신 → `figma-variables.json`·대응표·미등록 토큰 → `build-tokens.mjs` → CSS | 대조표 전부 일치, 모르는 이름이면 실패하는 테스트 통과 | 03 미해결 1·3 결정 |
| 4. WButton | 계약 v0.1.0대로 24 Variant, 타입 테스트, 계약 검사 스크립트, 데모 페이지 | 계약 4장 검사 전부 통과, Figma 세트와 나란히 비교 | 3 |
| 5. 공통 컴포넌트 | AppShell · AppHeader · BottomNav · StatusPill · StateTile · Card · TimelineItem · SettingsGroup · SettingsRow · Switch · Icon | 컴포넌트별 캡처가 Figma와 일치, 원시값 0건 | 3 |
| 6. 화면 보고 (CLAUDE.md) | 화면별 ① 핵심 행동 ② 적용 규칙 ③ 임의로 정할 것 ④ 충돌을 보고 | **사용자 확인** | 5 |
| 7. 화면 3개 | 홈 → 루틴 → 설정 순서로 조립 | 390 × 844에서 Figma 캡처와 일치 | 6 승인 |
| 8. 라우팅·전환·상태 | 주소 3개, View Transitions, 동작 줄이기, 포커스 이동, 설정 Context | 전환 기준(03 4장) 충족 | 7 |
| 9. 반응형 | 너비 4구간 · 높이 3구간 · 안전 영역 · 글자 200% | 아래 검증 기준 V-R 전부 통과 | 8 |
| 10. 최종 검증 | 전체 검증 기준 재실행, 기록 정리 | 아래 표 전부 통과 + 사용자 승인 | 9 |
| 11. GitHub | 로컬 Git 정리 → 원격 연결 → 업로드 | 사용자 지시 | 10 승인 후에만 |

### 13. 검증 기준

| # | 기준 | 방법 | 통과 조건 |
|---|---|---|---|
| V-T1 | 타입 | `npm run typecheck` | 오류 0. 계약 반례 R4·R5가 실제로 막힘 |
| V-T2 | 계약 검사 | `npm run check` + `node scripts/check-contract.mjs src` | 컴포넌트·화면 CSS에 원시 색·px 값 0건(토큰 정의 파일 제외), `--palette-*` 직접 사용 0건, `.wbutton` 덮어쓰기 0건 |
| V-T3 | 토큰 | `npm run tokens` + 단위 테스트 | Figma 대조표 전 항목 일치, 대응표 밖 이름이면 실패 |
| V-V1 | 시각 일치 | Playwright 390 × 844 캡처 vs Figma 캡처(02 근거) | 화면별 비교 결과를 근거 파일로 남기고, 차이는 이유와 함께 기록 |
| V-V2 | WButton | 데모 페이지 vs Figma 세트 | 24 Variant 전부 일치 (B안 반영으로 바뀐 색은 예외로 기록) |
| V-R1 | 너비 | 320 · 360 · 375 · 390 · 430 · 768 · 1280 너비에서 캡처 | 가로 스크롤 없음, 글자 잘림·겹침 없음 |
| V-R2 | 높이 | 390 × 844 / 375 × 667 / 390 × 600 / 가로 844 × 390 | 카드와 내비가 겹치지 않음, 마지막 요소가 내비에 가려지지 않음 |
| V-R3 | 글자 확대 | 브라우저 글자 200% | 잘림 없음 (최소 높이로 늘어남) |
| V-A1 | 대비 | axe-core 자동 검사 + 03 계산표 | 글자 4.5 : 1, UI·그래픽 3 : 1 이상 (비활성 제외) |
| V-A2 | 키보드 | Tab · Enter · Space로 3탭 이동, 스위치 전환, 버튼 실행 | 모든 요소에 도달, 포커스 표시가 보임, 순서가 화면 순서와 같음 |
| V-A3 | 화면 읽기 | 탭·스위치·버튼의 이름과 상태 | 내비는 현재 탭을 `aria-current`로 알림, 스위치는 `role="switch"` + 켜짐 상태 |
| V-M1 | 전환 | 탭 이동 녹화 | 240ms, 배경·헤더·내비 고정, Breath Mesh 위치 이동, 점 이동 |
| V-M2 | 동작 줄이기 | `prefers-reduced-motion: reduce`로 실행 | 위치 이동 없음, 투명도 변화만 |
| V-M3 | 미지원 브라우저 | View Transitions를 끈 상태 | 즉시 전환되고 기능 정상 |
| V-P1 | 크기 | `npm run build` 결과 | 첫 화면 JS·CSS·SVG 합계를 기록하고 목표(예: 압축 후 300KB 이하)와 비교 |
| V-S1 | 비밀키·개인정보 | 저장소 전체 검색 | 0건 (ai-workflow 검증 기준 V6과 같음) |
| V-G1 | 원격 저장소 | `git remote -v` | 최종 승인 전까지 비어 있음 |

## 근거

- 조사 결과: [02 보고서](./02_research-figma-project.md), [02 Figma 기록](../evidence/02_figma-raw.md), [02 폴더 확인](../evidence/02_project-check.md)
- 결정·초안: [03 보고서](./03_decisions.md), [03 대비 계산](../evidence/03_contrast-calc.md)
- 기술 확인 (브라우저 지원, 라우터 버전): [04 기술 확인](../evidence/04_tech-check.md)
- 규칙 문서 (Claude 프로젝트): `CLAUDE.md`(화면 코드 전 4가지 보고), `WButton_계약.md`(파일 위치, 명령, 반례, 변경 순서), `디자인시스템_토큰계획_v1.md`(미등록 토큰 목록)
- 수정하지 않은 것: 구현 코드(생성하지 않음), Figma, Claude 프로젝트 문서

## 미해결 사항

이 계획을 승인하실 때 함께 정해 주세요.

1. **계획 자체:** 추천안(스택 A, 라우팅 A, 토큰 A, CSS A, 반응형 A, 상태 A, 전환 A)을 그대로 승인할지
2. **03에서 이어진 결정:** 대비 보정 A안/B안, Figma 변수 변경 담당, `spacing-scale-10` 확인, 반응형·전환 수치 확정 (03 미해결 1–5)
3. **동작 없는 버튼 처리:** "준비 중" 안내만 하는 제안(1장 표)으로 갈지
4. **설정 값 저장:** 스위치 값을 새로고침 후에도 유지할지(브라우저 저장) 또는 메모리에만 둘지
5. **포커스 표시 값:** 포커스 링 색·두께를 지금 정할지 (제안: Teal/400 2px, 2px 간격 — 어두운 배경 7.83 : 1). 흰 카드 위에서는 Teal/700 사용
6. **PC 실행 환경:** PC에서 직접 실행해 보실 계획이면 Node 버전 확인 (`node -v`, 22.22 이상 필요)
7. **01 단계 남은 질문:** Claude 프로젝트 문서 5개 로컬 복사 여부, 계정명 가림 유지, 로컬 Git 시작 시점 (11단계 전까지 필요)

## 승인 상태

- 상태: **승인**
- 승인자: 사용자
- 승인 일시: 2026-12-06 17:53 (KST) — 입력 원문 "승인" ([05 프롬프트](../prompts/05_project-setup.md))
- 승인 범위: 이 계획(추천안 7개, 구현 순서, 검증 기준). 위 "미해결 사항" 2–7은 답을 받지 않아 결정되지 않은 상태로 남음
- 비고: 승인 전에는 구현 코드를 생성하거나 수정하지 않습니다. 승인 후 1단계(프로젝트 설정)부터 05번 기록으로 진행합니다. (기록 당시 문구 보존)

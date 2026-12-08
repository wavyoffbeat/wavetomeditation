# 작업 기록 (WORKLOG)

단계별로 받은 프롬프트와 그 결과를 기록합니다. 최신 단계가 아래에 붙습니다.

---

## Step 1 — 2026-12-08 · 프로젝트 확인 · Figma 분석 · 구현 전 보고

### 프롬프트

> Claude Code에서 실습용 프로젝트 폴더를 열어줘.
> Figma URL 및 구현 대상 Frame/Node ID: https://www.figma.com/design/RhLtguEHZKRGEbKpZ8hR8V/%EA%B9%80%EC%A3%BC%EC%98%81?node-id=2056-943
> 구현 대상 페이지와 기능 범위: 전체 페이지
> 디자인 토큰, 이미지, 아이콘, 폰트 및 기존 MD 규칙을 확인해.
> PC·모바일 기준 화면과 인터랙션을 명시해.
> Figma 접근 불가 시 이미지 또는 실제 측정값을 요청해.
> 작업 폴더에 단계별 프롬프트와 결과를 MD로 기록해.
> 지금은 GitHub 연결이나 업로드를 하지 마.

### 결과

#### 1. 프로젝트 폴더 (`E:\wavetomeditation`)

| 파일 | 내용 |
|---|---|
| `CLAUDE.md` | UI 작업 전 `DESIGN.md`를 읽고, 구현 전에 멈춰서 4가지(핵심 행동 / 적용 규칙 / 임의 결정 / 충돌)를 보고한 뒤 확인을 받는다. |
| `DESIGN.md` | 디자인 시스템 규칙 (토큰 · 타이포 · 버튼 간격/모서리 · 컴포넌트 계약 · Do/Don't) |

- 소스 코드, `package.json`, 에셋 폴더 없음. 기술 스택이 정해져 있지 않음.
- git 저장소 아님. GitHub 연결·업로드는 하지 않음.

#### 2. Figma 접근

- 접근 가능 (Figma MCP). 노드 `2056:943`은 캔버스(페이지) `WFMv2`.
- 화면 프레임은 전부 **모바일 390×844** 하나의 기준뿐이며, **PC 프레임은 없음**.

| # | 프레임 | Node ID | 하단 탭 활성 |
|---|---|---|---|
| 1 | Wave To Meditate · 시작 | 2092:124 | (탭 없음) |
| 2 | Wave To Meditate · 로그인 | 2092:129 | (탭 없음) |
| 3 | Wave To Meditate · 회원가입 | 2092:134 | (탭 없음) |
| 4 | WaveToMeditate_Main_v2 (홈, 저녁) | 2056:944 | 홈 |
| 5 | WaveToMeditate_Page1_v2 (루틴, 밤) | 2056:1069 | 루틴(캘린더) |
| 6 | WaveToMeditate_Settings_v2 (설정) | 2058:8 | 설정 |
| 7 | WaveToMeditate · 알림 시간 | 2089:23 | 설정 |
| 8 | WaveToMeditate · 배경 사운드 | 2089:160 | 설정 |
| 9 | WaveToMeditate · 도움말 및 문의 | 2089:297 | 설정 |
| 10 | WaveToMeditate · 앱 정보 | 2089:434 | 설정 |
| — | WButton (컴포넌트 시트, 24 변형) | 2064:627 | — |

#### 3. 디자인 토큰

- Figma 변수명은 `DESIGN.md`와 일치: `--foreground-inverse-primary`, `--foreground-neutral-primary`, `--foreground-neutral-secondary`, `--foreground-accent-primary`, `--surface-neutral-primary` 등.
- 화면 배경: 위→아래 그라데이션 `window/600 → window/750(55%) → window/900`.
- **raw 색으로 남은 곳** (토큰 미연결):
  - `Button/Primary-CardBottom` 면 `#19C6D1` (= `Surface/Brand/Primary`) + 그림자 `0 6 20 rgba(25,198,209,.4)`
  - `Pill/Status` 면 `rgba(255,255,255,.1)`, 테두리 `rgba(255,255,255,.16)` (DESIGN.md에 교체 토큰 명시됨)
  - 일러스트 하단 Fade `rgba(12,44,68,0) → #0C2C44` (`window/750` 값과 동일)

#### 4. 폰트

- 전부 **Noto Sans KR** (Regular 400 / Medium 500 / Bold 700). 행간 normal(AUTO), 자간 0.
- 홈 화면에서 쓰인 스타일: `head/h1`(26/400), `head/h2`(26/700), `inside/i1`(15/700), `inside/i2`(12/500), `inside/i3`(11/400), `button/b3`(15/700).
- 로컬 폰트 파일 없음 → 웹폰트(Google Fonts 등) 로드 필요.

#### 5. 이미지 · 아이콘

- 래스터 이미지 없음. 전부 **SVG 벡터**.
  - Night forest illustration (390×480, 별·산·나무), Breath Mesh (390×124, 물결 메시), Fade
  - 하단 탭 배경 `Nav bg` (곡선형, 390×150)
  - 로고(명상하는 사람 심볼), 카드 아바타 원(그라데이션)
- 아이콘: `icon/bell`, `icon/home`, `icon/calendar`, `icon/sliders`, `icon/moon`, `icon/waves`, `icon/heart`, `icon/plus` (22~24px, 컴포넌트 아님) / Icon 컴포넌트 `Icon/arrow-right`(14×14, 9회 사용), `circle-plus`, `chevron-down`.
- 컴포넌트 인스턴스: `WButton`, `Button/Primary-CardBottom`(구버전), `Pill/Status`, `Switch / On`, `Switch / Off`, `Field/Select` 계열(`오후`, `10시`, `00분`, `문의 유형 선택`).
- Figma 임시 에셋 URL은 7일 후 만료 → 구현 시 프로젝트로 다운로드해야 함.

#### 6. 화면 기준 & 인터랙션 (Figma 기준 + 추정)

**모바일 (기준, 390×844)** — Figma 그대로. 좌우 여백 24px, 카드 폭 342px.

**PC** — Figma에 시안 없음. 결정 필요 (보고서 3번 참고).

| 화면 | 인터랙션 |
|---|---|
| 시작 | `시작하기` → 회원가입, `이미 계정이 있어요 · 로그인` → 로그인 |
| 로그인 | 이메일·비밀번호 입력, `표시` 토글(비밀번호 보기), `비밀번호를 잊으셨나요?`, `로그인`, 하단 `회원가입` 링크, 뒤로가기 |
| 회원가입 | 이름·이메일·비밀번호 입력, `표시` 토글, 필수 약관 체크박스, `계정 만들기`(체크 전 Disabled 추정), 하단 `로그인` 링크, 뒤로가기 |
| 홈 | `명상 시작하기`, 알림(종) 아이콘, 하단 탭 |
| 루틴 | 상태 타일 3개(숨결·심장·마음), 루틴 카드(`+ 추가`), `숨결 명상 이어하기` |
| 설정 | 명상 알림 토글, 알림 시간/배경 사운드/도움말/앱 정보 행 → 각 상세, 호흡 가이드·햅틱 토글 |
| 알림 시간 | 오후/시/분 Select, 반복 요일 7개 토글, 요약 문구 갱신, `저장하기` |
| 배경 사운드 | 사운드 5개 중 단일 선택(라디오), 음량 슬라이더(60%), `선택 완료` |
| 도움말 및 문의 | FAQ 3개, 문의 유형 Select, 문의 내용 입력, `문의 보내기` |
| 앱 정보 | 현재 버전, 이용약관/개인정보/오픈소스 행 → 외부 링크 |
| 공통 | 하단 곡선 탭(루틴/홈/설정) 활성 점 + 라벨, 상세 화면 뒤로가기 |

#### 7. 다음 단계

- `CLAUDE.md` 규칙에 따라 구현 전 보고를 올리고, 사용자 확인 전에는 코드를 쓰지 않음.
- 확인이 필요한 항목은 아래 "구현 전 보고"의 3·4번.

### 구현 전 보고 (CLAUDE.md 형식)

1. **핵심 행동** — 홈에서 `명상 시작하기`로 명상을 시작한다. (진입: 시작 → 로그인/회원가입 → 홈, 보조: 루틴 확인, 설정 조정)
2. **적용할 규칙** — Semantic 토큰만 사용 / 배경 `window` 그라데이션 / 로고 `logo` / Noto Sans KR, 행간 AUTO, 자간 0 / 카드 하단 CTA는 WButton `Main/Large/CardBottom`, 그림자 없음 / 버튼 Inset·Gap·Radius 토큰 / Pill/Status raw → 지정 토큰 / Icon 컴포넌트 14×14·stroke 1 (컴포넌트 아이콘만).
3. **임의로 정해야 하는 것** — 기술 스택 · PC 레이아웃 · 화면 전환 방식 · hover/focus/pressed 상태 · 에러/검증 상태 · Slider·Checkbox·Radio·Field 토큰 · 데이터 저장/로그인 처리(목업 여부) · Breath Mesh 애니메이션 여부 · 시간대별 인사말 전환 · 비밀번호 찾기·알림 아이콘 목적지.
4. **규칙과 부딪히는 것** — (a) 앱 이름이 Figma에서 15/700(`inside/i1`), 규칙은 `title/t1`(14/700) (b) 홈·루틴 CTA가 구버전 `Button/Primary-CardBottom` + 그림자 (c) Pill/Status·Fade raw 색 (d) Toggle·Field/Select는 외부 라이브러리 Semantic 연결 상태 (e) 시작 화면의 `시작하기`/`로그인` 버튼이 카드 하단이 아닌 단독 버튼인데 Figma 시안 형태 확인 필요.

---

## Step 2 — 2026-12-08 · 기술 스택 결정

### 프롬프트

> HTML/CSS/JS

### 결과

- 기술 스택: **순수 HTML / CSS / JavaScript** (빌드 도구·프레임워크 없음).
- 나머지 결정(PC 레이아웃, 규칙 충돌 처리, 데이터 처리, 애니메이션)은 사용자 확인 대기. 확인 전 코드 작성 안 함.

---

## Step 3 — 2026-12-08 · 남은 결정 확인 · PC 레이아웃 제안

### 프롬프트 (질문에 대한 답)

| 질문 | 답 |
|---|---|
| PC 화면 | PC용 넓은 레이아웃 |
| 규칙 충돌 | DESIGN.md 따름 |
| 데이터 | 목업 + localStorage |
| 연출 | 물결 애니메이션 + 시간대별 인사말 둘 다 |

### 결과 — 확정된 결정

- 스택: 순수 HTML / CSS / JS. 화면 전환은 해시 라우팅(`#/home` 등)으로 한 페이지 안에서 처리.
- 규칙 충돌은 DESIGN.md 기준:
  - 앱 이름 → `title/t1` (14/700)
  - 홈·루틴 CTA → WButton `Main / Large / CardBottom`, 그림자 없음
  - Pill/Status → `Surface/Glass/Primary`, `Border/Glass/Primary`, `Status/Active/Primary`, `Foreground/Inverse/Primary`
  - Fade 끝 색 → `window/750`
  - Toggle · Field/Select → 이 파일의 Semantic 토큰으로 연결
- 데이터: 서버 없음. 로그인·회원가입은 입력 검증 후 홈으로 이동(목업). 계정·설정값은 localStorage에 저장.
- 연출: Breath Mesh를 천천히 움직임(`prefers-reduced-motion`이면 정지). 인사말은 시간대별로 바뀜.

### 결과 — PC 레이아웃 제안 (시안 없음, 확인 대기)

브레이크포인트
- **모바일 (< 768px)**: Figma 그대로. 390 기준, 화면 폭에 맞춰 늘어남(최대 480px), 하단 곡선 탭.
- **태블릿 (768–1023px)**: 모바일 화면을 480px 폭으로 가운데 정렬, 양옆은 `window` 배경.
- **PC (≥ 1024px)**: 넓은 레이아웃 (아래).

PC 화면 구성
- **공통**: 하단 곡선 탭 대신 왼쪽 세로 내비(폭 240px). 맨 위 로고 + 앱 이름, 아래로 루틴·홈·설정. 알림(종)은 콘텐츠 오른쪽 위. 숲 일러스트 + 물결 메시는 콘텐츠 상단 전체 폭 배경으로 늘림. 콘텐츠 최대 폭 1120px.
- **시작 · 로그인 · 회원가입**: 2단. 왼쪽은 일러스트와 큰 헤드라인, 오른쪽은 400px 폭 폼 카드.
- **홈**: 왼쪽에 인사말 + Pill, 오른쪽에 `오늘의 명상` 카드(400px) + CTA.
- **루틴**: 상단 상태 타일 3개를 가로 배치, 아래 `오늘 밤의 흐름` 카드(최대 560px) + CTA.
- **설정**: 마스터-디테일 2단. 왼쪽 설정 목록(380px), 오른쪽에 알림 시간 / 배경 사운드 / 도움말 및 문의 / 앱 정보 상세 패널. 모바일에서는 지금처럼 별도 화면.
- **상태**: hover 시 버튼·행 밝기 변화, 키보드 focus 링은 `Border/Inverse/Primary` 2px. 토큰에 없는 값이라 임의 결정.

---

## Step 4 — 2026-12-08 · 구현 (HTML / CSS / JS)

### 프롬프트

> 네, 시작해

### 결과 — 파일 구성

| 파일 | 역할 |
|---|---|
| `index.html` | 10개 화면(시작·로그인·회원가입·홈·루틴·설정·알림 시간·배경 사운드·도움말 및 문의·앱 정보), PC 사이드 내비, 모바일 곡선 탭바, 토스트 |
| `css/tokens.css` | DESIGN.md 토큰 (Atomic `--palette-*` → Semantic). 화면 CSS는 Semantic만 사용 |
| `css/base.css` | 리셋, 텍스트 스타일 클래스(`.t-t1` 등), 앱 셸, focus 링 |
| `css/components.css` | Icon, Header, Scene, Pill/Status, WButton(4 Type × 2 Size × 2 Placement × Disabled), Card, Row, Toggle, Field/Select, Glass input, Checkbox, Radio, Slider, Day chip, Textarea, Tile, Tabbar |
| `css/screens.css` | 모바일(390×844) 화면 배치, Toast |
| `css/responsive.css` | 태블릿(768–1023 → 480px 가운데) / PC(≥1024) / 좁은 PC(1024–1279) |
| `js/app.js` | 해시 라우팅, localStorage 상태, 폼 검증, 설정 저장, 인사말, 토스트 |
| `assets/figma/*.svg` | Figma에서 받은 SVG 26개 (중복 제거) |
| `.claude/launch.json` | 미리보기용 로컬 정적 서버 설정 (localhost:5173) |

### 결과 — 규칙 적용

- 앱 이름: 모든 화면 `title/t1`(14/700).
- 홈·루틴 CTA: WButton `Main/Large/CardBottom`, 그림자 없음.
- Pill/Status: `Surface/Glass/Primary` · `Border/Glass/Primary` · `Status/Active/Primary` · `Foreground/Inverse/Primary`.
- Fade 끝 색: `window/750`. 화면 배경: `window/600 → 750(55%) → 900`.
- Toggle · Field/Select: 이 파일의 Semantic으로 다시 연결. Select 글자 색은 같은 이름 토큰 `Foreground/Neutral/Secondary`(#6B7C8C), 화살표는 `Icon/Neutral/Secondary`.
- Icon 컴포넌트(arrow-right, chevron-down)는 inline SVG(14×14, stroke 1)로 만들어 `currentColor`로 아이콘 토큰을 적용.
- 화면 CSS에서 raw 색 / Palette 직접 참조 0건 (grep 확인).

### 결과 — 구현 중 정한 것 (시안·규칙에 없음)

- **로고**: Figma 홈·설정 일러스트 SVG에 로고가 합쳐져 있어, 로고 없는 시작 화면 일러스트를 공통으로 쓰고 로고는 헤더에 별도 배치.
- **홈 인디케이터**(iOS 바): 기기 UI라 웹에서는 생략.
- **Field/Select 폰트**: 외부 라이브러리 `Asta Sans` 대신 Noto Sans KR 14/400. 간격 5·10px, 모서리 14px는 이 파일에 토큰이 없어 컴포넌트 값으로 둠.
- **입력란 모서리 16px, 카드 모서리 20px**: Figma 값 그대로. 모서리 토큰이 버튼 전용이라 토큰을 쓰지 않음.
- **Standalone Main 버튼 그림자**: Figma 인스턴스 값 유지(`0 6 10` 브랜드색 40%). CardBottom에는 없음.
- **Elevation/Raised/Small**: Figma 효과 스타일을 `--elevation-raised-small`로 추가(토글 손잡이).
- **요일 칩 꺼짐 상태**: `Surface/Neutral/Tertiary` + `Foreground/Neutral/Secondary`.
- **음량 슬라이더 손잡이**: 시안에 없어 흰 원 + 브랜드 테두리 추가.
- **오류 상태**: 테두리 `Foreground/Accent/Primary`, 메시지 `Foreground/Inverse/Tertiary`.
- **토스트**: `Surface/Inverse/Primary` + `Border/Glass/Primary`.
- **회원가입 버튼**: 약관 체크 전 Disabled.
- **명상 시작 / 이어하기, 알림, 비밀번호 찾기, 루틴 추가, 약관 링크**: 이동할 화면이 시안에 없어 토스트로 안내.
- **로그아웃 버튼**: 시안에 없음. 목업 흐름 확인용으로 설정 목록 아래에 작게 추가.
- **하단 탭 순서**: Figma처럼 활성 탭이 가운데(곡선 위)로 이동.
- **인사말**: 아침(5–11) / 오후(11–17) / 저녁(17–21, Figma 문구) / 밤(21–5).
- **로그인**: 형식만 검증하는 목업. 비밀번호는 저장하지 않음.

### 결과 — 검증 (브라우저, localhost:5173)

- 390×844: 10개 화면 Figma 시안과 비교. 홈 카드 위치 483px(시안 486), 인사말 100/137px(시안 100/136), Pill 190px(시안 190).
- 768×1024: 480px 가운데 정렬, 일러스트가 폭에 맞춰 커짐.
- 1024×768 · 1280×800: 사이드 내비 + 2단, 설정 목록 | 상세 분할 확인.
- 동작: 회원가입 검증 → 홈 이동, 요일/시간 변경 → 요약 문구 "평일마다 오후 9:00에 알려드려요.", 저장 후 설정 행 값 갱신, 토글·사운드·음량 저장, 탭 순서 변경. 콘솔 오류 없음.
- 확인 못 한 것: 실제 모바일 기기, Safari/Firefox, 스크린리더 읽기.

---

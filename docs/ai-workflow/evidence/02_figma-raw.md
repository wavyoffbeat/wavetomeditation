# 02 근거 — Figma 조회 기록

- 조회 시각: 2026-12-06 17:37–17:40 (KST)
- 파일 키: `RhLtguEHZKRGEbKpZ8hR8V`
- 조회 방식: 읽기 전용 (Figma 파일 수정 없음)

## 1. 문서의 페이지 목록

| Page id | 이름 | 이번 조사 범위 |
|---|---|---|
| 0:1 | Page 1 | 제외 |
| 2020:652 | waveformeditation | 제외 |
| 2053:647 | WFMv1 | 제외 (이전 버전으로 보임) |
| **2056:943** | **WFMv2** | **대상 (제공된 node-id)** |
| 2006:292 | 검색 | 제외 |

## 2. WFMv2 페이지 최상위 구조

| node | 이름 | 크기 | 비고 |
|---|---|---|---|
| 2056:944 | WaveToMeditate_Main_v2 | 390×844 | 홈 탭 활성 |
| 2056:1069 | WaveToMeditate_Page1_v2 | 390×844 | 루틴 탭 활성 |
| 2058:8 | WaveToMeditate_Settings_v2 | 390×844 | 설정 탭 활성 |
| 2064:627 | WButton (Component Set) | 781×744 | Variant 24개 |

화면 캡처: [main_v2.png](./02_figma-screens/main_v2.png) · [page1_v2.png](./02_figma-screens/page1_v2.png) · [settings_v2.png](./02_figma-screens/settings_v2.png)

## 3. 화면별 주요 레이어 좌표 (프레임 기준, 단위 px)

### 공통
| 레이어 | x | y | w × h |
|---|---|---|---|
| Night forest illustration (벡터 약 56개) | 0 | 0 | 390 × 480 |
| Fade | 0 | 350 | 390 × 130 |
| 로고 텍스트 "Wave To Meditate" | 52 | 54 | 129 × 18 |
| 로고 인물 벡터 (일러스트 안) | 25 | 49 | 20 × 25 |
| icon/bell | 344 | 54 | 22 × 22 |
| Bottom Nav (curved) | 0 | 694 | 390 × 150 |
| 내비 아이콘 calendar / home / sliders | 40 / 183 / 326 | 772 / 744 / 772 | 24 × 24 |

### Main_v2 (홈)
| 레이어 | x | y | w × h |
|---|---|---|---|
| Breath Mesh (벡터 24개) | 0 | **344** | 390 × 124 |
| Greeting 1 / 2 | 24 | 100 / 136 | 181·206 × 31 |
| Pill/Status (instance) | 24 | 190 | 172 × 30 |
| Card / 오늘의 명상 | 24 | 486 | 342 × 104 |
| Button/Primary-CardBottom (**예전 버튼 instance**) | 24 | 590 | 342 × 50 |
| 활성 점 | 192 | 731 | 6 × 6 |

### Page1_v2 (루틴)
| 레이어 | x | y | w × h |
|---|---|---|---|
| Breath Mesh | 0 | **262** | 390 × 124 |
| Pill/Status | 24 | 190 | 174 × 30 |
| Body state tiles (타일 3개, 간격 12) | 24 | 380 | 342 × 80 (타일 106 × 80) |
| Card / 오늘 밤의 흐름 | 24 | 472 | 342 × 146 |
| Button/Primary-CardBottom (**예전 버튼 instance**) | 24 | 618 | 342 × 50 |

### Settings_v2 (설정)
| 레이어 | x | y | w × h |
|---|---|---|---|
| Breath Mesh | — | — | **없음** |
| Settings introduction | 24 | 100 | 342 × 55 |
| Settings groups (그룹 3개, 간격 12) | 24 | 179 | 342 × 478 |
| 행 높이 | — | — | 60 (설명 있음) · 44 · 48 |
| Switch / On · Off (instance) | — | — | 60 × 28 |
| 화살표 instance ("Open …") | — | — | 14 × 14 |

메모: 메타데이터상 Switch 좌표가 행마다 다르게 나옴(x 302 / 242). 캡처에서는 모두 오른쪽 끝에 맞춰 보이므로 Auto Layout 처리로 추정하며, 원본 확인이 필요함.

## 4. 화면별 변수·스타일 (get_variable_defs 원본 요약)

### Main_v2
- 색: `foreground-inverse-primary`, `icon-inverse-primary`, `foreground-accent-primary`, `foreground-neutral-secondary`, `foreground-neutral-primary`, `surface-neutral-primary`, `icon-inverse-inactive`, `icon-brand-primary`, `status-active-primary`
- 글꼴 스타일: `head/h1`, `head/h2`, `inside/i1`, `inside/i2`, `inside/i3`, `button/b3`

### Page1_v2
- Main_v2 항목 + `foreground-inverse-secondary`, `surface-glass-primary`, `border-glass-primary`, `icon-brand-secondary`, `foreground-brand-primary`, `border-neutral-secondary`, `status-live-primary`, `border-inverse-primary`, `surface-neutral-secondary`, `icon-neutral-disabled`, `foreground-neutral-disabled`

### Settings_v2
- 색: `foreground-inverse-tertiary` 등 공통 항목 + **`border-neutral-strong` (#c2cddd)**, `border-neutral-subtle` (#eaf0f3)
- 여백·모서리: **`spacing-scale-05` (5)**, **`spacing-scale-10` (10)**, **`radius-control-full` (9999)**
- 효과 스타일: **`Elevation/Raised/Small`** (DROP_SHADOW #00000038, y1, radius 3)
- 굵게 표시한 항목은 DESIGN.md와 토큰 계획 v1의 등록 Collection 목록에 없는 이름임. 단, `radius-control-full`은 토큰 계획 v1에 미등록 계획(`Radius/Control/Full` 9999)으로 적혀 있음

### WButton
- 색: `surface-brand-primary`, `surface-neutral-secondary`, `surface-neutral-disabled`, `foreground-*`, `border-neutral-primary`, `border-neutral-secondary`
- Layout: `spacing-button-gap` 4, `spacing-button-inset-large` 24, `spacing-button-inset-small` 14, `radius-button-large` 20, `radius-button-small` 16
- 글꼴 스타일: `button/b3`, `inside/i2`

### 글꼴 스타일 원본 값
| 스타일 | 글꼴 | 크기 | 굵기 | lineHeight | 자간 |
|---|---|---|---|---|---|
| head/h1 | Noto Sans KR | 26 | 400 | 100 | 0 |
| head/h2 | Noto Sans KR | 26 | 700 | 100 | 0 |
| inside/i1 | Noto Sans KR | 15 | 700 | 100 | 0 |
| inside/i2 | Noto Sans KR | 12 | 500 | 100 | 0 |
| inside/i3 | Noto Sans KR | 11 | 400 | 100 | 0 |
| button/b3 | Noto Sans KR | 15 | 700 | 100 | 0 |

메모: lineHeight가 `100`으로 반환됨(단위 미표시, 100%로 추정). 토큰 계획 v1은 "줄높이 지정값 없음(auto)"으로 적고 있어 서로 다름.

## 5. 디자인 시스템 라이브러리 검색

- 검색어: `spacing scale`(변수), `border neutral strong`(변수), `Switch`(컴포넌트), `Elevation Raised Small`(스타일)
- 결과: 모두 0건. 게시된 라이브러리에는 없으며, 이 파일의 로컬 항목이거나 다른 출처로 추정됨.

## 6. 모션

- 메타데이터에 `hasMotion` 표시가 있는 레이어 없음 → Figma 안에 정의된 애니메이션은 확인되지 않음.
- 프로토타입 연결(화면 전환, 클릭 동작)은 이번 조회 도구로 확인하지 못함.

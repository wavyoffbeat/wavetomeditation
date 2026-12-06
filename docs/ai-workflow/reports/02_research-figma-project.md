# 02 Figma·프로젝트 조사 — 보고서

- 단계 번호: 02
- 단계 성격: 조사 (문서 기록만, 구현 코드 수정 없음)
- 작성 시각: 2026-12-06 (KST)
- 프롬프트 원문: [../prompts/02_research-figma-project.md](../prompts/02_research-figma-project.md)
- 조사 대상: Figma 페이지 `WFMv2`(node 2056:943) — 화면 3개와 WButton 세트, 로컬 폴더 `wavetomeditation`, Claude 프로젝트 문서 5개

## 결과

### 요약

- Figma `WFMv2`는 **390×844 모바일 화면 3개**(홈 · 루틴 · 설정)와 **WButton 컴포넌트 세트(Variant 24개)**로 구성됩니다.
- 화면의 단색은 대부분 Semantic 변수에 연결돼 있습니다. 다만 **설정 화면에는 DESIGN.md의 등록 목록에 없는 변수 이름 4개와 효과 스타일 1개**가 남아 있습니다.
- 홈·루틴 화면의 하단 버튼은 아직 **WButton이 아니라 예전 컴포넌트 `Button/Primary-CardBottom`**입니다.
- 로컬 프로젝트 폴더에는 **코드가 하나도 없습니다**. 기술 스택과 재사용 코드는 Claude 프로젝트 문서에만 적혀 있고 실물은 확인하지 못했습니다.
- 반응형 기준(다른 화면 크기), 인터랙션(전환, 눌림, 포커스, 모션) 정의는 **Figma에서 확인되지 않았습니다**.

### 1. 레이아웃 · 그리드

| 항목 | 내용 |
|---|---|
| 화면 크기 | 390 × 844, 세 화면 동일 |
| 좌우 여백 | 24 (콘텐츠 폭 342) |
| 세로 구역 | 헤더 y54 → 본문 시작 y100 → 배경 일러스트 0–480 → 카드 영역 → 하단 내비 y694–844 (높이 150) |
| 레이어 순서 | 배경 일러스트 → Breath Mesh → Fade(y350, 높이 130) → 텍스트·카드 → 하단 내비 |
| Breath Mesh 위치 | 홈 y344, 루틴 y262, 설정 없음 (화면마다 다름) |
| 카드·버튼 결합 | 흰 카드(위 두 모서리 둥금) 바로 아래에 CardBottom 버튼(아래 두 모서리 둥금)이 붙어 한 덩어리 |
| 그리드 | Figma Layout Grid 설정은 이번 조회로 확인되지 않음. 실제 정렬 기준은 좌우 24 여백 + 342 단일 열. 루틴의 타일은 3열(106 × 3 + 간격 12 × 2 = 342) |

### 2. 컬러

| 구분 | 내용 |
|---|---|
| 구조 | Atomic `Palette`(26) → Semantic(27) 2층. 화면과 코드에서는 Semantic만 사용 (DESIGN.md 규칙) |
| 배경 | 남색 그라데이션 `Background/Brand/Primary` (Navy 600→750→900) — Paint Style **미등록** |
| 주 색 | 청록 `Surface/Brand/Primary` #19C6D1 (Main 버튼, 스위치 On), `Icon/Brand/Primary` #2FD3D8 (활성 아이콘·점) |
| 강조 | 보라 `Foreground/Accent/Primary` #7C6CF0 (카드·그룹 라벨과 앞 점) |
| 상태 | Live 초록 #3DDC84, 비활성·예정은 Disabled 색 |
| 유리 효과 | 필·타일: 흰색 10% 배경 + 흰색 16% 테두리 + 배경 흐림 10 |
| 화면별 사용 | 홈 9개, 루틴 20개, 설정은 공통 항목 + `border-neutral-subtle` + 승인 목록에 없는 `border-neutral-strong` |
| 미연결 | 카드 원 안 인물 그래픽의 흰색, 그라데이션 3종 |

### 3. 폰트

| 스타일 | 크기 / 굵기 | 쓰인 곳 |
|---|---|---|
| head/h1 | 26 / Regular | 인사말 첫 줄 |
| head/h2 | 26 / Bold | 인사말 둘째 줄, 설정 제목 |
| inside/i1 | 15 / Bold | 로고, 카드 제목, 타일 값, 설정 행 제목 |
| inside/i2 | 12 / Medium | 필, 라벨, 보조문구, 시간, 설정 값, Small 버튼 |
| inside/i3 | 11 / Regular | 타일 라벨, 내비 라벨, 설정 행 설명 |
| button/b3 | 15 / Bold | Large 버튼 |

- 글꼴은 모두 **Noto Sans KR**, 자간 0.
- DESIGN.md에는 `title/t1`, `inside/i4`, `button/b1`, `button/b2`도 있지만 세 화면에서는 쓰이지 않습니다.
- 줄높이: Figma는 `100`(100%로 추정), 토큰 계획 v1은 "auto"라고 적고 있어 **값이 다릅니다**.
- 토큰 계획의 Typography 이름(`Text/Display/Regular` 등)과 Figma Text Style 이름(`head/h1` 등)이 **서로 다른 체계**입니다.

### 4. 간격

| 구분 | 값 | 상태 |
|---|---|---|
| 버튼 안 여백·간격 | Large 24 · Small 14 · 아이콘–글자 4 | Figma 변수 등록 (`Layout`) |
| 버튼 모서리 | Large 20 · Small 16 | Figma 변수 등록 |
| 화면 좌우 | 24 | 미등록 (`Spacing/Screen/Horizontal`) |
| 흰 카드 안쪽 | 좌 21 · 우 20 · 위 14 | 미등록 |
| 설정 그룹 안쪽 | 좌우 20 · 위 16 · 아래 8 | 미등록 |
| 요소 사이 | 타일·카드·그룹 사이 12, 아이콘 원–글자 14 | 미등록 |
| 설정 화면 | `spacing-scale-05`(5), `spacing-scale-10`(10), `radius-control-full`(9999) | Figma에 있으나 **DESIGN.md·등록 목록에 없는 이름** (`radius-control-full`만 토큰 계획에 미등록 계획으로 있음) |

화면용 간격 24종과 모서리 3종은 토큰 계획 v1에 표로 정리돼 있으나 Figma 변수로는 등록되지 않았습니다.

### 5. 컴포넌트

| 컴포넌트 | 형태 | 쓰인 화면 | 상태 |
|---|---|---|---|
| WButton | Component Set, Type 4 × Size 2 × Placement 2 × State 2 = 24 Variant | 화면에는 아직 없음 | 계약 문서 있음 (v0.1.0) |
| Button/Primary-CardBottom | 예전 버튼 | 홈, 루틴 | WButton으로 교체 예정이나 미교체 |
| Pill/Status | Instance | 홈, 루틴 | 원본 색 변수 미연결 |
| Switch / On · Off | Instance | 설정 (3곳) | 원본 색 변수 미연결, 미승인 변수 사용 |
| 화살표 ("Open …") | Instance, 14 × 14 | 설정 (4곳) | — |
| 카드, 타일, 설정 그룹·행, 하단 내비, 헤더 | 일반 Frame (컴포넌트 아님) | 각 화면 | 재사용하려면 컴포넌트화 필요 |

### 6. 이미지 · 아이콘

| 구분 | 내용 |
|---|---|
| 배경 일러스트 | `Night forest illustration` 390 × 480. 별 점(작은 벡터 약 45개) + 산·숲·물결 벡터로 구성. 세 화면 공통 |
| Breath Mesh | 물결선 벡터 24개, 390 × 124. 홈·루틴만 |
| 하단 내비 배경 | 가운데가 솟은 곡선 + 별 점 |
| 인물 그래픽 | 로고(20 × 25)와 카드 아이콘 원 안(22 × 27). 노란 그림자는 카드 원 안 인물에만 |
| 아이콘 | bell 22, calendar·home·sliders 24, waves·heart·moon 20, plus·arrow-right 14, circle-plus(버튼 기본값) — 선 아이콘, 선 두께 1–1.8 |
| 형식 | 모두 벡터. 비트맵 이미지는 확인되지 않음 |

### 7. 인터랙션

화면에서 **눌러야 하는 것으로 보이는 요소**는 다음과 같습니다. Figma에서 동작 정의(프로토타입, 모션)는 확인되지 않았습니다.

| 요소 | 위치 | 예상 동작 (추정) |
|---|---|---|
| 하단 내비 3탭 | 공통 | 홈 · 루틴 · 설정 전환. 활성 탭만 라벨과 청록 점 표시, 홈 아이콘은 곡선 위로 올라와 있음 |
| 종 아이콘 | 공통 헤더 | 알림 화면 또는 패널 열기 |
| "명상 시작하기" / "숨결 명상 이어하기" | 홈 / 루틴 | 명상 재생 화면으로 이동 (대상 화면 없음) |
| "+ 추가" | 루틴 카드 | 루틴 항목 추가 (대상 화면 없음) |
| 스위치 3개 | 설정 | On/Off 전환 |
| 화살표 행 4개 | 설정 | 하위 화면 열기 (대상 화면 없음) |
| Breath Mesh, Live dot | 홈·루틴 | 호흡·진행 상태 애니메이션 가능성 (정의 없음) |

### 8. 반응형

- Figma에는 **390 × 844 한 가지 크기**만 있습니다. 태블릿·데스크톱·작은 휴대폰 화면, 가로 모드는 없습니다.
- 반응형 관련 규칙은 WButton 계약의 "CardBottom은 부모 폭 100%" 한 줄뿐입니다.
- 높이가 844보다 짧을 때 하단 내비(150)와 카드 영역이 겹치는지, 스크롤되는지 정의가 없습니다. 루틴 화면은 버튼 아래 끝(y668)과 내비 시작(y694) 사이가 26뿐입니다.

### 9. 기술 스택 · 폴더 구조 · MD 규칙 · 재사용 코드

| 항목 | 확인 결과 |
|---|---|
| 로컬 폴더 | `docs/ai-workflow/` 기록 문서만 있음. 코드·설정·자산 파일 없음, Git 없음 |
| 기술 스택 (문서상) | React + TypeScript, npm 스크립트 `typecheck` · `check` · `demo` · `tokens` |
| 폴더 구조 (문서상) | `src/tokens/`, `src/components/WButton/`, `tokens/figma-variables.json`, `scripts/check-contract.mjs`, `tests/types.test.tsx`, `demo/index.html` |
| 재사용 코드 (문서상) | WButton 컴포넌트, 토큰 CSS 2개, 아이콘 2개(`CirclePlusIcon`, `ArrowRightIcon`), 계약 검사 스크립트 |
| MD 규칙 | `CLAUDE.md`: UI 작업 전 DESIGN.md를 읽고 4가지(핵심 행동, 적용 규칙, 임의로 정할 것, 충돌)를 보고한 뒤 확인을 받고 나서 코드 작성. `DESIGN.md`: Semantic 이름만 사용, Palette 직접 사용 금지, WButton만 사용, Main은 화면당 1개 등 |
| 문서에 없는 것 | 빌드 도구·번들러, 라우팅, 상태 관리, 테스트 러너, 폰트 로딩 방식, 배포 대상 |

### 10. 확인된 사실 · 추정 · 누락 정보 · 위험 요소

#### 확인된 사실

| # | 내용 | 근거 |
|---|---|---|
| F1 | WFMv2에 390 × 844 화면 3개와 WButton 세트(24 Variant)가 있다 | Figma 메타데이터 |
| F2 | 좌우 여백 24, 콘텐츠 폭 342, 하단 내비 높이 150 | Figma 좌표 |
| F3 | 글꼴은 Noto Sans KR 한 가지, Text Style 6개가 화면에 쓰인다 | 변수 조회 |
| F4 | 홈·루틴의 하단 버튼은 예전 컴포넌트 `Button/Primary-CardBottom`이다 | 메타데이터 instance 이름 |
| F5 | 설정 화면에 DESIGN.md와 등록 Collection(Atomic·Semantic·Layout) 목록에 없는 변수 `spacing-scale-05`, `spacing-scale-10`, `radius-control-full`, `border-neutral-strong`과 효과 스타일 `Elevation/Raised/Small`이 쓰인다. 이 중 `radius-control-full`은 토큰 계획 v1에 "미등록 계획"(`Radius/Control/Full`)으로만 있다 | 변수 조회 + DESIGN.md + 토큰 계획 v1 |
| F6 | `border-neutral-strong`(#C2CDDD)은 승인된 `Border/Neutral/Primary`와 값이 같다 | 변수 조회 + DESIGN.md |
| F7 | Breath Mesh 위치가 홈 y344, 루틴 y262로 다르고 설정에는 없다 | Figma 좌표 |
| F8 | 그라데이션 3종, 화면용 간격·모서리, Dimension, Elevation은 Figma 변수·스타일로 등록되지 않았다 | 토큰 계획 v1 |
| F9 | Figma 안에 모션이 정의된 레이어는 없다 | 메타데이터 (`hasMotion` 없음) |
| F10 | 로컬 프로젝트 폴더에는 코드가 없다 | 폴더 목록 조회 |
| F11 | WButton 색 대비가 WCAG AA에 못 미친다 (Main 글자 2.09 : 1 등) | WButton 계약 6장 |

#### 추정

| # | 내용 | 추정 이유 | 확인 방법 |
|---|---|---|---|
| E1 | 미승인 변수들은 Switch 컴포넌트 원본에서 들어온 예전 이름이다 | 설정 화면에만 나오고, 토큰 계획에 "Switch 원본 미연결"이라고 적혀 있음 | Switch 원본 레이어의 변수 연결 확인 |
| E2 | Text Style lineHeight `100`은 100%다 | 단위가 반환되지 않음 | Figma에서 Text Style 직접 확인 |
| E3 | Breath Mesh와 Live dot은 애니메이션 대상이다 | 이름(호흡, Live)과 서비스 성격 | 디자이너 확인 |
| E4 | 아이콘은 Lucide 계열 선 아이콘이다 | 모양과 선 두께 | 원본 출처 확인 |
| E5 | 코드 패키지는 다른 위치(다른 폴더 또는 저장소)에 있다 | 문서가 구체적인 경로·명령을 적고 있음 | 사용자 확인 |
| E6 | Settings의 Switch 좌표 차이는 Auto Layout 처리 결과로 화면에는 문제없다 | 캡처에서는 정렬돼 보임 | Figma에서 레이어 확인 |

#### 누락 정보

| # | 내용 | 영향 |
|---|---|---|
| M1 | 반응형 기준 (작은·큰 화면, 가로 모드, 짧은 높이에서의 스크롤) | 레이아웃 구현 방식을 정할 수 없음 |
| M2 | 인터랙션 정의 (탭 전환, 버튼 눌림·호버·포커스, 스위치 전환, 모션) | 상태와 애니메이션을 임의로 정해야 함 |
| M3 | 이동 대상 화면 (명상 재생, 알림, 추가, 설정 하위 화면) | 라우팅 범위 미정 |
| M4 | 코드 패키지 실물과 기술 스택 세부 (빌드 도구, 라우팅, 상태 관리, 테스트) | 재사용 가능 여부 판단 불가 |
| M5 | 이미지·아이콘 내보내기 형식과 원본 출처 (SVG 묶음, 아이콘 라이브러리) | 자산 준비 방식 미정 |
| M6 | 폰트 로딩 방식 (Noto Sans KR 웹폰트 호스팅·서브셋) | 성능과 저작권 처리 |
| M7 | 실제 데이터 규칙 (인사말 시간대별 문구, 상태 필·타일 값의 출처, 루틴 항목 수 상한) | 콘텐츠가 늘거나 바뀔 때 레이아웃 보장 불가 |
| M8 | 제품 인상(톤) 정의 — DESIGN.md에 "승인된 정의 없음"으로 적혀 있음 | 새 화면 판단 기준 부족 |
| M9 | Figma Layout Grid 설정 | 그리드 기준을 좌표로만 추정 |

#### 위험 요소

| # | 위험 | 가능성 · 영향 | 대응 제안 |
|---|---|---|---|
| R1 | 코드 패키지가 없어 문서상 재사용 코드를 쓸 수 없음 | 높음 · 높음 | 코드 위치를 받거나, 새로 만들지 결정 |
| R2 | 설정 화면의 미승인 변수가 코드 토큰 이름과 어긋남 (`border-neutral-strong` vs `border-neutral-primary`) | 높음 · 중간 | Switch 원본을 승인 변수로 다시 연결하거나 이름 대응표 작성 |
| R3 | 예전 버튼과 WButton이 함께 존재해 화면 구현 시 어느 쪽을 따를지 혼동 | 중간 · 중간 | 화면 구현은 WButton 기준으로 한다고 결정 |
| R4 | 청록·흰색 조합 대비 부족 (접근성 AA 미달) | 확정 · 높음 | 더 어두운 청록 단계 추가 여부 결정 (토큰 변경) |
| R5 | 고정 높이 화면을 그대로 옮기면 짧은 화면에서 카드와 내비가 겹침 | 중간 · 높음 | 스크롤 영역과 고정 영역 규칙 결정 |
| R6 | 미등록 토큰(그라데이션, 화면 간격, 줄높이)을 코드에서 임의로 만들면 Figma와 어긋남 | 중간 · 중간 | `pending-tokens.css`처럼 미등록 표시를 붙여 관리 |
| R7 | 줄높이 값이 문서와 Figma에서 다름 | 중간 · 낮음 | Figma 기준으로 통일 후 토큰 계획 갱신 |
| R8 | 포커스 표시·긴 라벨·글자 확대 처리 규칙 없음 | 중간 · 중간 | WButton 계약 7장의 미충족 항목 우선순위대로 결정 |
| R9 | 승인 문서들이 로컬 폴더에 없어 오프라인·Git 기록에서 규칙을 확인할 수 없음 | 중간 · 중간 | 문서를 로컬에 복사할지 결정 (01 미해결 1번과 같음) |

## 근거

- Figma 조회 기록: [../evidence/02_figma-raw.md](../evidence/02_figma-raw.md)
- 화면 캡처: [main_v2](../evidence/02_figma-screens/main_v2.png) · [page1_v2](../evidence/02_figma-screens/page1_v2.png) · [settings_v2](../evidence/02_figma-screens/settings_v2.png)
- 로컬 폴더와 기존 문서 확인: [../evidence/02_project-check.md](../evidence/02_project-check.md)
- 참고한 Claude 프로젝트 문서: `CLAUDE.md`, `DESIGN.md`, `index.md`, `WButton_계약.md`, `디자인시스템_토큰계획_v1.md` (읽기만 함)
- 수정하지 않은 것: Figma 파일, Claude 프로젝트 문서, 구현 코드 (로컬에 코드 없음)

## 미해결 사항

다음 단계(결정 또는 구현 계획)로 가기 전에 정해야 할 것입니다.

1. **코드 패키지 위치:** 문서에 적힌 React + TypeScript 코드(WButton, 토큰 CSS, 검사 스크립트)가 어디 있는지, 아니면 이 폴더에서 새로 만들지 (R1, M4)
2. **설정 화면 미승인 변수 처리:** Figma의 Switch 원본을 승인 변수로 다시 연결할지, 코드에서 이름 대응표로 처리할지 (R2)
3. **반응형 범위:** 390 기준 모바일만 할지, 작은·큰 화면과 짧은 높이 처리 규칙을 정할지 (M1, R5)
4. **인터랙션 범위:** 세 화면 사이 탭 전환만 할지, 이동 대상 화면과 모션까지 포함할지 (M2, M3)
5. **접근성 대비:** 청록 대비 문제를 구현 전에 토큰으로 해결할지, 알려진 문제로 두고 진행할지 (R4)
6. **01 단계 미해결 3건**도 아직 답이 없습니다 (프로젝트 문서 복사, 계정명 가림, 로컬 Git 시점)

## 승인 상태

- 상태: **승인 대기**
- 승인자: (사용자)
- 승인 일시: —
- 비고: 승인 전에는 구현 코드를 만들거나 수정하지 않습니다.

## 추가 기록 (2026-12-06 17:45)

- 미해결 사항 1–5에 대한 사용자 답을 받았습니다. 결정 내용은 [03 결정 보고서](./03_decisions.md)에 기록했습니다.
- 대비를 다시 계산하는 과정에서 이 보고서에 없던 미달 항목 2개를 찾았습니다: 보조문구 `Foreground/Neutral/Secondary` 4.30 : 1, 라벨 `Foreground/Accent/Primary` 3.99 : 1 (기준 4.5). 위 F11과 R4의 범위가 이만큼 넓어집니다. → [03 대비 계산](../evidence/03_contrast-calc.md)
- 승인 상태는 사용자 승인 표시가 없어 그대로 둡니다.

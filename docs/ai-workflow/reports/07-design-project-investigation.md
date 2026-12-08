# 07 · 보고 — Figma 디자인 · 프로젝트 조사

- 프롬프트: [../prompts/07-design-project-investigation.md](../prompts/07-design-project-investigation.md)
- 단계 유형: 조사 (문서 기록만, 구현 코드 수정 없음)
- 조사 방법: Figma MCP(`get_metadata`, `get_design_context`, `get_variable_defs`, `get_screenshot`), 프로젝트 파일 목록·검색. 01·04 단계 결과를 다시 확인하고 WButton 계약(`2064:627`)과 설정 화면 변수를 새로 조회함.

---

## 1. 레이아웃 · 그리드 · 컬러 · 폰트 · 간격 · 컴포넌트

### 레이아웃
- 프레임 10개 모두 **390×844** 모바일. 좌우 여백 **24px**, 콘텐츠 폭 **342px**.
- 공통 구조:
  - 위에서부터 숲 일러스트(390×480), 헤더(top 48, 높이 44), 본문, 하단 곡선 탭(top 694, 높이 150).
  - 인증 3화면은 하단 탭이 없고, 푸터(높이 100)와 홈 인디케이터가 있음.
- 홈·루틴은 절대 위치. 인증·설정·상세 화면은 Auto Layout(세로, gap 지정).

### 그리드
- Figma 프레임에서 레이아웃 그리드(columns/rows) 정보가 **조회되지 않음**. 도구 응답에도 없음.
- 실제 배치 기준은 "24px 여백 + 342px 단일 열".

### 컬러 (DESIGN.md · Figma 변수 대조)
- Figma 변수 이름·값이 DESIGN.md Semantic과 일치. 설정 화면 확인값:
  - `foreground-neutral-primary #12324A`, `foreground-inverse-tertiary #C0D8E0`
  - `icon-inverse-inactive #7FA3B8`, `status-active-primary #2FD3D8`
  - `border-neutral-subtle #EAF0F3`, `surface-neutral-primary #FFFFFF`
- DESIGN.md에 없는 변수:
  - `spacing-scale-05 (5)`, `spacing-scale-10 (10)`, `radius-control-large (14)`, `radius-control-full (9999)`
  - 효과 스타일 `Elevation/Raised/Small`(0 1 3 #00000038)
- raw 색 3곳: 구버전 `Button/Primary-CardBottom`, `Pill/Status`, Fade 그라데이션.

### 폰트
- Noto Sans KR 400/500/700. 텍스트 스타일 `title/t1`, `head/h1·h2`, `inside/i1~i4`, `button/b2·b3`.
- Figma 스타일의 `lineHeight: 100`과 DESIGN.md "행간 AUTO" 표기가 다름. 생성 코드는 `leading-normal`로 나옴.
- Field/Select만 외부 라이브러리 스타일 `Body/Medium`(Asta Sans 14/400, 행간 1.5, 자간 -0.28)을 씀.

### 간격 (관찰값)
- 버튼: 안쪽 좌우 여백 24px / 14px, 아이콘 간격 4px (토큰).
- 화면 수직 gap: 8 · 10 · 12 · 16 · 20 · 24 · 32px.
- 카드 안쪽 여백: 16·20·20 또는 16·20·8. 카드 모서리 20px. 입력란 높이 52px, 모서리 16px.
- 간격 토큰은 버튼 전용. 나머지 값은 토큰이 없음.

### 컴포넌트
| 컴포넌트 | 계약 노드 | 확인 내용 |
|---|---|---|
| WButton | 2064:627 | 4 Type × 2 Size × 2 Placement × 2 State = 24 변형. Large 높이 50·모서리 20·`button/b3`, Small 높이 32·모서리 16·`inside/i2`. 앞뒤 아이콘 슬롯: Large 20px, Small 14px |
| Icon | 2004:107 / 110 / 115 | 14×14, stroke 1 |
| Pill/Status | 2055:887 | 원본이 캔버스에서 떨어져 있음 (DESIGN.md) |
| Toggle | 2004:343 | 60×28, 손잡이 22, 켜짐은 브랜드 면, 꺼짐은 `Surface/Neutral/Disabled` 면, 테두리는 `Border/Neutral/Primary` |
| Field/Select | 2004:356 | 높이 32, 모서리 14, 외부 라이브러리 토큰·폰트 |
| Button/Primary-CardBottom (구버전) | 2055:886 | 홈·루틴에 아직 사용 중, 그림자 있음 |

**WButton 계약 상세 (이번에 새로 확인)**

| 변형 | 면 | 테두리 | 글자 | 그림자 |
|---|---|---|---|---|
| Main Default | `Surface/Brand/Primary` | 면과 같음 | `Foreground/Inverse/Primary` | 있음 (`0 6 10` 브랜드 40%) — **CardBottom 포함** |
| Alternative Default | `Surface/Neutral/Secondary` | 면과 같음 | `Foreground/Neutral/Primary` | 없음 |
| Outlined Default | 없음 | **`Border/Neutral/Primary`** | `Foreground/Brand/Primary` | 없음 |
| Outlined Disabled | 없음 | `Border/Neutral/Secondary` | `Foreground/Neutral/Disabled` | 없음 |
| Ghost | 없음 | 없음 | `Foreground/Brand/Primary` | 없음 |
| Main·Alt Disabled | `Surface/Neutral/Disabled` | 면과 같음 | `Foreground/Neutral/Disabled` | 없음 |

---

## 2. 이미지 · 아이콘 · 인터랙션 · 반응형

| 구분 | 확인 내용 |
|---|---|
| 이미지 | 래스터 없음. 전부 SVG (숲 일러스트, Breath Mesh, 곡선 탭 배경, 로고, 아바타). 홈·설정 일러스트에는 로고가 합쳐져 있고, 시작 화면 일러스트에는 로고가 없음 |
| 아이콘 | 비컴포넌트: bell 22, home·calendar·sliders 24(활성/비활성 2색), waves·heart·moon 20, plus 14. 컴포넌트: arrow-right, chevron-down, circle-plus |
| 인터랙션 | 시안에서 상호작용 요소는 확인됨: 버튼, 링크, 입력, 표시/숨김, 체크박스, 토글, Select, 요일 선택, 라디오, 음량, 탭. 프로토타입 연결(화면 이동·전환 효과)은 **조회하지 않음 / 도구로 확인 불가** |
| 상태 | 시안에 있는 상태: WButton Default·Disabled, Toggle On·Off, 라디오 선택·미선택, 요일 선택, 체크박스 미선택. hover·focus·pressed·오류·로딩 상태는 **없음** |
| 반응형 | Figma에 모바일 390 한 가지뿐. 태블릿·PC 시안 **없음**. 반응형 규칙은 03 단계 결정으로 대체함 |
| 동작 | 홈·루틴의 하단 탭은 활성 탭이 가운데(곡선 위)로 이동함 (프레임 3개 비교로 확인) |

---

## 3. 기술 스택 · 폴더 구조 · MD 규칙 · 재사용 코드

### 기술 스택
- 순수 HTML / CSS / JavaScript (02 결정). 빌드 도구·패키지·`package.json` 없음. git 저장소 아님.
- 외부 의존: Google Fonts(Noto Sans KR) `<link>` 1건. 06 결정으로 프로젝트 포함 예정.
- 실행: `.claude/launch.json` → PowerShell 정적 서버(localhost:5173). 스크립트는 프로젝트 밖에 있음(U-2).

### 폴더 구조
```text
wavetomeditation/
├─ CLAUDE.md          작업 규칙 (UI 전 DESIGN.md 확인 → 4항목 보고 → 확인 후 코드)
├─ DESIGN.md          디자인 시스템 규칙
├─ WORKLOG.md         01–04 원본 기록 (보존)
├─ index.html         612줄 · 화면 10개 + 사이드 내비 + 탭바
├─ css/               tokens 91 · base 63 · components 520 · screens 183 · responsive 207 줄
├─ js/app.js          349줄 · 라우팅, 상태, 폼, 설정
├─ assets/figma/      SVG 26개
├─ .claude/launch.json
└─ docs/ai-workflow/  README · prompts · reports · evidence
```

### 기존 MD 규칙
- `CLAUDE.md`: UI 작업 전 4항목 보고 후 확인을 기다림.
- `DESIGN.md`:
  - Semantic 토큰만 쓰고, raw 색과 Palette 직접 연결은 금지.
  - 앱 이름은 `title/t1`. 카드 하단 CTA는 WButton `Main/Large/CardBottom`이고 그림자 없음.
  - Icon 14×14·stroke 1 규격은 컴포넌트에만 적용.
  - Toggle·Field/Select는 이 파일의 Semantic으로 다시 연결.
- `docs/ai-workflow/README.md`: 번호별 프롬프트·보고 작성, 조사 단계는 문서만, GitHub는 최종 검증 후.

### 재사용 가능한 코드
| 대상 | 위치 | 재사용 방법 |
|---|---|---|
| 토큰 전체 | `css/tokens.css` | 새 화면(명상 진행)도 그대로 사용 |
| WButton | `components.css` `.wbtn*` | 4 Type·2 Size·2 Placement·Disabled 모두 있음. 단 Outlined 테두리는 계약과 다름 (아래 위험 R-1) |
| Scene(일러스트+메시) | `.scene*` + `forest.svg`·`mesh.svg` | 명상 진행 화면 배경으로 재사용 가능 |
| Pill, Card, Row, Toggle, Select, Radio, Slider, Tile | `components.css` | 그대로 사용 |
| 라우팅·상태·토스트 | `js/app.js` `ROUTES`, `state`, `toast()` | 라우트 추가만으로 새 화면 연결 가능 |
| 반응형 셸 | `responsive.css` | 사이드 내비·2단 그리드 재사용 |

---

## 4. 확인된 사실 · 추정 · 누락 정보 · 위험 요소

### 확인된 사실
| # | 사실 | 근거 |
|---|---|---|
| F-1 | 화면 10개 모두 390×844, PC·태블릿 시안 없음 | `get_metadata`, [캔버스 캡처](../evidence/01-figma/00-canvas-WFMv2.png) |
| F-2 | Figma 변수 이름·값이 DESIGN.md Semantic과 일치 | `get_variable_defs` (2058:8) |
| F-3 | DESIGN.md에 없는 변수 4개 + 효과 스타일 1개가 쓰임 | 같은 조회 |
| F-4 | WButton 계약의 Outlined 테두리는 `Border/Neutral/Primary` | `get_design_context` (2064:627) |
| F-5 | WButton 계약의 Main은 CardBottom 포함 모든 Default에 그림자가 있음 | 같은 조회 |
| F-6 | 홈·루틴은 구버전 `Button/Primary-CardBottom`을 아직 씀 | 01 조회 |
| F-7 | Field/Select는 외부 라이브러리 폰트(Asta Sans)·토큰 사용 | 07 상세 화면 조회 |
| F-8 | 레이아웃 그리드 정보는 도구 응답에 없음 | 전 조회 |
| F-9 | 이미지 자산은 전부 SVG, 26개를 프로젝트에 보관 | `assets/figma/` |
| F-10 | 활성 탭이 가운데로 이동하는 하단 탭 | 프레임 3개 비교 |
| F-11 | 구현 화면 CSS의 raw 색·Palette 직접 참조 0건 | 04 검증 로그 |

### 추정
| # | 추정 | 근거 / 확인 방법 |
|---|---|---|
| G-1 | Figma `lineHeight: 100`은 "자동(AUTO)" 표기이고 실제 행간은 글꼴 기본값 | DESIGN.md 문구, 생성 코드 `leading-normal` / Figma에서 직접 확인 필요 |
| G-2 | Pill(30px)·홈 카드(104px) 높이 차이는 Figma와 브라우저의 행간 계산 차이 | 측정 +3px / U-5 수정 때 확인 |
| G-3 | 계약의 CardBottom 그림자는 DESIGN.md 갱신 전 상태 | DESIGN.md "그림자를 넣지 않습니다" / 디자이너 확인 필요 |
| G-4 | 명상 진행 화면은 기존 장면(일러스트·메시)과 Pill·WButton 조합으로 만들 수 있음 | 재사용 코드 목록 / 구성안 승인 필요 |
| G-5 | Noto Sans KR woff2를 굵기 3종으로 넣으면 수 MB 규모 | 한글 글꼴 일반 크기 / 실제 파일로 확인 필요 |
| G-6 | Noto Sans KR은 SIL Open Font License로 프로젝트 포함 가능 | 알려진 라이선스 / 다운로드 시 출처에서 확인 |

### 누락 정보
| # | 누락 | 필요한 것 |
|---|---|---|
| M-1 | 명상 진행 화면 디자인 (U-3) | 시안 또는 구성안 승인 |
| M-2 | 태블릿·PC 시안 | 없으면 03 결정 유지 |
| M-3 | hover · focus · pressed · 오류 · 로딩 상태 | 시안 또는 현재 임의 결정 승인 |
| M-4 | 레이아웃 그리드 정의 | 없으면 24px 여백·단일 열 유지 |
| M-5 | 프로토타입 흐름(화면 이동, 전환 효과) | Figma 프로토타입 공유 또는 현재 라우팅 승인 |
| M-6 | 간격·카드 모서리 토큰 (버튼 외) | 토큰 추가 여부 결정 |
| M-7 | `spacing-scale-*`, `radius-control-*` 토큰의 이 파일 기준 값 | DESIGN.md 추가 여부 결정 |
| M-8 | 버튼 목적지 화면 (알림, 비밀번호 찾기, 루틴 추가, 약관) | 현재 토스트 유지 (06 해석) — 확인 필요 |
| M-9 | 폰트 파일 출처·용량 | 다운로드 전 확인 (U-6) |

### 위험 요소
| # | 위험 | 영향 | 대응 제안 |
|---|---|---|---|
| R-1 | **구현의 Outlined 테두리가 계약과 다름.** 구현은 `Surface/Brand/Primary`, 계약은 `Border/Neutral/Primary`. Outlined Disabled 테두리도 미구현 | 컴포넌트 불일치. 시작 화면은 override라 영향 없음 | 수정 단계에서 계약대로 교정 |
| R-2 | 계약(CardBottom 그림자 있음)과 DESIGN.md(없음)가 충돌 | 어느 쪽이 기준인지 혼동 | DESIGN.md 우선 유지 (03 결정). 디자이너에게 계약 갱신 요청 |
| R-3 | Field/Select 외부 라이브러리 토큰·폰트 | DESIGN.md 위반 상태가 시안에 남아 있음 | 구현은 이미 이 파일 토큰으로 교체함. 시안 갱신 필요 |
| R-4 | 명상 진행 화면이 시안 없이 만들어짐 | 디자인 의도와 어긋날 수 있음 | 구성안 먼저 보고하고 승인받기 |
| R-5 | 폰트를 포함하면 용량이 커져 첫 로딩이 느려짐 | 성능 | 굵기 3종만, `font-display: swap`, 필요하면 서브셋 |
| R-6 | 미리보기 서버가 프로젝트 밖 임시 스크립트에 의존하고, 절대 경로가 남아 있음 (U-2) | 재부팅 후 실행 불가, 업로드 시 로컬 경로 노출 | 스크립트를 프로젝트 안으로 옮기고 상대 경로로 |
| R-7 | Figma 임시 에셋 URL은 7일 후 만료 | 다시 받기 불가 | 이미 26개 저장 완료. 새 자산은 받는 즉시 저장 |
| R-8 | 실제 기기·Safari·Firefox·스크린리더 미검증 (U-1) | 표시·접근성 문제 누락 가능 | 최종 검증에서 확인 |
| R-9 | `backdrop-filter`, `field-sizing`, `color-mix`, 컨테이너 쿼리 단위(`cqw`) 사용 | 구형 브라우저에서 표시 차이 | 최종 검증에서 지원 범위 확인 |

---

## 미해결 사항 (결정 필요)

1. **R-1 Outlined 테두리 교정** — 계약대로 고칠지
2. **R-2 CardBottom 그림자** — DESIGN.md 우선(현행 유지)으로 확정할지
3. **M-1 명상 진행 화면** — 구성안 보고를 다음 단계로 진행할지
4. **M-8 나머지 목적지 버튼** — 토스트 유지로 확정할지
5. **M-9 폰트 다운로드** — 출처(Google Fonts 배포 파일)·용량 확인 후 승인

## 승인 상태

- ✅ **승인됨** — "승인, 권장안대로" ([08](../prompts/08-meditation-screen-proposal.md)). 결정: R-1 계약대로 교정 · R-2 DESIGN.md 우선(그림자 없음) · M-8 토스트 유지. M-1·M-9는 [08 보고](08-meditation-screen-proposal.md)에서 진행.

# 02 근거 — 프로젝트 폴더와 기존 문서 확인

- 확인 시각: 2026-12-06 17:37 (KST)

## 1. 로컬 프로젝트 폴더 (`wavetomeditation`)

하위 폴더까지 전체 목록 조회 결과, 01 단계에서 만든 기록 문서만 있습니다.

```text
wavetomeditation/
└── docs/ai-workflow/
    ├── README.md
    ├── prompts/01_workspace-setup.md
    ├── reports/01_workspace-setup.md
    └── evidence/01_folder-check.md
```

- `package.json`, `src/`, `tsconfig.json`, 설정 파일, 이미지·아이콘 파일: **없음**
- `.git`: **없음**
- 결론: 로컬 폴더에서 확인되는 기술 스택과 재사용 코드는 없습니다.

## 2. Claude 프로젝트 "포트폴리오_명상서비스_UXUI"의 문서 (로컬 폴더 밖)

| 문서 | 내용 요약 | 로컬 폴더에 있는가 |
|---|---|---|
| `CLAUDE.md` | UI 작업 전 DESIGN.md를 읽고 ① 핵심 행동 ② 적용 규칙 ③ 임의로 정할 것 ④ 충돌을 보고한 뒤, 확인 전에는 코드를 쓰지 않음 | 없음 |
| `DESIGN.md` | 승인된 규칙과 Figma 등록 토큰 (Google DESIGN.md 형식). 색 Atomic 26 · Semantic 27, Layout 5, Text Style | 없음 |
| `index.md` | 디자인 시스템 목차. 코드 패키지 `src/tokens/`, `src/components/WButton/`(React + TypeScript)를 가리킴 | 없음 |
| `WButton_계약.md` | WButton Props, Figma↔코드 대응, 검사 명령, 반례 R1–R10, 접근성 상태 | 없음 |
| `디자인시스템_토큰계획_v1.md` | 토큰 이름 규칙, 등록 현황, 미등록 토큰(화면용 Spacing·Radius, Typography, Dimension, Elevation, 그라데이션) | 없음 |

## 3. 문서에 적힌 코드 패키지 (실물 미확인)

`WButton_계약.md`와 `index.md` 기준입니다. 이 폴더에서는 실물을 찾지 못했습니다.

| 항목 | 문서상 위치·명령 |
|---|---|
| 언어·프레임워크 | React + TypeScript (`.tsx`) |
| 토큰 원본 JSON | `tokens/figma-variables.json` |
| 토큰 CSS | `src/tokens/tokens.css` (자동 생성), `src/tokens/pending-tokens.css` (미등록) |
| 컴포넌트 | `src/components/WButton/` (`WButton.tsx`, `icons.tsx`) |
| 진입점 | `src/index` (`import { WButton } from './src'`) |
| 검사 스크립트 | `scripts/check-contract.mjs` |
| 타입 테스트 | `tests/types.test.tsx` |
| npm 스크립트 | `typecheck`, `check`, `demo`, `tokens` |
| 데모 | `demo/index.html` |
| 빌드 도구·번들러·라우팅·상태 관리·테스트 러너 | 문서에 없음 |

## 추가 기록 (2026-12-06 17:59)

이 조사 이후 PC 폴더에 `WButton-code/wbutton/`이 추가된 것을 05 단계에서 확인했습니다(파일 시각 17:47). 위 3장의 "실물 미확인" 항목 대부분이 이 폴더에 있습니다. 자세한 내용은 [05 확인 기록 4장](./05_setup-check.md)을 보세요. 위 1장 "로컬에서 확인되는 재사용 코드 없음"은 02 조사 시점 기준의 기록으로 그대로 둡니다.

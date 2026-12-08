# 14 · 보고 — GitHub 업로드 준비 (저장소 확인)

- 프롬프트: [../prompts/14-github-upload.md](../prompts/14-github-upload.md)
- 단계 유형: 확인 (업로드 전, Commit·Push 없음)
- 저장소: https://github.com/wavyoffbeat/wavetomeditation (공개)

## 1. 로컬 도구

| 항목 | 결과 |
|---|---|
| `git` | **설치 안 됨** (PATH, Program Files, GitHub Desktop 경로 모두 없음) |
| `gh` (GitHub CLI) | 설치 안 됨 |
| GitHub 커넥터(MCP) | 연결 실패 (인증 헤더 오류) |
| `winget` | 있음 → `Git.Git` 설치 가능 (사용자 승인 필요) |
| 쓰기 권한 | **확인 못 함.** Push할 때 사용자가 브라우저에서 GitHub에 직접 로그인해야 확인됨 |

## 2. 원격 저장소 현황 (공개 API, 읽기만)

- 브랜치: `main` 하나
- 커밋 3개: `4aa3bd6` 포트폴리오 추가 → `f68b7a6` 08 기록 → `d4791df` GitHub Pages 흰 화면 수정 (2026-12-06)
- 파일 157개. **이 폴더와 다른 구현**: React 19 + TypeScript + Vite (`src/` 51개, `package.json`, `vite.config.ts`, `tests/`, `WButton-code/` 22개)
- 자체 작업 기록 `docs/ai-workflow/` 01–09 (`01_workspace-setup.md` 형식, 밑줄 이름) + evidence 43개
- `.github/workflows/deploy-pages.yml`: **`main`에 Push하면 테스트 → 빌드 → GitHub Pages 배포가 자동 실행**됨 (https://wavyoffbeat.github.io/wavetomeditation/)

## 3. 이 폴더를 루트에 그대로 올릴 때 충돌

| 경로 | 원격 | 이 폴더 | 결과 |
|---|---|---|---|
| `index.html` | Vite 진입 파일 | 정적 앱 진입 파일 | **덮어쓰면 React 빌드·배포 사이트가 깨짐** |
| `README.md` | React 프로젝트 소개 | 새로 만들 예정 | 덮어쓰기 |
| `.gitignore` | 있음 | 새로 만들 예정 | 덮어쓰기 |
| `docs/ai-workflow/README.md` | 원격 01–09 목차 | 이 폴더 01–14 목차 | 덮어쓰기 |
| `docs/ai-workflow/prompts·reports/` | `01_…`–`09_…` | `01-…`–`14-…` | 이름은 달라 덮어쓰지는 않지만, 같은 폴더에 서로 다른 01–09가 두 벌 생김 |
| `css/`, `js/`, `assets/`, `tools/`, `DESIGN.md`, `CLAUDE.md`, `WORKLOG.md` | 없음 | 있음 | 새 파일 (충돌 없음) |

→ 루트에 그대로 올리면 "임의 삭제·강제 덮어쓰기 금지"를 어기고 배포 중인 사이트도 깨진다. **업로드 방식을 정해야 한다.**

## 4. 선택지

| 안 | 방법 | 장점 | 단점 |
|---|---|---|---|
| A | `main`의 하위 폴더(예: `html-version/`)에 이 폴더 전체를 넣음. 루트 README에는 링크 한 단락만 추가 | 덮어쓰기·삭제 없음, 한 저장소에서 두 구현을 함께 봄 | Push하면 Pages 배포 워크플로가 다시 돔 (React 사이트는 그대로) |
| B | 새 브랜치(예: `html-implementation`)에 이 폴더를 루트 구조 그대로 올림. `main`은 건드리지 않음 | `main`·배포에 영향 없음, 구조 그대로 | 기본 화면(`main`)에서는 안 보임 |

## 5. 결정: B — 새 브랜치 `html-implementation`

- 사용자 응답: `New branch`
- 브랜치는 **`main`과 이력을 공유하지 않는 새 브랜치(orphan)**로 만든다. `main`에서 갈라지면 React 파일 157개가 함께 딸려 오고 `index.html`·`README.md`가 브랜치 안에서 겹치기 때문이다. `main`의 파일은 하나도 바꾸거나 지우지 않는다.
- 이 브랜치에 Push해도 배포 워크플로는 돌지 않는다(`main`의 `deploy-pages.yml`만 해당).

## 6. 업로드 준비

| 항목 | 결과 |
|---|---|
| 새 파일 `README.md` | 프로젝트 소개, 화면·기능, 실행 방법, 구조, 디자인 시스템, 단계별 기록 링크, 검증 요약, 알려진 문제 |
| 새 파일 `.gitignore` | OS·편집기 파일, 로그, `node_modules/`, `.env*`, `.claude/`(단 `launch.json`은 공유) |
| 비밀키 검사 (전체, `.claude/` 포함, 폰트 제외) | API 키·토큰·개인키·로컬 사용자 경로·이메일 **0건** |
| 테스트 값 | 예시 값만 (`test@example.com`, `테스트`) |
| 개인정보 확인 필요 | Figma 파일 주소 안의 **파일 이름(사람 이름으로 보임)** 이 URL 인코딩으로 6곳: `DESIGN.md` 4, `WORKLOG.md` 1, `prompts/01` 1. 사용자가 준 원문이라 그대로 둠 — 사용자 확인 필요 |
| 제외 대상 | 없음 (`node_modules`, 빌드 결과, 임시 파일 없음) |

## 7. 업로드 대상 (`html-implementation` 브랜치, 모두 새 파일)

총 **231개 · 약 5.9MB**

| 묶음 | 파일 수 | 내용 |
|---|---|---|
| 루트 | 6 | `index.html`, `README.md`, `.gitignore`, `DESIGN.md`, `CLAUDE.md`, `WORKLOG.md` |
| 웹 소스 | 8 | `css/` 6개, `js/app.js`, `tools/serve.ps1` |
| 실행 설정 | 1 | `.claude/launch.json` (상대 경로만) |
| 디자인 리소스 | 26 | `assets/figma/*.svg` |
| 글꼴 | 125 | `assets/fonts/noto-sans-kr/` woff2 124 + `OFL.txt` |
| 작업 기록 | 29 | `docs/ai-workflow/README.md`, `prompts/` 14, `reports/` 14 |
| 검증 근거 | 36 | `evidence/01-figma/` 11 PNG, `04-browser/` 18 JPG, `12-browser/` 6 JPG, `04-verification-log.md` |

- 기존 파일과의 차이: 이 브랜치는 새로 만들어지므로 **수정·삭제되는 원격 파일 0개**, `main` 변경 0개.

## 승인 상태

- ✅ 업로드 방식: B (새 브랜치)
- ⏳ **사용자 승인 대기** — ① Git 설치(`winget install Git.Git`), ② 위 변경 목록으로 Commit·Push, ③ Figma 파일 이름 포함 여부

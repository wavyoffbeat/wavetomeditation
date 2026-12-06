# 09 GitHub Pages 흰 화면 수정 — 보고서

- 단계 번호: 09
- 단계 성격: 배포 설정 수정 (화면·디자인·의존성 변경 없음)
- 작성 시각: 2026-12-06 (KST)
- 프롬프트 원문: [../prompts/09_pages-blank-fix.md](../prompts/09_pages-blank-fix.md)
- 배포 주소: https://wavyoffbeat.github.io/wavetomeditation/

## 결과

### 원인

| # | 원인 | 결과 |
|---|---|---|
| 1 | GitHub Pages가 `main` 브랜치의 **빌드 전 소스**를 그대로 게시함. `index.html`이 `/src/main.tsx`(TypeScript 원본)를 불러오는데, 브라우저는 이를 실행할 수 없음 | 흰 화면 |
| 2 | 사이트가 `/wavetomeditation/` 아래에서 열리는데, 앱은 `/` 기준으로 만들어짐. 빌드해도 `/assets/…` 요청이 저장소 밖을 가리킴 | 빌드만 해서 올려도 흰 화면 |
| 3 | 라우터가 `/routine`, `/settings`를 사이트 맨 앞 기준으로 해석함 | 화면 이동·주소 불일치 |
| 4 | GitHub Pages는 없는 경로(`/wavetomeditation/routine`)를 바로 열면 404를 보냄 | 하위 주소 새로고침 시 오류 |

### 수정

| 파일 | 변경 |
|---|---|
| `vite.config.ts` | `--mode pages`로 빌드할 때만 기준 경로 `/wavetomeditation/` (개발 서버·일반 빌드는 `/` 그대로) |
| `src/App.tsx` | 라우터 `basename`을 Vite 기준 경로(`BASE_URL`)에서 가져옴 |
| `package.json` | `build:pages` 명령 추가: 타입 검사 → 계약 검사 → Pages용 빌드 → `index.html`을 `404.html`로 복사 |
| `.github/workflows/deploy-pages.yml` | 새 파일. `main`에 Push하면 `npm ci` → `npm test` → `npm run build:pages` → GitHub Pages 배포 |
| `README.md` | 배포 주소, Pages 배포 방법, `build:pages` 명령, 09 링크 |

새 의존성 없음. 화면·디자인·토큰 변경 없음.

### 검증

| 항목 | 결과 | 근거 |
|---|---|---|
| 단위·회귀 테스트 | PASS | 20개 통과 |
| 타입 · 계약 검사 | PASS | `typecheck`, `check` 통과 |
| Pages 빌드 경로 | PASS | `dist/index.html`이 `/wavetomeditation/assets/…`를 불러옴, CSS·JS 안에 저장소 밖 `/assets` 경로 0건 |
| 일반 빌드 경로 | PASS | `npm run build` 결과는 `/assets/…` 그대로 |
| 하위 경로 실행 | PASS | GitHub Pages 방식(하위 경로 + 없는 주소는 `404.html`)을 흉내 낸 로컬 서버에서 `/`, `/routine`, `/settings` 바로 열기, 없는 주소 → 홈, 하단 내비 이동 모두 정상. JS 오류 0 (하위 주소를 바로 열 때 문서 요청 404는 Pages 방식상 정상) |
| 실제 GitHub Pages | NOT TESTED | Push와 Pages 설정 변경 후 확인 |

## 근거

- 게시된 페이지는 소스 `index.html`과 같은 설명문(meta description)을 보여 주고, 이 세션의 네트워크 제한으로 원본 HTML은 직접 받지 못함 → 원인 1은 저장소 구성(빌드 결과물 없음, 배포 설정 없음)과 증상으로 판단
- 검증 스크립트·로컬 서버는 작업 공간에서만 실행 (저장소에 넣지 않음)

## 미해결 사항

1. 사용자 작업: 저장소 Settings → Pages → Source를 "GitHub Actions"로 변경
2. Push 후 Actions 실행 결과와 실제 주소 확인

## 승인 상태

- 상태: **승인** (변경 8개 파일 · `main`에 일반 Push)
- 승인자: 사용자
- 승인 일시: 2026-12-06 19:48 (KST)
- 실행: 사용자 PC Git Bash에서 사용자가 직접 Commit · Push

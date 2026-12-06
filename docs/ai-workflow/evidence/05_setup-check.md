# 05 근거 — 프로젝트 설정 확인 기록

- 확인 시각: 2026-12-06 17:54–17:58 (KST)
- 실행 위치: Claude 작업 공간 (Node 22.23.5, npm 10.9.9). PC에서는 실행하지 않았습니다.

## 1. 설치한 패키지 (정확한 버전 고정)

| 구분 | 패키지 | 버전 |
|---|---|---|
| 실행 | react · react-dom | 19.3.1 |
| 실행 | @fontsource/noto-sans-kr | 5.3.1 |
| 개발 | vite | 8.4.1 |
| 개발 | @vitejs/plugin-react | 6.3.1 |
| 개발 | typescript | 7.0.2 |
| 개발 | vitest | 5.1.2 |
| 개발 | @types/react · @types/react-dom · @types/node | 19.3.3 · 19.3.0 · 22.20.7 |

- 설치 결과: 알려진 취약점 0건 (`npm install` 출력 "found 0 vulnerabilities")
- 라우터(React Router 8)는 계획대로 8단계에서 설치합니다.

## 2. 검사 결과

| 검사 | 명령 | 결과 |
|---|---|---|
| 타입 | `npm run typecheck` | 오류 0 |
| 단위 테스트 | `npm test` | 1개 파일, 4개 테스트 통과 (계층 순서, 계층 선언 순서, `lang="ko"`, Node 최소 버전) |
| 빌드 | `npm run build` | 성공 |
| 브라우저 확인 | 빌드 결과를 Chrome(헤드리스)으로 390 × 844에서 열기 | 문서 언어 `ko`, 제목 표시, 글꼴 Noto Sans KR 로드, 콘솔 오류 0 → [캡처](./05_setup/preview_390x844.png) |

메모: 처음 확인할 때 파비콘 요청 404가 콘솔 오류로 1건 나왔습니다. `index.html`에 빈 아이콘을 지정해 없앴고, 다시 확인했을 때 오류 0이었습니다. 실제 아이콘은 2단계(자산)에서 로고로 바꿉니다.

## 3. 빌드 크기

| 파일 | 원본 | 압축(gzip) |
|---|---|---|
| JS (React 포함) | 219 KB | 68 KB |
| CSS | 258 KB | 79 KB |
| 글꼴 파일 | woff2 372개 + woff 372개 | — |

- CSS가 큰 이유: 글꼴 패키지가 한글을 약 120조각으로 나눠 조각마다 `@font-face` 규칙을 두기 때문입니다(굵기 3개 × 약 124개). 브라우저는 화면에 실제로 쓰인 글자가 들어 있는 조각만 내려받습니다.
- 다른 방법과 비교: 한글 전체를 한 파일로 받는 방식은 굵기 하나에 542 KB라 세 굵기면 약 1.6 MB를 받아야 합니다. 그래서 조각 방식을 유지했습니다.
- woff 파일은 오래된 브라우저용이며, 최신 브라우저는 woff2만 받습니다.
- 계획의 크기 기준(V-P1, 첫 화면 압축 후 300 KB 이하 목표)을 계산할 때 이 CSS 79 KB가 포함된다는 점을 기록해 둡니다.

## 4. 새로 발견한 기존 코드: `WButton-code/wbutton/`

PC 폴더에 파일을 쓰기 전 다시 목록을 조회했을 때, 02 조사(17:37) 때는 없던 폴더가 있었습니다. 파일 수정 시각은 2026-12-06 17:47 (KST)입니다.

| 구분 | 파일 |
|---|---|
| 설정 | `package.json`(이름 `wtm-wbutton`, React 18, esbuild, TypeScript 7), `tsconfig.json`, `CLAUDE.md`, `README.md` |
| 문서 | `docs/index.md`, `docs/WButton.contract.md` |
| 토큰 | `tokens/figma-variables.json` (출처 표기 "Figma file RhLtguEHZKRGEbKpZ8hR8V, local variables, exported 2026-12-06", Atomic 26 · Semantic 27 · Layout 5), `src/tokens/tokens.css`, `src/tokens/pending-tokens.css` |
| 컴포넌트 | `src/components/WButton/` (`WButton.tsx`, `WButton.css`, `icons.tsx`, `index.ts`), `src/index.ts`, `src/css.d.ts` |
| 스크립트 | `scripts/build-tokens.mjs`, `scripts/check-contract.mjs`, `scripts/build-demo.mjs` |
| 테스트·데모 | `tests/types.test.tsx`, `demo/render.tsx`, `demo/index.html`, `demo/screenshot.png` |

### 호환성 확인 (원본은 그대로 두고, 작업 공간에 복사본을 만들어 확인)

| 확인 | 방법 | 결과 |
|---|---|---|
| React 19 · TypeScript 7.0.2에서 타입 검사 | 복사본에 05 설정의 패키지를 넣고 `tsc --noEmit` | 오류 0 |
| 계약 검사 | `node scripts/check-contract.mjs` | "WButton 계약 검사 통과" |
| 토큰 재생성 | `node scripts/build-tokens.mjs` 실행 후 기존 `tokens.css`와 비교 | 완전히 같음 |

- 아직 확인하지 않은 것: 05 설정의 더 엄격한 TypeScript 옵션(`exactOptionalPropertyTypes`, `noUncheckedIndexedAccess`)에서의 타입 검사, 데모 생성(`esbuild` 필요).
- 원본 폴더 `WButton-code/`의 파일은 읽기만 했고 고치지 않았습니다.

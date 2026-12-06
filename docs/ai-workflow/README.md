# AI 작업 기록 (ai-workflow)

Wave To Meditate 실습 프로젝트에서 AI와 함께 진행한 단계를 기록합니다.
각 단계는 같은 번호의 **프롬프트 원문**(`prompts/`)과 **보고서**(`reports/`)를 짝으로 가지며, 판단 근거 자료는 `evidence/`에 둡니다.

## 폴더 구성

| 폴더 | 내용 |
|---|---|
| [prompts/](./prompts/) | 사용자가 입력한 프롬프트 원문 (단계마다 1개) |
| [reports/](./reports/) | 결과 · 근거 · 미해결 사항 · 승인 상태 (prompts와 같은 번호) |
| [evidence/](./evidence/) | 보고서가 인용하는 근거 자료 (목록 조회 결과, 확인 기록 등) |

파일 이름 규칙: `NN_짧은-영문-이름.md` (예: `01_workspace-setup.md`). 근거 파일은 같은 `NN`으로 시작합니다.

## 진행 상태

| 번호 | 단계 | 성격 | 프롬프트 | 보고서 | 근거 | 승인 |
|---|---|---|---|---|---|---|
| 01 | 작업 공간 설정 | 준비 | [01](./prompts/01_workspace-setup.md) | [01](./reports/01_workspace-setup.md) | [01](./evidence/01_folder-check.md) | 승인 대기 |
| 02 | Figma·프로젝트 조사 | 조사 | [02](./prompts/02_research-figma-project.md) | [02](./reports/02_research-figma-project.md) | [Figma](./evidence/02_figma-raw.md) · [폴더](./evidence/02_project-check.md) · [캡처](./evidence/02_figma-screens/) | 승인 대기 (미해결 답변 받음 → 03) |
| 03 | 구현 전 결정 | 결정 | [03](./prompts/03_decisions.md) | [03](./reports/03_decisions.md) | [대비 계산](./evidence/03_contrast-calc.md) | 승인 대기 |
| 04 | 구현 계획 | 계획 | [04](./prompts/04_implementation-plan.md) | [04](./reports/04_implementation-plan.md) | [기술 확인](./evidence/04_tech-check.md) | **승인** (17:53) |
| 05 | 프로젝트 설정 (계획 1단계) | 구현 | [05](./prompts/05_project-setup.md) | [05](./reports/05_project-setup.md) | [확인 기록](./evidence/05_setup-check.md) · [캡처](./evidence/05_setup/preview_390x844.png) | 승인 대기 |
| 06 | 웹 구현 (계획 2–9단계) | 구현 | [06](./prompts/06_implementation.md) | [06](./reports/06_implementation.md) | [테스트 결과](./evidence/06_test-results.md) · [캡처](./evidence/06_implementation/) | 승인 대기 |
| 07 | 구현 검증 (계획 10단계 1차) | 검증 | [07](./prompts/07_verification.md) | [07](./reports/07_verification.md) | [상세 기록](./evidence/07_verification.md) · [자료](./evidence/07_verification/) | 승인 대기 |
| 08 | GitHub 업로드 (계획 11단계) | 배포 | [08](./prompts/08_github-upload.md) | [08](./reports/08_github-upload.md) | (보고서 안 검사 표) | 승인 · 반영 완료 |
| 09 | GitHub Pages 흰 화면 수정 | 배포 설정 | [09](./prompts/09_pages-blank-fix.md) | [09](./reports/09_pages-blank-fix.md) | (보고서 안 검증 표) | 승인 |

승인 상태 값: `승인 대기` → `승인` 또는 `보완 요청` (보완 요청이면 같은 번호 보고서에 보완 내역을 덧붙임)

## 다음 단계

1. **07 결과 확인:** [보고서 07](./reports/07_verification.md) — PASS/FAIL/WARNING/NOT TESTED/N/A 표와 수정 4건(X1–X4).
2. **남은 FAIL을 풀 결정 (승인 필요):** 색 대비 보정 A안/B안 + "예정" 글자 색, Ghost 버튼 폭(계약 vs Figma).
3. **그 밖의 결정:** "+ 추가" 아이콘 2px, 포커스 표시 스타일, 터치 영역 44, 320 폭 말줄임, Lint·화면 테스트 의존성 추가, `spacing-scale-10`, 임시 토큰 이름, 반응형·전환 수치, 스위치 값 저장.
4. **확인 못 한 것:** PC 실행(`npm install` → `npm run dev` → http://localhost:5173), Firefox·Safari, 실제 기기.
5. **이전 단계 승인 표시:** 01 · 02 · 03 · 05 · 06이 승인 대기입니다.
6. **이후:** 결정 반영 → 재검증 → 최종 승인 → GitHub(11단계, 최종 승인 후에만).

구현 단계의 검증 기준은 [보고서 04 13장](./reports/04_implementation-plan.md)을 따릅니다. 아래 표는 기록 문서 자체의 검증 기준입니다.

## 작업 규칙

- 기존 기록은 지우거나 덮어쓰지 않습니다. 고칠 때는 내용을 덧붙이고 변경 이유를 남깁니다.
- 비밀키, 토큰, 비밀번호, 개인정보(이름, 계정명, 연락처, 기기 식별 정보)는 저장하지 않습니다. 원문에 포함되면 `[사용자명]`처럼 가리고 그 사실을 적습니다.
- 조사·결정 단계에서는 `docs/ai-workflow/` 안의 문서만 만들거나 고칩니다. 구현 코드는 수정하지 않습니다.
- 최종 검증이 끝날 때까지 GitHub 연결(원격 저장소 추가)과 업로드(push)를 하지 않습니다.

## 검증 기준

단계를 승인하기 전, 그리고 최종 검증 때 아래를 모두 확인합니다.

| # | 기준 | 확인 방법 |
|---|---|---|
| V1 | 모든 `prompts/NN_*`에 같은 번호의 `reports/NN_*`가 있다 (그 반대도 성립) | 두 폴더의 번호 목록 비교 |
| V2 | 모든 보고서에 `결과` · `근거` · `미해결 사항` · `승인 상태` 네 제목이 있다 | 보고서별 제목 확인 |
| V3 | 보고서의 근거 링크가 실제 파일을 가리킨다 | 링크된 파일 열어 보기 |
| V4 | README의 진행 상태 표가 보고서의 승인 상태와 일치한다 | 표와 각 보고서 비교 |
| V5 | 프롬프트 원문이 입력과 일치한다 (가림 처리한 부분은 표시됨) | 대화 기록과 대조 |
| V6 | 비밀키·개인정보가 없다 | `key`, `token`, `secret`, `password`, `Users\` 등으로 문서 전체 검색 |
| V7 | 조사·결정 단계 동안 `docs/ai-workflow/` 밖의 파일이 바뀌지 않았다 | 단계 시작·끝의 폴더 목록 비교 |
| V8 | 최종 검증 전까지 원격 저장소 연결과 push 기록이 없다 | `git remote -v` 결과가 비어 있음 (Git 사용 시) |

## 변경 이력

- 2026-12-06 — 01 작업 공간 설정: 이 README와 prompts · reports · evidence 폴더를 만듦
- 2026-12-06 — 02 Figma·프로젝트 조사: 프롬프트·보고서·근거 3건(Figma 조회 기록, 폴더 확인, 화면 캡처 3장) 추가. 진행 상태 표와 다음 단계 갱신
- 2026-12-06 — 03 구현 전 결정: 프롬프트·보고서·대비 계산 근거 추가. 보고서 02에 추가 기록(미달 항목 2개) 덧붙임
- 2026-12-06 — 04 구현 계획: 프롬프트·계획 보고서·기술 확인 근거 추가. 다음 단계 갱신
- 2026-12-06 — 04 승인 기록. 05 프로젝트 설정: 코드 뼈대(설정 파일 7개, `src/` 4개, 테스트 1개, 루트 README)와 기록 추가
- 2026-12-06 — 06 웹 구현: 토큰 · 공통 컴포넌트 · 레이아웃 · 화면 3개 · 라우팅 · 전환 · 반응형 구현, 테스트 결과와 캡처 기록
- 2026-12-06 — 07 구현 검증: Figma 동일 해상도 비교, 속성 대조, 기기 11종, 자동 검사. 구현 오류 4건(X1–X4) 수정·재검증, 회귀 테스트 추가
- 2026-12-06 — 08 GitHub 업로드 준비: 업로드 묶음 검사, README 보강, 저장소 연결 대기
- 2026-12-06 — 08 GitHub 반영: `main` 첫 커밋 `4aa3bd6` Push 성공 (154개 파일)
- 2026-12-06 — 09 GitHub Pages 흰 화면 원인 확인, 배포 설정 수정 (Push 전)

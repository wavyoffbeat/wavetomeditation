# AI 작업 기록 — Wave To Meditate

Figma 시안(`WFMv2`, node `2056:943`)을 HTML/CSS/JS로 구현하는 과정을 단계별로 기록합니다.

## 기록 규칙

- `prompts/NN-*.md` — 사용자가 입력한 프롬프트 **원문**. 버튼·질문 응답은 질문과 선택지를 함께 적습니다.
- `reports/NN-*.md` — 같은 번호의 **결과 · 근거 · 미해결 사항 · 승인 상태**.
- `evidence/` — 캡처, 측정값, 테스트 로그.
- 조사·결정 단계에서는 문서만 기록하고 구현 코드는 수정하지 않습니다.
- 비밀키, 계정 정보, 개인정보, 로컬 사용자 경로는 저장하지 않습니다. 테스트 값은 예시 값만 씁니다.
- GitHub 연결·업로드는 최종 검증(아래 기준)을 모두 통과할 때까지 하지 않습니다.
- 01–04 단계의 원본 기록은 [../../WORKLOG.md](../../WORKLOG.md)에 그대로 보존합니다.

## 진행 상태

| # | 단계 | 유형 | 프롬프트 | 보고 | 승인 |
|---|---|---|---|---|---|
| 01 | 프로젝트 확인 · Figma 분석 | 조사 | [prompt](prompts/01-figma-analysis.md) | [report](reports/01-figma-analysis.md) | ✅ 승인 |
| 02 | 기술 스택 결정 | 결정 | [prompt](prompts/02-stack-decision.md) | [report](reports/02-stack-decision.md) | ✅ 승인 |
| 03 | 남은 결정 · PC 레이아웃 제안 | 결정 | [prompt](prompts/03-remaining-decisions.md) | [report](reports/03-remaining-decisions.md) | ✅ 승인 |
| 04 | 구현 (HTML/CSS/JS) | 구현 | [prompt](prompts/04-implementation.md) | [report](reports/04-implementation.md) | ✅ 승인 (06) |
| 05 | AI 작업 기록 체계 준비 | 기록 | [prompt](prompts/05-workflow-docs-setup.md) | [report](reports/05-workflow-docs-setup.md) | ⏳ 검토 대기 |
| 06 | 04 승인 · 미해결 사항 결정 | 결정 | [prompt](prompts/06-approval-open-items.md) | [report](reports/06-approval-open-items.md) | ✅ 결정 완료 |
| 07 | Figma 디자인 · 프로젝트 조사 | 조사 | [prompt](prompts/07-design-project-investigation.md) | [report](reports/07-design-project-investigation.md) | ✅ 승인 (08) |
| 08 | 명상 진행 화면 구성안 · 폰트 출처 | 결정 | [prompt](prompts/08-meditation-screen-proposal.md) | [report](reports/08-meditation-screen-proposal.md) | ✅ 승인 |
| 09 | 수정 단계 (U-2 · U-5 · U-6 · R-1 · 명상 화면) | 구현 | [prompt](prompts/09-fix-step.md) | [report](reports/09-fix-step.md) | ⏸ → 11에서 이어서 완료 |
| 10 | 구현 계획 제안 | 결정 | [prompt](prompts/10-implementation-plan.md) | [report](reports/10-implementation-plan.md) | ▶ 명시 승인 없음, 11 지시로 진행 |
| 11 | 실제 웹 구현 (명상 진행 화면) | 구현 | [prompt](prompts/11-web-implementation.md) | [report](reports/11-web-implementation.md) | ⏳ 검토 대기 |
| 12 | 요구사항 대비 검증 | 검증 | [prompt](prompts/12-verification.md) | [report](reports/12-verification.md) | ✅ L-1 승인 → 13 |
| 13 | L-1 행간 적용 · 재검증 | 수정·검증 | [prompt](prompts/13-line-height.md) | [report](reports/13-line-height.md) | ✅ 완료 (38/38) |
| 14 | GitHub 업로드 (`html-implementation` 브랜치) | 배포 | [prompt](prompts/14-github-upload.md) | [report](reports/14-github-upload.md) | ✅ Push 완료 `99dae39` |

## 파일

```text
docs/ai-workflow/
├─ README.md
├─ prompts/
│  ├─ 01-figma-analysis.md
│  ├─ 02-stack-decision.md
│  ├─ 03-remaining-decisions.md
│  ├─ 04-implementation.md
│  ├─ 05-workflow-docs-setup.md
│  ├─ 06-approval-open-items.md
│  ├─ 07-design-project-investigation.md
│  ├─ 08-meditation-screen-proposal.md
│  ├─ 09-fix-step.md
│  ├─ 10-implementation-plan.md
│  ├─ 11-web-implementation.md
│  ├─ 12-verification.md
│  ├─ 13-line-height.md
│  └─ 14-github-upload.md
├─ reports/
│  ├─ 01-figma-analysis.md
│  ├─ 02-stack-decision.md
│  ├─ 03-remaining-decisions.md
│  ├─ 04-implementation.md
│  ├─ 05-workflow-docs-setup.md
│  ├─ 06-approval-open-items.md
│  ├─ 07-design-project-investigation.md
│  ├─ 08-meditation-screen-proposal.md
│  ├─ 09-fix-step.md
│  ├─ 10-implementation-plan.md
│  ├─ 11-web-implementation.md
│  ├─ 12-verification.md
│  ├─ 13-line-height.md
│  └─ 14-github-upload.md
└─ evidence/
   ├─ 01-figma/          Figma 캡처 (캔버스 + 화면 10개)
   ├─ 04-browser/        구현 캡처 (390 · 768 · 1024 · 1280)
   ├─ 04-verification-log.md
   └─ 12-browser/        검증 캡처 (홈·로그인·배경 사운드·명상 390, 명상 768·1280)
```

- Figma 캡처: [evidence/01-figma/](evidence/01-figma/)
- 구현 캡처: [evidence/04-browser/](evidence/04-browser/)
- 검증 로그: [evidence/04-verification-log.md](evidence/04-verification-log.md)

프로젝트 파일

- 규칙: [../../CLAUDE.md](../../CLAUDE.md) · [../../DESIGN.md](../../DESIGN.md)
- 구현: [../../index.html](../../index.html) · [../../css/](../../css/) · [../../js/app.js](../../js/app.js) · [../../assets/figma/](../../assets/figma/) · [../../assets/fonts/](../../assets/fonts/)
- 미리보기 서버: [../../tools/serve.ps1](../../tools/serve.ps1) (`.claude/launch.json`의 `static`)
- 이전 기록: [../../WORKLOG.md](../../WORKLOG.md)

## 미해결 사항 (모아보기)

| # | 내용 | 상태 | 출처 |
|---|---|---|---|
| U-1 | 실제 모바일 기기, Safari·Firefox, 스크린리더 미검증 | 최종 검증에서 | [04](reports/04-implementation.md) |
| U-2 | 미리보기 서버 스크립트가 프로젝트 밖, `.claude/launch.json`에 로컬 절대 경로 | **해결** ✅ `tools/serve.ps1`, 상대 경로 | [09](reports/09-fix-step.md) |
| U-3 | 버튼 목적지 화면 없음 | **해결** ✅ 명상 진행 화면 `#/meditate` 구현·검증 | [11](reports/11-web-implementation.md) |
| U-4 | 로그아웃 버튼 | **결정: 유지** ✅ | [06](reports/06-approval-open-items.md) |
| U-5 | Pill·홈 카드 높이 +3px | **해결** ✅ Pill 30px · 카드 104px 실측 | [09](reports/09-fix-step.md) |
| U-6 | 글꼴 | **해결** ✅ woff2 124개 · 3.35MB, Google 요청 0건 | [09](reports/09-fix-step.md) |
| R-1 | Outlined 테두리가 WButton 계약과 다름 | **해결** ✅ Border/Neutral/Primary · Disabled Secondary | [09](reports/09-fix-step.md) |
| R-2 | 계약(CardBottom 그림자 있음) ↔ DESIGN.md(없음) 충돌 | **결정: DESIGN.md 우선** ✅ (현 상태 유지) | [07](reports/07-design-project-investigation.md) |
| M-8 | 알림·비밀번호 찾기·루틴 추가·약관 버튼 | **결정: 토스트 유지** ✅ | [07](reports/07-design-project-investigation.md) |
| L-1 | 행간: CSS `normal`(≈1.45배) ≠ Figma AUTO(≈1.2배) → 세로 위치 −7 ~ +48px | **해결** ✅ `line-height: 1.2`, 38/38 ±4px | [13](reports/13-line-height.md) |
| A-1 | 대비 미달: Main 버튼 흰 글자 2.09:1, 카드 부제 4.30:1 | WARNING · 토큰 값 → 디자이너 확인 | [12](reports/12-verification.md) |
| D-8 | 음량 슬라이더 손잡이 (시안에 없음) | WARNING · 유지/제거 결정 필요 | [12](reports/12-verification.md) |

## 다음 단계

1. ~~07 조사 결과 승인~~ ✅ (08에서 승인)
2. ~~명상 진행 화면 구성안 승인~~ ✅ (08)
3. ~~폰트 출처 승인~~ ✅ (08, Google Fonts woff2)
4. ~~수정 단계 U-2 · U-5 · U-6 · R-1~~ ✅ (09)
5. ~~10 구현 계획~~ ▶ (11 지시로 진행)
6. ~~명상 진행 화면 구현~~ ✅ (11)
7. ~~검증 1차~~ ✅ (12) — PASS 27 · FAIL 1 · WARNING 4 · NOT TESTED 4 · N/A 3
8. ~~L-1 행간 변경~~ ✅ (13)
9. NOT TESTED 항목(스크린리더, Safari·Firefox, 실제 기기, 10분 정속) 확인 방법 결정.
10. ~~GitHub 업로드~~ ✅ `html-implementation` 브랜치, 커밋 `99dae39` (14). https://github.com/wavyoffbeat/wavetomeditation/tree/html-implementation

실행 주소: **http://localhost:5173/** (`.claude/launch.json`의 `static` 또는 `powershell -NoProfile -ExecutionPolicy Bypass -File tools/serve.ps1`)

## 검증 기준 (최종 검증 체크리스트)

| # | 기준 | 방법 | 현재 |
|---|---|---|---|
| V-1 | 390×844에서 화면 10개가 Figma와 위치·크기 ±4px 이내 | 측정값 비교 + 캡처 | ✅ PASS (13, 38/38) |
| V-2 | 768 / 1024 / 1280에서 겹침·잘림·가로 스크롤 없음 | 캡처 + 측정 | ✅ PASS (12 E-1, 화면 11개) |
| V-3 | 화면 CSS에 raw 색 · Palette 직접 참조 0건 | `tokens.css` 제외 grep | ✅ PASS (12 D-4) |
| V-4 | DESIGN.md Do's/Don'ts 준수 (title/t1, CardBottom 그림자 없음, Semantic만) | 코드 검토 + 계산값 | ✅ PASS (12 D-3, D-5) |
| V-5 | 모든 버튼·링크·폼 동작, 오류 문구 표시 | 인터랙션 스크립트 | ✅ PASS (12 E-2 ~ E-8) |
| V-6 | 콘솔 오류 0건 | 콘솔 확인 | ✅ PASS (12 F-3) |
| V-7 | 키보드만으로 전체 흐름 이동 가능, focus 링 보임 | 수동 확인 | ⚠ WARNING (일부만, 12 F-6) |
| V-8 | 실제 모바일 기기 · Safari · Firefox 표시 | 수동 확인 | ⬜ NOT TESTED (U-1) |
| V-9 | 저장소에 비밀키 · 개인정보 · 로컬 절대 경로 없음 | grep | ✅ PASS (12 F-10) |
| V-10 | 미해결 사항(U·R·M·L) 모두 결정 또는 해결 | 이 문서 표 | ⬜ A-1, D-8 남음 (디자인 결정) |
| V-11 | WButton 전 변형이 Figma 계약(2064:627)과 일치 (DESIGN.md가 우선하는 항목 제외) | 계약 표와 CSS 대조 | ⬜ NOT TESTED (Outlined만 확인, 12 D-7) |
| V-12 | 명상 화면 진입·카운트다운·일시정지·끝내기·완료 복귀, 탭·사이드 내비 숨김 | 인터랙션 스크립트 | ✅ PASS (11, 12 E-9) — 시간 가속 |
| V-13 | 호흡 4초/6초, 가이드 끔·움직임 줄이기·햅틱 조합 | 설정 조합별 확인 | ✅ PASS (12 E-10) — 진동은 stub |
| V-14 | 명상 화면 Semantic 토큰·텍스트 스타일만, Ghost 글자 대비 4.5:1 이상 | grep + 대비 계산 | ✅ PASS (Ghost 6.88:1). 전체 대비는 A-1 WARNING |

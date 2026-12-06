# WButton 계약 (Contract)

- 버전: 0.1.0 (2026-12-06)
- 상태: 사용 가능. 단, "알려진 미충족 항목"을 해결하기 전에는 실서비스 배포 전 검토가 필요함
- 이 문서는 디자이너, 개발자, 코드를 생성하는 AI가 같은 규칙으로 버튼을 쓰기 위한 약속이다. 문서와 코드가 다르면 **코드를 고치거나 이 문서를 먼저 고친 뒤** 코드를 맞춘다.

---

## 1. 어디에서 가져오는가

| 구분 | 위치 |
|---|---|
| 디자인 원본 | Figma 파일 `RhLtguEHZKRGEbKpZ8hR8V`, 페이지 `WFMv2`, Component Set `WButton` (node `2064:627`) |
| 토큰 원본 | Figma 변수 Collection `Atomic`(26) · `Semantic`(27) · `Layout`(5) → `tokens/figma-variables.json` |
| 토큰 CSS | `src/tokens/tokens.css` (자동 생성, 직접 수정 금지) · `src/tokens/pending-tokens.css` (Figma 미등록 토큰) |
| 컴포넌트 | `src/components/WButton/` |
| 아이콘 기본값 | Figma `Icon/circle-plus`, `Icon/arrow-right` → `src/components/WButton/icons.tsx` |

```tsx
// 앱 진입점에서 한 번: 토큰 CSS가 먼저 로드되어야 한다
import './src/tokens/tokens.css';
import './src/tokens/pending-tokens.css';

// 사용하는 곳
import { WButton } from './src/components/WButton';
// 또는 둘을 한 번에: import { WButton } from './src';
```

**규칙**
- 버튼은 반드시 `WButton`으로 만든다. `<button className="wbutton">`처럼 클래스만 흉내 내지 않는다.
- 컴포넌트 밖에서 `.wbutton` 스타일이나 `--_` 로 시작하는 내부 변수를 건드리지 않는다.
- 앱 코드에서 `--palette-*`(Atomic)를 직접 쓰지 않는다. Semantic 토큰만 쓴다.

---

## 2. 속성과 허용 값

| Prop | 타입 / 허용 값 | 기본값 | 필수 | 설명 |
|---|---|---|---|---|
| `type` | `'Main' \| 'Alternative' \| 'Outlined' \| 'Ghost'` | `'Main'` | | 시각적 강조 단계 |
| `size` | `'Large' \| 'Small'` | `'Large'` | | Large 높이 50, Small 높이 32 |
| `placement` | `'Standalone' \| 'CardBottom'` | `'Standalone'` | | `CardBottom`은 `size='Large'`일 때만 허용 (타입으로 막음) |
| `state` | `'Default' \| 'Disabled'` | `'Default'` | | `Disabled`면 `disabled`, `aria-disabled` 가 함께 붙음 |
| `label` | `string` (빈 문자열 금지, 1줄) | `'명상 시작하기'` | 사실상 필수 | 버튼 이름. 기본값은 자리표시용이므로 실제 화면에서는 항상 넣는다 |
| `leadingIcon` | `boolean` | `false` | | 라벨 앞 아이콘 표시 |
| `iconL` | `ReactNode` (아이콘 컴포넌트) | `<CirclePlusIcon />` | | 앞 아이콘 교체. `currentColor`를 쓰는 SVG여야 토큰 색을 따른다 |
| `trailingIcon` | `boolean` | `false` | | 라벨 뒤 아이콘 표시 |
| `iconR` | `ReactNode` (아이콘 컴포넌트) | `<ArrowRightIcon />` | | 뒤 아이콘 교체 |
| `htmlType` | `'button' \| 'submit' \| 'reset'` | `'button'` | | HTML `<button type>` (코드 전용) |
| 그 외 | `onClick`, `aria-*`, `id`, `form`, `name` 등 HTML button 속성 | | | `type`, `disabled`, `children`, `style`, `className`은 **받지 않음** |

### 종류별 쓰임

| type | 언제 | 한 화면 권장 개수 |
|---|---|---|
| Main | 화면의 핵심 행동 (명상 시작, 이어하기) | 1 |
| Alternative | Main과 나란히 놓는 보조 행동 | 제한 없음 |
| Outlined | 덜 중요한 독립 행동 | 제한 없음 |
| Ghost | 카드 안의 가벼운 행동 ("+ 추가" 등) | 제한 없음 |

### 종류 × 상태 → 토큰

| type | state | 배경 | 테두리 | 글자 | 아이콘 | 그림자 |
|---|---|---|---|---|---|---|
| Main | Default | `--surface-brand-primary` | 배경과 같음 | `--foreground-inverse-primary` | `--icon-inverse-primary` | `--elevation-brand-button` |
| Main / Alternative | Disabled | `--surface-neutral-disabled` | 배경과 같음 | `--foreground-neutral-disabled` | `--icon-neutral-disabled` | 없음 |
| Alternative | Default | `--surface-neutral-secondary` | 배경과 같음 | `--foreground-neutral-primary` | `--icon-neutral-secondary` | 없음 |
| Outlined | Default | 투명 | `--border-neutral-primary` | `--foreground-brand-primary` | `--icon-brand-secondary` | 없음 |
| Outlined | Disabled | 투명 | `--border-neutral-secondary` | `--foreground-neutral-disabled` | `--icon-neutral-disabled` | 없음 |
| Ghost | Default | 투명 | 투명 | `--foreground-brand-primary` | `--icon-brand-secondary` | 없음 |
| Ghost | Disabled | 투명 | 투명 | `--foreground-neutral-disabled` | `--icon-neutral-disabled` | 없음 |

### 크기 → 토큰

| size | 높이 | 좌우 여백 | 아이콘–글자 간격 | 모서리 | 글꼴 | 아이콘 |
|---|---|---|---|---|---|---|
| Large | `--size-button-height`* | `--spacing-button-inset-large` | `--spacing-button-gap` | `--radius-button-large` | `--text-title-bold`* | `--size-icon-sm`* |
| Small | `--size-button-height-small`* | `--spacing-button-inset-small` | `--spacing-button-gap` | `--radius-button-small` | `--text-body-medium`* | `--size-icon-xs`* |

`*` 표시는 `pending-tokens.css`의 Figma 미등록 토큰. 모든 종류에 1px 테두리 자리(`--size-border-default`*)가 있어 종류를 바꿔도 크기가 변하지 않는다.

---

## 3. Figma ↔ 코드 대응표

| Figma Property | 형식 | 코드 Prop | 코드 값 | 일대일 |
|---|---|---|---|---|
| Type | Variant | `type` | 같은 글자 (`'Main'` …) | ✅ |
| Size | Variant | `size` | 같은 글자 | ✅ |
| Placement | Variant | `placement` | 같은 글자 | ⚠️ 폭 동작 다름 |
| State | Variant | `state` | 같은 글자 | ⚠️ 네이티브 `disabled` 대신 |
| Label | Text | `label` | string | ✅ |
| Leading icon | Boolean | `leadingIcon` | boolean | ✅ |
| Icon L | Instance swap | `iconL` | ReactNode | ⚠️ 허용 범위 넓음 |
| Trailing icon | Boolean | `trailingIcon` | boolean | ✅ |
| Icon R | Instance swap | `iconR` | ReactNode | ⚠️ 허용 범위 넓음 |
| (Size=Small × Placement=CardBottom 조합 없음) | — | 타입 유니온으로 금지 | — | ✅ 같은 제약 |
| — | — | `htmlType` | `'button' \| 'submit' \| 'reset'` | ❌ 코드 전용 |
| — | — | `onClick`, `aria-*` 등 | HTML 속성 | ❌ 코드 전용 |

### 일대일이 아닌 항목과 이유

| 항목 | 차이 | 이유 |
|---|---|---|
| `htmlType` | Figma에 없음 | Figma의 `Type`을 그대로 `type`으로 쓰면 HTML `<button type>`과 이름이 겹친다. Figma 이름을 지키는 쪽을 택하고, HTML 속성을 `htmlType`으로 옮겼다. 기본값을 `'button'`으로 두어 폼 안에서 의도치 않게 제출되는 것도 막는다. |
| `state` vs `disabled` | 코드는 `disabled`를 받지 않음 | 비활성을 지정하는 방법이 두 가지면 `state="Default" disabled`처럼 서로 어긋나는 조합이 생긴다. Figma와 같은 `state` 하나로만 받고, 내부에서 `disabled`와 `aria-disabled`를 붙인다. |
| `Placement=CardBottom` 폭 | Figma는 342 고정, 코드는 부모 폭 100% | Figma의 342는 카드 폭(390 − 좌우 24)에서 나온 값이다. 코드에서는 카드가 반응형으로 늘고 줄 수 있어 부모를 채우게 했다. 카드 폭이 342면 결과는 같다. |
| `iconL` / `iconR` | Figma는 아이콘 컴포넌트만 교체 가능, 코드는 아무 ReactNode | React 타입만으로는 "아이콘 컴포넌트"를 구분할 수 없다. 문서 규칙(아래 반례 R6)과 리뷰로 지킨다. 아이콘 세트가 정리되면 `IconName` 문자열 유니온으로 좁힐 예정. |
| HTML 이벤트·aria 속성 | Figma에 없음 | 동작과 접근성 정보는 디자인 속성이 아니므로 코드에만 있다. |
| `style`, `className` | 코드에서 받지 않음 | Figma 인스턴스에서 Variant 밖의 모양을 바꾸지 않는 것과 같은 규칙. 모양은 Variant와 토큰으로만 바뀐다. |

---

## 4. 제대로 썼는지 확인하는 방법

| 확인 | 명령 / 방법 | 잡아내는 것 |
|---|---|---|
| 타입 | `npm run typecheck` | 허용되지 않는 값(`type="Primary"`, `size="Medium"`, `state="Pressed"`), Small+CardBottom, `disabled`·`style`·`className` 사용. `tests/types.test.tsx`의 `@ts-expect-error`가 실제로 막히는지도 함께 확인 |
| 계약 검사 (컴포넌트) | `npm run check` | 컴포넌트 CSS/TSX의 헥사·px·rgb 원시값, 정의 안 된 토큰 참조, Atomic 직접 참조 |
| 계약 검사 (앱) | `node scripts/check-contract.mjs <앱 src 폴더>` | 앱 CSS의 `.wbutton` 덮어쓰기, 내부 변수 `--_*` 사용, `<button className="wbutton">` 흉내, WButton 근처의 `as any`·`@ts-ignore` |
| 시각 비교 | `npm run demo` → `demo/index.html`을 Figma `WButton` 세트와 나란히 비교 | 색·여백·모서리·그림자 차이 (24개 Variant + 아이콘 켬 상태) |
| 토큰 동기화 | Figma 변수가 바뀌면 `tokens/figma-variables.json` 갱신 → `npm run tokens` | CSS 변수 이름이 Figma에 등록한 Web 코드 이름(`var(--surface-brand-primary)` 등)과 같은 규칙으로 생성됨 |
| 접근성 | 아래 6장 체크리스트를 키보드와 스크린리더로 직접 확인 | 자동 검사로 못 잡는 포커스·긴 텍스트·대비 |

PR 체크리스트: `typecheck` 통과 · `check` 통과 · 앱 폴더 검사 통과 · 새 Variant/토큰이 있으면 Figma와 이 문서를 같이 갱신.

---

## 5. 사용 예시

### 정상 사용

```tsx
// 1) 화면의 핵심 행동 — 카드 하단에 붙는 Main
<WButton type="Main" placement="CardBottom" label="숨결 명상 이어하기" onClick={resume} />

// 2) 카드 안의 가벼운 행동 — 시안의 "+ 추가"
<WButton type="Ghost" size="Small" leadingIcon label="추가" onClick={addRoutine} />

// 3) 조건에 따라 비활성 — state로만
<WButton type="Main" state={canStart ? 'Default' : 'Disabled'} label="명상 시작하기" />

// 4) 폼 제출
<WButton type="Main" htmlType="submit" label="저장" />

// 5) 다른 아이콘으로 교체 (currentColor SVG)
<WButton type="Outlined" trailingIcon iconR={<ChevronDownIcon />} label="더 보기" />

// 6) 아이콘 의미를 보완하는 접근성 속성
<WButton type="Alternative" label="배경 사운드" aria-describedby="sound-help" />
```

### 시스템을 우회하는 반례 (금지)

| # | 코드 | 왜 안 되는가 | 잡히는 곳 |
|---|---|---|---|
| R1 | `.my-page .wbutton { padding: 10px; background: #19C6D1; }` | 토큰을 거치지 않아 Figma와 어긋나고, 토큰을 바꿔도 반영되지 않음 | `check-contract <앱>` |
| R2 | `<button className="wbutton" data-type="Main">시작</button>` | 겉모양만 같고 상태·접근성 로직이 빠짐. 컴포넌트가 바뀌면 깨짐 | `check-contract <앱>` |
| R3 | `<WButton {...({ style: { color: 'red' } } as any)} />` | 타입 제한을 끄는 우회. 런타임에서는 스타일이 그대로 적용됨 | `check-contract <앱>` (`as any`) |
| R4 | `<WButton type="Main" disabled />` 또는 `state="Pressed"` | 비활성 지정 방법이 둘이 되거나, 없는 상태를 만듦 | `typecheck` |
| R5 | `<WButton size="Small" placement="CardBottom" />` | Figma에 없는 조합 | `typecheck` |
| R6 | `iconL={<img src="plus.png" />}` 또는 색이 박힌 SVG | 토큰 색(`currentColor`)을 따르지 않음 | 리뷰 (자동 검사 없음) |
| R7 | `<div style={{ padding: 12 }}><WButton … /></div>`로 버튼 크기를 키움 | 임의 여백으로 Size 체계를 우회 | 리뷰 (앱 레이아웃은 별도 토큰 규칙) |
| R8 | `<WButton label="" leadingIcon />` (아이콘만 있는 버튼) | 접근 가능한 이름이 없어짐. 아이콘 전용 버튼은 이 컴포넌트의 범위가 아님 | 리뷰 (6장) |
| R9 | 한 화면에 `type="Main"` 여러 개 | 핵심 행동이 흐려짐 | 리뷰 |
| R10 | 앱에서 `color: var(--palette-teal-500)` | Atomic 직접 사용. Semantic 의미가 사라짐 | 리뷰 (앱 검사에 추가 예정) |

---

## 6. 접근성 요구사항

상태: ✅ 현재 충족 · ❌ 미충족(해결 필요) · ⚠️ 사용 규칙으로 지킴

### 키보드
| 요구사항 | 상태 | 비고 |
|---|---|---|
| Tab으로 이동, Enter·Space로 실행 | ✅ | 네이티브 `<button>` 사용 |
| `state="Disabled"`면 실행되지 않음 | ✅ | `disabled` 속성 |
| 비활성 버튼은 Tab 순서에서 빠짐 | ✅ (의도) | 왜 비활성인지 알려야 하면 버튼 근처에 안내 문구를 두고 `aria-describedby`로 연결 |
| 키보드 함정 없음, 화면 순서대로 이동 | ⚠️ | 레이아웃에서 시각 순서와 DOM 순서를 맞출 것 |

### 포커스
| 요구사항 | 상태 | 비고 |
|---|---|---|
| 키보드 포커스가 눈에 보일 것 (WCAG 2.4.7) | ❌ | 현재 브라우저 기본 외곽선에만 의존. `:focus-visible` 링 스타일과 토큰(예: 포커스 링 색·두께·간격)이 Figma에 없음 → 토큰을 정한 뒤 Figma(Focus 상태)와 코드에 같이 추가 |
| 포커스 링은 배경과 3:1 이상 대비 (WCAG 2.4.11 / 1.4.11) | ❌ | 위 토큰을 정할 때 함께 확인 |
| 마우스 클릭으로는 링을 띄우지 않음 | — | `:focus-visible` 사용 권장 |

### 긴 텍스트
| 요구사항 | 상태 | 비고 |
|---|---|---|
| 라벨은 한 줄, 짧은 동사형 | ⚠️ | 최대 길이 제안(확정 아님): CardBottom 18자 이내 (폭 342 − 좌우 여백 48 = 294px, 15px 한글 기준). Standalone·Small은 놓이는 자리 폭에 따라 정함 |
| 라벨이 길어도 버튼 밖으로 넘치지 않을 것 | ❌ | 현재 `white-space: nowrap` + 고정 높이라 긴 라벨은 넘침. 말줄임(…)과 최대 폭 규칙, 또는 2줄 허용 중 하나를 정해야 함 |
| 글자 200% 확대 시 잘리지 않을 것 (WCAG 1.4.4) | ❌ | 높이가 고정값이라 글자를 키우면 잘릴 수 있음 → `min-height`로 바꾸는 것을 권장 |
| 다국어 확장 시 폭이 늘어도 레이아웃 유지 | ⚠️ | Standalone은 내용 폭에 맞춰 늘어남. CardBottom은 위 넘침 문제와 같음 |

### 이름과 의미
| 요구사항 | 상태 | 비고 |
|---|---|---|
| 접근 가능한 이름이 항상 있을 것 | ⚠️ | `label`이 이름이 됨. 빈 문자열 금지 (R8) |
| 장식 아이콘은 읽히지 않을 것 | ✅ | 기본 아이콘 `aria-hidden="true"`. 교체 아이콘도 같은 처리 필요 |
| 상태 전달 | ✅ | `disabled` + `aria-disabled` |

### 대비 (WCAG 2.2 AA, 계산값)
| 조합 | 대비 | 기준 | 상태 |
|---|---|---|---|
| Main 글자 (흰색 / `#19C6D1`) | 2.09 : 1 | 4.5 : 1 (15px Bold는 큰 글자 아님) | ❌ |
| Outlined·Ghost 글자 (`#19C6D1` / 흰 배경) | 2.09 : 1 | 4.5 : 1 | ❌ |
| Alternative 글자 (`#12324A` / `#E8EEF3`) | 11.36 : 1 | 4.5 : 1 | ✅ |
| Outlined 테두리 (`#C2CDDD` / 흰 배경) | 1.61 : 1 | 3 : 1 (UI 경계) | ❌ |
| Alternative 아이콘 (`#7C929F` / `#E8EEF3`) | 2.78 : 1 | 3 : 1 (그래픽) | ❌ |
| Ghost 글자를 어두운 배경(`#0C2C44`)에 둘 때 | 6.88 : 1 | 4.5 : 1 | ✅ (참고) |
| Disabled 글자 | 2.01 : 1 | 기준 제외 (비활성) | — |

청록 계열이 흰색과 함께 쓰일 때 모두 기준에 못 미친다. 버튼만의 문제가 아니라 Atomic `Teal/500` 자체의 문제이므로, 더 어두운 청록 단계를 Atomic에 추가하고 Semantic 연결을 바꾸는 방식으로 해결하는 것을 권장한다 (토큰 변경이므로 Figma와 함께 결정).

### 터치 영역
| 요구사항 | 상태 | 비고 |
|---|---|---|
| 최소 24×24 (WCAG 2.5.8 AA) | ✅ | Small 높이 32 |
| 권장 44×44 (WCAG 2.5.5 AAA, iOS HIG) | ⚠️ | Small은 32. 주변 여백을 두거나 터치 영역만 넓히는 방식 검토 |

---

## 7. 알려진 미충족 항목 (우선순위 순)

1. 글자·테두리 대비 부족 (Main, Outlined, Ghost, Alternative 아이콘) — 토큰 결정 필요
2. 포커스 표시 스타일과 토큰 없음 — Figma Focus 상태 + 코드 동시 추가
3. 긴 라벨 처리 규칙 없음 (넘침) — 말줄임 / 2줄 중 결정
4. 고정 높이로 인한 글자 확대 잘림 — `min-height` 전환
5. Figma 미등록 토큰 (`pending-tokens.css`) — 높이·아이콘 크기·테두리·글꼴·그림자 등록, Small 높이 토큰 이름 확정
6. `iconL`/`iconR` 허용 범위가 넓음 — 아이콘 세트 정리 후 이름 유니온으로 좁히기

## 8. 변경 규칙

- Variant·Property를 추가하거나 바꿀 때는 **Figma → 이 문서 → 코드** 순서로 반영하고, 세 곳의 이름과 값을 같게 유지한다.
- 토큰 값만 바뀌면 `figma-variables.json` 갱신 → `npm run tokens`. 컴포넌트 코드는 고치지 않는다.
- 이 문서의 대응표(3장)와 `WButton.tsx` 상단 주석 표는 항상 같아야 한다.

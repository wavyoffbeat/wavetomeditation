# WButton (Wave To Meditate)

Figma 컴포넌트 세트 `WButton`과 같은 스펙의 React + TypeScript 버튼.

## 구조
```
tokens/figma-variables.json      Figma 변수 원본 (Atomic 26, Semantic 27, Layout 5)
scripts/build-tokens.mjs         JSON → src/tokens/tokens.css 생성
src/tokens/tokens.css            자동 생성. 직접 수정 금지
src/tokens/pending-tokens.css    계획엔 있지만 Figma 미등록 토큰 (높이, 아이콘 크기, 테두리, 글꼴, 그림자)
src/components/WButton/          컴포넌트 (CSS는 var(--…)만 참조)
tests/types.test.tsx             허용되지 않는 값이 타입 오류가 되는지 확인
demo/                            24개 Variant 정적 미리보기
```

## 사용
```tsx
import { WButton } from './src';

<WButton />                                                      // Main / Large / Standalone / Default
<WButton type="Main" placement="CardBottom" label="숨결 명상 이어하기" />
<WButton type="Ghost" size="Small" leadingIcon label="추가" />
<WButton type="Outlined" state="Disabled" />
```

## Figma Property ↔ Prop
| Figma | Prop | 값 | 기본값 |
|---|---|---|---|
| Type | `type` | `'Main' \| 'Alternative' \| 'Outlined' \| 'Ghost'` | `'Main'` |
| Size | `size` | `'Large' \| 'Small'` | `'Large'` |
| Placement | `placement` | `'Standalone' \| 'CardBottom'` (Small은 Standalone만) | `'Standalone'` |
| State | `state` | `'Default' \| 'Disabled'` | `'Default'` |
| Label | `label` | string | `'명상 시작하기'` |
| Leading icon | `leadingIcon` | boolean | `false` |
| Icon L | `iconL` | ReactNode | `<CirclePlusIcon />` |
| Trailing icon | `trailingIcon` | boolean | `false` |
| Icon R | `iconR` | ReactNode | `<ArrowRightIcon />` |

HTML `<button>`의 `type` 속성은 Figma의 Type과 이름이 겹쳐서 `htmlType`으로 받는다. `disabled`, `style`, `className`은 막아 두었다 (비활성은 `state`, 모양은 토큰으로만).

## 명령
```
npm run tokens      # Figma 변수 JSON → tokens.css
npm run typecheck   # 타입 제한 테스트 포함
npm run demo        # demo/index.html 생성
npm run check       # 계약 검사 (원시값, 토큰 참조). 앱 검사: node scripts/check-contract.mjs <앱 폴더>
```

사용 규칙, 허용 값, 반례, 접근성 요구사항은 `docs/WButton.contract.md`를 따른다.

// 타입 제한 확인용. `npm run typecheck`가 통과하면 아래 @ts-expect-error 줄이 모두 실제로 막혀 있다는 뜻이다.
import { WButton } from '../src/components/WButton';

export const ok = [
  <WButton key="1" />,
  <WButton key="2" type="Ghost" size="Small" leadingIcon label="추가" />,
  <WButton key="3" type="Main" size="Large" placement="CardBottom" label="숨결 명상 이어하기" />,
  <WButton key="4" type="Outlined" state="Disabled" trailingIcon />,
  <WButton key="5" htmlType="submit" onClick={() => {}} />,
];

export const blocked = [
  // @ts-expect-error Figma에 없는 Type 값
  <WButton key="a" type="Primary" />,
  // @ts-expect-error Figma에 없는 Size 값
  <WButton key="b" size="Medium" />,
  // @ts-expect-error Small에는 CardBottom이 없다
  <WButton key="c" size="Small" placement="CardBottom" />,
  // @ts-expect-error State 값은 Default / Disabled 뿐
  <WButton key="d" state="Pressed" />,
  // @ts-expect-error 비활성은 state로만 지정한다
  <WButton key="e" disabled />,
  // @ts-expect-error 스타일을 직접 넣을 수 없다 (토큰만 사용)
  <WButton key="f" style={{ padding: 10 }} />,
];

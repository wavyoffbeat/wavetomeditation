import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { ArrowRightIcon, CirclePlusIcon } from './icons';
import './WButton.css';

/*
 * Figma 컴포넌트 세트 "WButton" 과 1:1 대응
 *
 * | Figma Property  | 형식          | 코드 Prop     | 기본값            |
 * |-----------------|---------------|---------------|-------------------|
 * | Type            | Variant       | type          | 'Main'            |
 * | Size            | Variant       | size          | 'Large'           |
 * | Placement       | Variant       | placement     | 'Standalone'      |
 * | State           | Variant       | state         | 'Default'         |
 * | Label           | Text          | label         | '명상 시작하기'    |
 * | Leading icon    | Boolean       | leadingIcon   | false             |
 * | Icon L          | Instance swap | iconL         | <CirclePlusIcon/> |
 * | Trailing icon   | Boolean       | trailingIcon  | false             |
 * | Icon R          | Instance swap | iconR         | <ArrowRightIcon/> |
 */

export const WBUTTON_TYPES = ['Main', 'Alternative', 'Outlined', 'Ghost'] as const;
export const WBUTTON_SIZES = ['Large', 'Small'] as const;
export const WBUTTON_PLACEMENTS = ['Standalone', 'CardBottom'] as const;
export const WBUTTON_STATES = ['Default', 'Disabled'] as const;

export type WButtonType = (typeof WBUTTON_TYPES)[number];
export type WButtonSize = (typeof WBUTTON_SIZES)[number];
export type WButtonPlacement = (typeof WBUTTON_PLACEMENTS)[number];
export type WButtonState = (typeof WBUTTON_STATES)[number];

/** Figma와 같이 CardBottom은 Large에서만 허용한다. */
type WButtonSizePlacement =
  | { size?: 'Large'; placement?: WButtonPlacement }
  | { size: 'Small'; placement?: 'Standalone' };

type NativeButtonProps = Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  // Figma Property와 이름이 겹치거나(type), State가 대신하는(disabled) 속성은 막는다.
  'type' | 'disabled' | 'children' | 'style' | 'className'
>;

export type WButtonProps = NativeButtonProps &
  WButtonSizePlacement & {
    type?: WButtonType;
    state?: WButtonState;
    label?: string;
    leadingIcon?: boolean;
    iconL?: ReactNode;
    trailingIcon?: boolean;
    iconR?: ReactNode;
    /** HTML button의 type 속성. Figma의 Type과 겹쳐서 이름을 바꿨다. */
    htmlType?: 'button' | 'submit' | 'reset';
  };

export function WButton({
  type = 'Main',
  size = 'Large',
  placement = 'Standalone',
  state = 'Default',
  label = '명상 시작하기',
  leadingIcon = false,
  iconL = <CirclePlusIcon />,
  trailingIcon = false,
  iconR = <ArrowRightIcon />,
  htmlType = 'button',
  ...rest
}: WButtonProps) {
  const disabled = state === 'Disabled';
  return (
    <button
      {...rest}
      type={htmlType}
      className="wbutton"
      data-type={type}
      data-size={size}
      data-placement={placement}
      data-state={state}
      disabled={disabled}
      aria-disabled={disabled || undefined}
    >
      {leadingIcon && <span className="wbutton__icon">{iconL}</span>}
      <span className="wbutton__label">{label}</span>
      {trailingIcon && <span className="wbutton__icon">{iconR}</span>}
    </button>
  );
}

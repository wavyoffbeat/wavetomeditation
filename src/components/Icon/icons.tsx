// Figma WFMv2에서 내보낸 아이콘 SVG (2026-12-06, use_figma exportAsync).
// 모양(path)은 그대로 두고 색만 currentColor로 바꿔 Semantic 아이콘 토큰을 따르게 했다 (WButton icons.tsx와 같은 방식).
// 모든 아이콘은 장식용(aria-hidden). 의미는 버튼·링크의 이름으로 전달한다.
import type { SVGProps } from 'react';

type IconProps = SVGProps<SVGSVGElement>;

const base = { fill: 'none', 'aria-hidden': true, focusable: false } as const;

/** icon/bell (2056:1029) 22×22, stroke 1.65 */
export function BellIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 22 22" {...base} {...props}>
      <path
        d="M5.49999 14.6667V10.0833C5.49999 8.62464 6.07945 7.2257 7.1109 6.19424C8.14235 5.16279 9.5413 4.58333 11 4.58333C12.4587 4.58333 13.8576 5.16279 14.8891 6.19424C15.9205 7.2257 16.5 8.62464 16.5 10.0833V14.6667L18.3333 16.5H3.66666L5.49999 14.6667Z"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M9.16666 19.25H12.8333" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** icon/calendar (2056:1057) 24×24, stroke 1.8 */
export function CalendarIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" {...base} {...props}>
      <path
        d="M5 5H19C20.1046 5 21 5.89543 21 7V19C21 20.1046 20.1046 21 19 21H5C3.89543 21 3 20.1046 3 19V7C3 5.89543 3.89543 5 5 5Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M3 10H21M8 3V7M16 3V7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** icon/home (2056:1060) 24×24, stroke 1.8 */
export function HomeIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" {...base} {...props}>
      <path
        d="M3 10.5L12 3L21 10.5V20C21 20.2652 20.8946 20.5196 20.7071 20.7071C20.5196 20.8946 20.2652 21 20 21H15V15H9V21H4C3.73478 21 3.48043 20.8946 3.29289 20.7071C3.10536 20.5196 3 20.2652 3 20V10.5Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** icon/sliders (2056:1063) 24×24, stroke 1.8 */
export function SlidersIcon(props: IconProps) {
  const s = { stroke: 'currentColor', strokeWidth: '1.8', strokeLinecap: 'round', strokeLinejoin: 'round' } as const;
  return (
    <svg viewBox="0 0 24 24" {...base} {...props}>
      <path d="M4 6H13M19 6H20M4 12H7M13 12H20M4 18H15" {...s} />
      <path d="M18.5 6C18.5 7.38071 17.3807 8.5 16 8.5C14.6193 8.5 13.5 7.38071 13.5 6C13.5 4.61929 14.6193 3.5 16 3.5C17.3807 3.5 18.5 4.61929 18.5 6Z" {...s} />
      <path d="M12.5 12C12.5 13.3807 11.3807 14.5 10 14.5C8.61929 14.5 7.5 13.3807 7.5 12C7.5 10.6193 8.61929 9.5 10 9.5C11.3807 9.5 12.5 10.6193 12.5 12Z" {...s} />
      <path d="M20.5 18C20.5 19.3807 19.3807 20.5 18 20.5C16.6193 20.5 15.5 19.3807 15.5 18C15.5 16.6193 16.6193 15.5 18 15.5C19.3807 15.5 20.5 16.6193 20.5 18Z" {...s} />
    </svg>
  );
}

/** icon/waves (2056:1162) 20×20, stroke 1.5 */
export function WavesIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 20 20" {...base} {...props}>
      <path
        d="M1.66669 7.5C3.75002 5.83333 5.83335 5.83333 7.91669 7.5C10 9.16667 12.0834 9.16667 14.1667 7.5C16.25 5.83333 17.0834 6.25 18.3334 7.5M1.66669 12.5C3.75002 10.8333 5.83335 10.8333 7.91669 12.5C10 14.1667 12.0834 14.1667 14.1667 12.5C16.25 10.8333 17.0834 11.25 18.3334 12.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** icon/heart (2056:1167) 20×20, stroke 1.5 */
export function HeartIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 20 20" {...base} {...props}>
      <path
        d="M10 16.6667C10 16.6667 3.75002 12.8333 2.25002 9.00001C1.89639 7.97229 1.96551 6.8462 2.44217 5.86944C2.91882 4.89269 3.76397 4.1453 4.79168 3.79167C5.8194 3.43805 6.94549 3.50717 7.92225 3.98383C8.899 4.46048 9.64639 5.30563 10 6.33334C10.3536 5.30563 11.101 4.46048 12.0778 3.98383C13.0545 3.50717 14.1806 3.43805 15.2083 3.79167C16.2361 4.1453 17.0812 4.89269 17.5579 5.86944C18.0345 6.8462 18.1036 7.97229 17.75 9.00001C16.25 12.8333 10 16.6667 10 16.6667Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** icon/moon (2056:1172) 20×20, stroke 1.5 */
export function MoonIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 20 20" {...base} {...props}>
      <path
        d="M17.0833 11.25C16.8322 12.5074 16.2445 13.6731 15.3829 14.6227C14.5212 15.5723 13.418 16.2702 12.1908 16.6419C10.9636 17.0137 9.65852 17.0454 8.41476 16.7336C7.17099 16.4218 6.03518 15.7782 5.12849 14.8715C4.2218 13.9648 3.57824 12.829 3.26644 11.5852C2.95464 10.3415 2.98631 9.0364 3.35806 7.80922C3.72981 6.58204 4.42771 5.47879 5.37731 4.61714C6.32691 3.75549 7.49259 3.16776 8.75001 2.91666C7.64494 4.02173 7.02412 5.52052 7.02412 7.08332C7.02412 8.64613 7.64494 10.1449 8.75001 11.25C9.85508 12.3551 11.3539 12.9759 12.9167 12.9759C14.4795 12.9759 15.9783 12.3551 17.0833 11.25Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** icon/plus (2056:1179) 14×14, stroke 1.4 */
export function PlusIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 14 14" {...base} {...props}>
      <path d="M6.99996 1V9.16667M2.91663 5.08333H11.0833" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

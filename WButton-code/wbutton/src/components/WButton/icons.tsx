// Figma 컴포넌트 Icon/circle-plus, Icon/arrow-right 에서 내보낸 SVG.
// 색은 currentColor로 바꿔서 버튼의 아이콘 토큰을 따르게 했다.
import type { SVGProps } from 'react';

export function CirclePlusIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 14 14" fill="none" aria-hidden="true" {...props}>
      <path
        d="M12.25 7C12.25 9.89949 9.89949 12.25 7 12.25C4.1005 12.25 1.75 9.89949 1.75 7C1.75 4.1005 4.1005 1.75 7 1.75C9.89949 1.75 12.25 4.1005 12.25 7Z"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M4.66663 7H9.33329M6.99996 4.66666V9.33333"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ArrowRightIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 14 14" fill="none" aria-hidden="true" {...props}>
      <path d="M2.91663 7H10.5" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M7 3.20834L10.7917 7L7 10.7917" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

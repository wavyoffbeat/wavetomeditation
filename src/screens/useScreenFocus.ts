import { useEffect, useRef } from 'react';

let firstScreen = true;

/**
 * 화면이 바뀐 뒤 키보드 포커스를 새 화면 제목으로 옮긴다 (03 결정 4장 접근성).
 * 처음 열 때는 옮기지 않는다 (브라우저 기본 위치 유지). 화면이 바뀌면 맨 위로 스크롤한다.
 */
export function useScreenFocus<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useEffect(() => {
    if (firstScreen) {
      firstScreen = false;
      return;
    }
    window.scrollTo({ top: 0 });
    ref.current?.focus({ preventScroll: true });
  }, []);
  return ref;
}

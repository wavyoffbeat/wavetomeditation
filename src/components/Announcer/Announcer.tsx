import { createContext, useCallback, useContext, useRef, useState, type ReactNode } from 'react';
import './Announcer.css';

/**
 * 화면 읽기 프로그램에만 들리는 안내 (aria-live).
 * 구현 계획 04, 1장: 아직 연결된 화면이 없는 버튼은 이동 없이 "준비 중" 안내만 한다.
 * 같은 문장을 연달아 눌러도 다시 읽히도록 매번 내용을 비웠다가 채운다.
 */
const AnnounceContext = createContext<(message: string) => void>(() => {});

export function AnnouncerProvider({ children }: { children: ReactNode }) {
  const [message, setMessage] = useState('');
  const timer = useRef<number | undefined>(undefined);

  const announce = useCallback((next: string) => {
    window.clearTimeout(timer.current);
    setMessage('');
    timer.current = window.setTimeout(() => setMessage(next), 50);
  }, []);

  return (
    <AnnounceContext.Provider value={announce}>
      {children}
      <p className="announcer" role="status" aria-live="polite" aria-atomic="true">
        {message}
      </p>
    </AnnounceContext.Provider>
  );
}

export const useAnnounce = () => useContext(AnnounceContext);

/** 아직 만들지 않은 기능 버튼에 쓰는 안내 문구 */
export const notReady = (feature: string) => `${feature} 기능은 준비 중이에요.`;

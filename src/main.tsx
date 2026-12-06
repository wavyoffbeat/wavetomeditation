import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

// 글꼴: Noto Sans KR 자체 호스팅 (시안에서 쓰는 굵기 400 · 500 · 700만)
import '@fontsource/noto-sans-kr/400.css';
import '@fontsource/noto-sans-kr/500.css';
import '@fontsource/noto-sans-kr/700.css';

// 계층 순서를 가장 먼저 선언해야 이후 CSS가 정해진 계층에 들어갑니다.
import './styles/layers.css';
// 토큰: Figma 변수에서 생성(tokens.css) + 미등록 토큰(pending-tokens.css). 컴포넌트보다 먼저.
import './tokens/tokens.css';
import './tokens/pending-tokens.css';
import './styles/base.css';
import './styles/transitions.css';

import { App } from './App';

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error('index.html에 #root 요소가 없습니다.');
}

createRoot(rootElement).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

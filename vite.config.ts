import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

/**
 * GitHub Pages는 https://wavyoffbeat.github.io/wavetomeditation/ 처럼 저장소 이름 아래에서 열린다.
 * `vite build --mode pages`(npm run build:pages)로 빌드할 때만 기준 경로를 저장소 이름으로 바꾼다.
 * 개발 서버와 일반 빌드는 그대로 '/'.
 */
const PAGES_BASE = '/wavetomeditation/';

export default defineConfig(({ mode }) => ({
  base: mode === 'pages' ? PAGES_BASE : '/',
  plugins: [react()],
  test: {
    include: ['tests/**/*.test.{ts,tsx}'],
    // types.test.tsx는 타입 검사(npm run typecheck)로만 확인하는 파일 (WButton 계약 4장)
    exclude: ['tests/types.test.tsx'],
  },
}));

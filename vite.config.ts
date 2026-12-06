import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  test: {
    include: ['tests/**/*.test.{ts,tsx}'],
    // types.test.tsx는 타입 검사(npm run typecheck)로만 확인하는 파일 (WButton 계약 4장)
    exclude: ['tests/types.test.tsx'],
  },
});

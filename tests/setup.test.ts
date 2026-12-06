import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const read = (path: string) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');

describe('프로젝트 설정 (구현 계획 04, 1단계)', () => {
  it('CSS 계층 순서가 계획과 같다', () => {
    expect(read('src/styles/layers.css')).toContain(
      '@layer tokens, base, layout, components, screens, transitions;',
    );
  });

  it('계층 선언이 다른 CSS보다 먼저 불러와진다', () => {
    const main = read('src/main.tsx');
    expect(main.indexOf("./styles/layers.css")).toBeGreaterThan(-1);
    expect(main.indexOf("./styles/layers.css")).toBeLessThan(main.indexOf("./styles/base.css"));
  });

  it('문서 언어가 한국어로 지정돼 있다', () => {
    expect(read('index.html')).toContain('<html lang="ko">');
  });

  it('Node 최소 버전이 계획(22.22 이상)과 같다', () => {
    const pkg = JSON.parse(read('package.json')) as { engines?: { node?: string } };
    expect(pkg.engines?.node).toBe('>=22.22.0');
  });
});

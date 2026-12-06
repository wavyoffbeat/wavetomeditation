import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';

// 07 검증에서 찾아 고친 오류가 다시 생기지 않게 막는 테스트
const root = fileURLToPath(new URL('..', import.meta.url));
const read = (p: string) => readFileSync(join(root, p), 'utf8');
const walk = (d: string): string[] =>
  readdirSync(d).flatMap((n) => (statSync(join(d, n)).isDirectory() ? walk(join(d, n)) : [join(d, n)]));

describe('07 검증 회귀 테스트', () => {
  it('-webkit-backdrop-filter를 쓰지 않는다 (빌드 압축 시 표준 속성이 빠져 유리 흐림이 사라졌던 오류)', () => {
    const hits = walk(join(root, 'src'))
      .filter((f) => f.endsWith('.css'))
      .filter((f) => readFileSync(f, 'utf8').includes('-webkit-backdrop-filter'));
    expect(hits).toEqual([]);
  });

  it('글꼴 토큰 줄높이가 Figma 글자 상자 높이와 같다 (26→31, 15→18, 12→14, 11→13)', () => {
    const css = read('src/tokens/pending-tokens.css');
    expect(css).toContain('--text-display-regular: 400 26px/31px');
    expect(css).toContain('--text-display-bold: 700 26px/31px');
    expect(css).toContain('--text-title-bold: 700 15px/18px');
    expect(css).toContain('--text-body-medium: 500 12px/14px');
    expect(css).toContain('--text-caption-regular: 400 11px/13px');
  });

  it('루틴 단계의 시각은 가운데가 아니라 아이콘 원 위쪽 기준으로 놓는다', () => {
    const css = read('src/components/TimelineItem/TimelineItem.css');
    expect(css).toMatch(/\.timeline__time \{[^}]*align-self: flex-start;[^}]*margin-top: var\(--layout-timeline-time-top\)/);
  });

  it('내비 배경은 홈과 루틴·설정이 다른 그림을 쓴다 (시안의 별 점 위치)', () => {
    const tsx = read('src/components/BottomNav/BottomNav.tsx');
    expect(tsx).toContain("activeTab === 'home' ? navCurveUrl : navCurveAltUrl");
    expect(statSync(join(root, 'src/assets/illustrations/nav-curve-alt.svg')).size).toBeGreaterThan(0);
  });
});

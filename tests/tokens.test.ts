import { execFileSync } from 'node:child_process';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';

const root = fileURLToPath(new URL('..', import.meta.url));
const read = (p: string) => readFileSync(join(root, p), 'utf8');
const defined = () =>
  new Set([...(read('src/tokens/tokens.css') + read('src/tokens/pending-tokens.css')).matchAll(/(--[a-z0-9-]+)\s*:/g)].map((m) => m[1]));

type MapEntry = { figma: string; code: string | null; candidates?: string[] };

describe('디자인 토큰 (구현 계획 04, V-T3)', () => {
  it('Figma 변수 JSON에서 다시 만든 tokens.css가 저장된 파일과 같다', () => {
    const before = read('src/tokens/tokens.css');
    execFileSync(process.execPath, [join(root, 'scripts/build-tokens.mjs')], { stdio: 'pipe' });
    expect(read('src/tokens/tokens.css')).toBe(before);
  });

  it('Figma 승인 토큰 개수: Atomic 26 · Semantic 27 · Layout 5', () => {
    const json = JSON.parse(read('tokens/figma-variables.json'));
    expect(json.collections.Atomic).toHaveLength(26);
    expect(json.collections.Semantic).toHaveLength(27);
    expect(json.collections.Layout).toHaveLength(5);
  });

  it('이름 대응표의 대상(확정 항목)과 후보가 모두 정의돼 있다', () => {
    const map = JSON.parse(read('tokens/figma-name-map.json')).map as MapEntry[];
    const names = defined();
    for (const entry of map) {
      if (entry.code) expect(names.has(entry.code), entry.code).toBe(true);
      for (const c of entry.candidates ?? []) expect(names.has(c), c).toBe(true);
    }
  });

  it('설정 화면의 승인 목록 밖 이름 5개가 모두 대응표에 있다', () => {
    const map = JSON.parse(read('tokens/figma-name-map.json')).map as MapEntry[];
    expect(map.map((e) => e.figma).sort()).toEqual(
      ['Elevation/Raised/Small', 'border-neutral-strong', 'radius-control-full', 'spacing-scale-05', 'spacing-scale-10'].sort(),
    );
  });

  it('src 안 CSS가 쓰는 토큰은 모두 정의돼 있다 (같은 파일 안 지역 변수 제외)', () => {
    const names = defined();
    const walk = (d: string): string[] =>
      readdirSync(d).flatMap((n) => (statSync(join(d, n)).isDirectory() ? walk(join(d, n)) : [join(d, n)]));
    const missing: string[] = [];
    for (const file of walk(join(root, 'src')).filter((f) => f.endsWith('.css'))) {
      const text = readFileSync(file, 'utf8');
      const local = new Set([...text.matchAll(/(--[a-z0-9_-]+)\s*:/g)].map((m) => m[1]));
      for (const [, name] of text.matchAll(/var\((--[a-z0-9_-]+)/g)) {
        if (!names.has(name) && !local.has(name)) missing.push(`${file}: ${name}`);
      }
    }
    expect(missing).toEqual([]);
  });

  it('계약 검사(컴포넌트 + 앱)가 통과한다', () => {
    const out = execFileSync(process.execPath, [join(root, 'scripts/check-contract.mjs'), join(root, 'src')], { encoding: 'utf8' });
    expect(out).toContain('통과');
  });
});

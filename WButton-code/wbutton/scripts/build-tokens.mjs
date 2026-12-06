// Figma 변수(tokens/figma-variables.json)를 CSS Variables로 변환한다.
// 이름 규칙: Figma 경로 "A/B/CdEf" -> "--a-b-cd-ef" (Figma에 등록한 Web 코드 이름과 같은 규칙)
import { readFileSync, writeFileSync } from 'node:fs';

const src = JSON.parse(readFileSync(new URL('../tokens/figma-variables.json', import.meta.url)));
const toVar = (path) =>
  '--' + path.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase().replace(/\//g, '-');

const hex = ([r, g, b, a]) => {
  const h = [r, g, b].map((n) => n.toString(16).padStart(2, '0')).join('').toUpperCase();
  return a < 1 ? `#${h}${Math.round(a * 255).toString(16).padStart(2, '0').toUpperCase()}` : `#${h}`;
};

const { Atomic, Semantic, Layout } = src.collections;
const atomicNames = new Set(Atomic.map(([n]) => n));

const lines = [
  '/* 자동 생성 파일: scripts/build-tokens.mjs. 직접 수정하지 말고 Figma 변수를 바꾼 뒤 다시 생성할 것 */',
  `/* ${src.source} */`,
  '',
  ':root {',
  '  /* Atomic: 컴포넌트에서 직접 쓰지 않는다 (Figma에서도 숨김) */',
  ...Atomic.map(([n, rgba]) => `  ${toVar(n)}: ${hex(rgba)};`),
  '',
  '  /* Semantic: Atomic을 참조한다 */',
  ...Semantic.map(([n, ref]) => {
    if (!atomicNames.has(ref)) throw new Error(`Semantic ${n} -> 알 수 없는 Atomic ${ref}`);
    return `  ${toVar(n)}: var(${toVar(ref)});`;
  }),
  '',
  '  /* Layout */',
  ...Layout.map(([n, v]) => `  ${toVar(n)}: ${v}px;`),
  '}',
  '',
];

writeFileSync(new URL('../src/tokens/tokens.css', import.meta.url), lines.join('\n'));
console.log(`tokens.css: Atomic ${Atomic.length}, Semantic ${Semantic.length}, Layout ${Layout.length}`);

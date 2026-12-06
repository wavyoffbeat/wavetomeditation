// Figma 변수(tokens/figma-variables.json)를 CSS Variables로 변환한다.
// 이름 규칙: Figma 경로 "A/B/CdEf" -> "--a-b-cd-ef" (Figma에 등록한 Web 코드 이름과 같은 규칙)
//
// 출처: WButton-code/wbutton/scripts/build-tokens.mjs (원본은 보존)
// 06단계에서 바꾼 점
//   1) Windows에서도 경로가 맞도록 fileURLToPath 사용
//   2) 이름 대응표(tokens/figma-name-map.json)의 대상 토큰이 실제로 정의돼 있는지 확인. 없으면 실패
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const path = (p) => fileURLToPath(new URL(p, import.meta.url));
const src = JSON.parse(readFileSync(path('../tokens/figma-variables.json'), 'utf8'));
const nameMap = JSON.parse(readFileSync(path('../tokens/figma-name-map.json'), 'utf8'));

export const toVar = (name) =>
  '--' + name.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase().replace(/\//g, '-');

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

const tokensCss = lines.join('\n');
writeFileSync(path('../src/tokens/tokens.css'), tokensCss);

// 이름 대응표 확인: 대상이 정의돼 있어야 한다. 확정하지 않은 항목(code: null)은 경고만 한다.
const pending = readFileSync(path('../src/tokens/pending-tokens.css'), 'utf8');
const defined = new Set([...(tokensCss + pending).matchAll(/(--[a-z0-9-]+)\s*:/g)].map((m) => m[1]));
const missing = [];
const unresolved = [];
for (const entry of nameMap.map) {
  if (entry.code === null) unresolved.push(entry.figma);
  else if (!defined.has(entry.code)) missing.push(`${entry.figma} -> ${entry.code}`);
}
if (missing.length) {
  console.error(`이름 대응표의 대상 토큰이 정의되지 않음:\n  ${missing.join('\n  ')}`);
  process.exit(1);
}

console.log(`tokens.css: Atomic ${Atomic.length}, Semantic ${Semantic.length}, Layout ${Layout.length}`);
console.log(`이름 대응표: ${nameMap.map.length - unresolved.length}건 확인` + (unresolved.length ? `, 미확정 ${unresolved.length}건 (${unresolved.join(', ')})` : ''));

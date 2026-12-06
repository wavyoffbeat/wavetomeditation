// WButton 계약 검사.
//   node scripts/check-contract.mjs            컴포넌트 자체 검사
//   node scripts/check-contract.mjs <앱 폴더>   + 앱 코드에서 우회 사용 검사
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, extname } from 'node:path';

const root = new URL('..', import.meta.url).pathname;
const read = (p) => readFileSync(join(root, p), 'utf8');
const errors = [];

// 1) 컴포넌트 안에 원시값이 없는지 (헥사, px, rgb/hsl)
for (const f of ['src/components/WButton/WButton.css', 'src/components/WButton/WButton.tsx']) {
  read(f).split('\n').forEach((line, i) => {
    if (/^\s*(\/\*|\*|\/\/)/.test(line)) return;
    if (/#[0-9a-fA-F]{3,8}\b|\b\d+(\.\d+)?px\b|\brgba?\(|\bhsla?\(/.test(line))
      errors.push(`[원시값] ${f}:${i + 1}  ${line.trim()}`);
  });
}

// 2) 컴포넌트가 쓰는 토큰이 모두 정의되어 있는지, Atomic을 직접 쓰지 않는지
const defined = new Set(
  [...(read('src/tokens/tokens.css') + read('src/tokens/pending-tokens.css')).matchAll(/(--[a-z0-9-]+)\s*:/g)].map((m) => m[1]),
);
const css = read('src/components/WButton/WButton.css');
const localVars = new Set([...css.matchAll(/(--_[a-z0-9-]+)\s*:/g)].map((m) => m[1]));
for (const [, name] of css.matchAll(/var\((--[a-z0-9_-]+)/g)) {
  if (name.startsWith('--_')) {
    if (!localVars.has(name)) errors.push(`[내부 변수] ${name} 를 쓰지만 정의가 없음`);
    continue;
  }
  if (name.startsWith('--palette-')) errors.push(`[Atomic 직접 참조] ${name} → Semantic 토큰을 쓸 것`);
  if (!defined.has(name)) errors.push(`[정의 없는 토큰] ${name}`);
}

// 3) (선택) 앱 코드에서 시스템 우회 검사
const appDir = process.argv[2];
if (appDir) {
  const walk = (d) =>
    readdirSync(d).flatMap((n) => {
      const p = join(d, n);
      if (n === 'node_modules' || n.startsWith('.')) return [];
      return statSync(p).isDirectory() ? walk(p) : [p];
    });
  for (const file of walk(appDir)) {
    if (file.includes(join('components', 'WButton'))) continue;
    const ext = extname(file);
    const text = readFileSync(file, 'utf8');
    const lines = text.split('\n');
    lines.forEach((line, i) => {
      const at = `${file}:${i + 1}`;
      if (['.css', '.scss', '.less'].includes(ext) && /\.wbutton\b/.test(line)) errors.push(`[스타일 덮어쓰기] ${at}  ${line.trim()}`);
      if (/--_[a-z]/.test(line)) errors.push(`[내부 변수 사용] ${at}  ${line.trim()}`);
      if (['.tsx', '.jsx'].includes(ext) && /<button\b[^>]*className=["'`{][^>]*wbutton/.test(line)) errors.push(`[클래스 흉내] ${at}  ${line.trim()}`);
      if (['.tsx', '.jsx', '.ts', '.js'].includes(ext) && /as\s+any|@ts-ignore/.test(line) && /WButton/.test(lines.slice(Math.max(0, i - 2), i + 3).join('\n')))
        errors.push(`[타입 우회] ${at}  ${line.trim()}`);
    });
  }
}

if (errors.length) {
  console.error(`WButton 계약 위반 ${errors.length}건\n` + errors.join('\n'));
  process.exit(1);
}
console.log('WButton 계약 검사 통과' + (appDir ? ` (앱: ${appDir})` : ''));

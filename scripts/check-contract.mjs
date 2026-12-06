// WButton 계약 검사 + 앱 토큰 사용 검사.
//   node scripts/check-contract.mjs            컴포넌트 자체 검사
//   node scripts/check-contract.mjs <앱 폴더>   + 앱 코드에서 우회 사용 검사
//
// 출처: WButton-code/wbutton/scripts/check-contract.mjs (원본은 보존)
// 06단계에서 바꾼 점
//   1) Windows에서도 경로가 맞도록 fileURLToPath 사용
//   2) 앱 검사에 "원시 색값·px 금지"와 "Atomic(--palette-*) 직접 사용 금지"를 더함 (구현 계획 04, V-T2)
//      토큰 정의 파일(src/tokens/)과 기본 스타일(src/styles/base.css)은 제외
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, extname, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const read = (p) => readFileSync(join(root, p), 'utf8');
const errors = [];
const isComment = (line) => /^\s*(\/\*|\*|\/\/)/.test(line);
const rawValue = /#[0-9a-fA-F]{3,8}\b|\b\d+(\.\d+)?px\b|\brgba?\(|\bhsla?\(/;

// 1) 컴포넌트 안에 원시값이 없는지 (헥사, px, rgb/hsl)
for (const f of ['src/components/WButton/WButton.css', 'src/components/WButton/WButton.tsx']) {
  read(f).split('\n').forEach((line, i) => {
    if (isComment(line)) return;
    if (rawValue.test(line)) errors.push(`[원시값] ${f}:${i + 1}  ${line.trim()}`);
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
  const skipTokenRules = (file) => {
    const rel = relative(root, file).split(sep).join('/');
    return rel.startsWith('src/tokens/') || rel === 'src/styles/base.css' || rel.startsWith('src/assets/');
  };
  for (const file of walk(appDir)) {
    if (file.includes(join('components', 'WButton'))) continue;
    const ext = extname(file);
    if (!['.css', '.scss', '.less', '.tsx', '.jsx', '.ts', '.js'].includes(ext)) continue;
    const text = readFileSync(file, 'utf8');
    const lines = text.split('\n');
    // 같은 파일 안에서 정의한 지역 변수(예: --nav-item-top)는 허용
    const fileVars = new Set([...text.matchAll(/(--[a-z0-9-]+)\s*:/g)].map((m) => m[1]));
    lines.forEach((line, i) => {
      const at = `${relative(root, file)}:${i + 1}`;
      if (['.css', '.scss', '.less'].includes(ext) && /\.wbutton\b/.test(line)) errors.push(`[스타일 덮어쓰기] ${at}  ${line.trim()}`);
      if (/--_[a-z]/.test(line)) errors.push(`[내부 변수 사용] ${at}  ${line.trim()}`);
      if (['.tsx', '.jsx'].includes(ext) && /<button\b[^>]*className=["'`{][^>]*wbutton/.test(line)) errors.push(`[클래스 흉내] ${at}  ${line.trim()}`);
      if (['.tsx', '.jsx', '.ts', '.js'].includes(ext) && /as\s+any|@ts-ignore/.test(line) && /WButton/.test(lines.slice(Math.max(0, i - 2), i + 3).join('\n')))
        errors.push(`[타입 우회] ${at}  ${line.trim()}`);
      if (skipTokenRules(file) || isComment(line)) return;
      // @media / @container 조건의 구간 경계(03 결정 3장)는 CSS 변수를 쓸 수 없어 예외로 둔다
      const isQuery = /^\s*@(media|container)\b/.test(line);
      if (['.css', '.scss', '.less'].includes(ext) && !isQuery && rawValue.test(line)) errors.push(`[원시값] ${at}  ${line.trim()}`);
      if (/var\(--palette-/.test(line)) errors.push(`[Atomic 직접 참조] ${at}  ${line.trim()}`);
      for (const [, name] of line.matchAll(/var\((--[a-z0-9-]+)/g)) {
        if (!defined.has(name) && !fileVars.has(name) && !name.startsWith('--_')) errors.push(`[정의 없는 토큰] ${at}  ${name}`);
      }
    });
  }
}

if (errors.length) {
  console.error(`WButton 계약 위반 ${errors.length}건\n` + errors.join('\n'));
  process.exit(1);
}
console.log('WButton 계약 검사 통과' + (appDir ? ` (앱: ${appDir})` : ''));

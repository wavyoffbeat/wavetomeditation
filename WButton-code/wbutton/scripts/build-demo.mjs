// demo/render.tsx를 번들링해 정적 HTML(demo/index.html)로 만든다.
import { build } from 'esbuild';
import { readFileSync, writeFileSync } from 'node:fs';

const out = new URL('../demo/.render.mjs', import.meta.url).pathname;
await build({
  entryPoints: [new URL('../demo/render.tsx', import.meta.url).pathname],
  bundle: true,
  platform: 'node',
  format: 'esm',
  outfile: out,
  loader: { '.css': 'empty' },
  jsx: 'automatic',
  logLevel: 'error',
  packages: 'external',
});
const { renderDemo } = await import(out + '?' + Date.now());

const css = ['../src/tokens/tokens.css', '../src/tokens/pending-tokens.css', '../src/components/WButton/WButton.css']
  .map((p) => readFileSync(new URL(p, import.meta.url), 'utf8'))
  .join('\n');

// 데모 화면용 배치 스타일 (컴포넌트와 무관)
const page = `
body{margin:0;padding:24px;background:var(--surface-neutral-primary);font:var(--text-body-medium);color:var(--foreground-neutral-secondary)}
h2{font:var(--text-title-bold);color:var(--foreground-neutral-primary)}
.row{display:grid;grid-template-columns:160px 200px 342px 140px;align-items:center;gap:24px;margin-bottom:20px}
.cell.wide{width:342px}
`;

writeFileSync(
  new URL('../demo/index.html', import.meta.url),
  `<!doctype html><html lang="ko"><head><meta charset="utf-8"><title>WButton demo</title><style>${css}\n${page}</style></head><body>${renderDemo()}</body></html>`,
);
console.log('demo/index.html written');

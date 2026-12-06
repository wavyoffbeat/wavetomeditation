import { createRoot } from 'react-dom/client';
import '@fontsource/noto-sans-kr/400.css';
import '@fontsource/noto-sans-kr/500.css';
import '@fontsource/noto-sans-kr/700.css';
import './src/tokens/tokens.css';
import './src/tokens/pending-tokens.css';
import { WButton } from './src/components/WButton';
// Figma WButton (2064:627) 안 각 Variant 위치 (get_metadata)
const V: [string, string, string, string, number, number, number][] = [
  ['Main','Large','Standalone','Default',32,32,137],['Main','Large','CardBottom','Default',260,32,342],['Main','Small','Standalone','Default',650,41,99],
  ['Main','Large','Standalone','Disabled',32,122,137],['Main','Large','CardBottom','Disabled',260,122,342],['Main','Small','Standalone','Disabled',650,131,99],
  ['Alternative','Large','Standalone','Default',32,212,137],['Alternative','Large','CardBottom','Default',260,212,342],['Alternative','Small','Standalone','Default',650,221,99],
  ['Alternative','Large','Standalone','Disabled',32,302,137],['Alternative','Large','CardBottom','Disabled',260,302,342],['Alternative','Small','Standalone','Disabled',650,311,99],
  ['Outlined','Large','Standalone','Default',32,392,137],['Outlined','Large','CardBottom','Default',260,392,342],['Outlined','Small','Standalone','Default',650,401,99],
  ['Outlined','Large','Standalone','Disabled',32,482,137],['Outlined','Large','CardBottom','Disabled',260,482,342],['Outlined','Small','Standalone','Disabled',650,491,99],
  ['Ghost','Large','Standalone','Default',32,572,135],['Ghost','Large','CardBottom','Default',260,572,342],['Ghost','Small','Standalone','Default',650,581,97],
  ['Ghost','Large','Standalone','Disabled',32,662,135],['Ghost','Large','CardBottom','Disabled',260,662,342],['Ghost','Small','Standalone','Disabled',650,671,97],
];
function App() {
  return (
    <div style={{ position: 'relative', width: 781, height: 744, background: '#F5F5F5' }}>
      {V.map(([t, s, p, st, x, y, w]) => (
        <div key={`${t}${s}${p}${st}`} data-v={`${t}/${s}/${p}/${st}`} data-x={x} data-y={y} data-w={w}
          style={{ position: 'absolute', left: x, top: y, width: p === 'CardBottom' ? 342 : undefined }}>
          {s === 'Small'
            ? <WButton type={t as never} size="Small" state={st as never} />
            : <WButton type={t as never} size="Large" placement={p as never} state={st as never} />}
        </div>
      ))}
    </div>
  );
}
createRoot(document.getElementById('h')!).render(<App />);

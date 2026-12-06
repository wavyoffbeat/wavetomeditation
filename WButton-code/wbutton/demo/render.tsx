// 24개 Variant를 Figma와 같은 격자로 정적 HTML에 렌더링한다 (검증용).
import { renderToStaticMarkup } from 'react-dom/server';
import { WButton, WBUTTON_TYPES, WBUTTON_STATES } from '../src/components/WButton';

const layouts = [
  { size: 'Large', placement: 'Standalone' },
  { size: 'Large', placement: 'CardBottom' },
  { size: 'Small', placement: 'Standalone' },
] as const;

function Grid({ icons }: { icons: boolean }) {
  return (
    <div className="grid">
      {WBUTTON_TYPES.flatMap((type) =>
        WBUTTON_STATES.map((state) => (
          <div className="row" key={type + state}>
            <span className="cap">{type} · {state}</span>
            {layouts.map((l) => (
              <div className={l.placement === 'CardBottom' ? 'cell wide' : 'cell'} key={l.size + l.placement}>
                {l.size === 'Small' ? (
                  <WButton type={type} state={state} size="Small" leadingIcon={icons} trailingIcon={icons} label={icons ? '추가' : undefined} />
                ) : (
                  <WButton type={type} state={state} size="Large" placement={l.placement} leadingIcon={icons} trailingIcon={icons} label={icons ? '추가' : undefined} />
                )}
              </div>
            ))}
          </div>
        )),
      )}
    </div>
  );
}

export function renderDemo() {
  return renderToStaticMarkup(
    <main>
      <h2>WButton · 24 variants</h2>
      <Grid icons={false} />
      <h2>Leading / Trailing icon 켬</h2>
      <Grid icons />
    </main>,
  );
}

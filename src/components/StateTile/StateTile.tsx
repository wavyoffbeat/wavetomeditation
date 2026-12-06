import type { ReactNode } from 'react';
import './StateTile.css';

export type StateTileItem = { icon: ReactNode; label: string; value: string };

/** Figma Body state tiles (2056:1160) — 유리 효과 타일 3개 묶음 */
export function StateTiles({ items, label }: { items: StateTileItem[]; label: string }) {
  return (
    <ul className="state-tiles" aria-label={label}>
      {items.map((item) => (
        <li key={item.label} className="state-tile">
          <span className="state-tile__icon">{item.icon}</span>
          <span className="state-tile__label">{item.label}</span>
          <span className="state-tile__value">{item.value}</span>
        </li>
      ))}
    </ul>
  );
}

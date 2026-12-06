import './StatusPill.css';

/** Figma Pill/Status (2055:887) — 반투명 상태 태그 (점 + 12 Medium) */
export function StatusPill({ children }: { children: string }) {
  return (
    <p className="status-pill">
      <span className="status-pill__dot" aria-hidden="true" />
      {children}
    </p>
  );
}

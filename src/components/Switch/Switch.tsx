import './Switch.css';

type SwitchProps = {
  checked: boolean;
  onChange: (next: boolean) => void;
  /** 스위치 이름을 가진 요소의 id (설정 행 제목) */
  labelledBy: string;
  /** 설명 요소의 id (있으면) */
  describedBy?: string | undefined;
};

/**
 * Figma Switch / On · Off (2058:143, 2058:174).
 * 접근성: role="switch" + aria-checked. Space·Enter로 전환 (네이티브 button).
 * 손잡이 움직임 애니메이션은 03 결정 4장 범위 밖이라 넣지 않았다.
 */
export function Switch({ checked, onChange, labelledBy, describedBy }: SwitchProps) {
  return (
    <button
      type="button"
      role="switch"
      className="switch"
      aria-checked={checked}
      aria-labelledby={labelledBy}
      aria-describedby={describedBy}
      onClick={() => onChange(!checked)}
    >
      <span className="switch__knob" aria-hidden="true" />
    </button>
  );
}

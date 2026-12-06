import { useId, type ReactNode } from 'react';
import { ArrowRightIcon } from '../Icon';
import { Switch } from '../Switch/Switch';
import './Settings.css';

/** Figma 설정 그룹 (알림 설정, 명상 환경, 앱 정보 및 지원) — 흰 그룹 + 보라 라벨 + 행 목록 */
export function SettingsGroup({ label, children }: { label: string; children: ReactNode }) {
  const labelId = useId();
  return (
    <section className="settings-group" aria-labelledby={labelId}>
      <h2 id={labelId} className="settings-group__label">
        {label}
      </h2>
      <ul className="settings-group__rows">{children}</ul>
    </section>
  );
}

type RowSize = 'default' | 'comfortable';

/** 값과 화살표가 있는 행. 누르면 하위 화면으로 가는 행 (지금은 준비 중 안내) */
export function SettingsLinkRow({
  title,
  value,
  size = 'default',
  onSelect,
}: {
  title: string;
  value?: string;
  size?: RowSize;
  onSelect: () => void;
}) {
  return (
    <li className="settings-row" data-size={size}>
      <button type="button" className="settings-row__button" onClick={onSelect}>
        <span className="settings-row__title">{title}</span>
        {value && <span className="settings-row__value">{value}</span>}
        <span className="settings-row__arrow">
          <ArrowRightIcon />
        </span>
      </button>
    </li>
  );
}

/** 스위치가 있는 행 */
export function SettingsSwitchRow({
  title,
  description,
  checked,
  onChange,
  size = 'comfortable',
}: {
  title: string;
  description?: string;
  checked: boolean;
  onChange: (next: boolean) => void;
  size?: RowSize;
}) {
  const titleId = useId();
  const descriptionId = useId();
  return (
    <li className="settings-row" data-size={description ? 'with-description' : size}>
      <div className="settings-row__label">
        <span id={titleId} className="settings-row__title">
          {title}
        </span>
        {description && (
          <span id={descriptionId} className="settings-row__description">
            {description}
          </span>
        )}
      </div>
      <Switch checked={checked} onChange={onChange} labelledBy={titleId} describedBy={description ? descriptionId : undefined} />
    </li>
  );
}

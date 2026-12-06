import { SettingsGroup, SettingsLinkRow, SettingsSwitchRow } from '../../components/Settings/Settings';
import { notReady, useAnnounce } from '../../components/Announcer';
import { useSettings } from '../../state/SettingsContext';
import { useScreenFocus } from '../useScreenFocus';
import './SettingsScreen.css';

/** Figma WaveToMeditate_Settings_v2 (2058:8). 핵심 행동: 명상 환경 켜고 끄기 */
export function SettingsScreen() {
  const headingRef = useScreenFocus<HTMLHeadingElement>();
  const announce = useAnnounce();
  const { settings, setSetting } = useSettings();
  const open = (feature: string) => () => announce(notReady(feature));

  return (
    <div className="screen screen--settings">
      <div className="settings-intro">
        <h1 ref={headingRef} className="settings-intro__title" tabIndex={-1}>
          설정
        </h1>
        <p className="settings-intro__description">나만의 편안한 밤을 준비해요.</p>
      </div>

      <div className="settings-groups">
        <SettingsGroup label="알림 설정">
          <SettingsSwitchRow
            title="명상 알림"
            description="잠시 쉬어갈 시간을 알려드려요"
            checked={settings.meditationReminder}
            onChange={(v) => setSetting('meditationReminder', v)}
          />
          <SettingsLinkRow title="알림 시간" value="오후 10:00" onSelect={open('알림 시간 설정')} />
        </SettingsGroup>

        <SettingsGroup label="명상 환경">
          <SettingsLinkRow title="배경 사운드" value="잔잔한 파도" size="comfortable" onSelect={open('배경 사운드 선택')} />
          <SettingsSwitchRow
            title="호흡 가이드"
            checked={settings.breathingGuide}
            onChange={(v) => setSetting('breathingGuide', v)}
          />
          <SettingsSwitchRow title="햅틱 피드백" checked={settings.haptics} onChange={(v) => setSetting('haptics', v)} />
        </SettingsGroup>

        <SettingsGroup label="앱 정보 및 지원">
          <SettingsLinkRow title="도움말 및 문의" onSelect={open('도움말')} />
          <SettingsLinkRow title="앱 정보" value="버전 1.0.0" onSelect={open('앱 정보')} />
        </SettingsGroup>
      </div>
    </div>
  );
}

import { createContext, useContext, useReducer, type ReactNode } from 'react';

/**
 * 설정 스위치 3개의 켜짐/꺼짐 (구현 계획 04, 8장: 주소 + React Context).
 * 저장 방식: 메모리에만 둔다. 탭을 옮겨도 유지되고, 새로고침하면 시안의 기본값으로 돌아간다.
 * (브라우저 저장 여부는 04 미해결 4 — 사용자 결정 전이라 저장하지 않음)
 */
export type SettingsState = {
  meditationReminder: boolean;
  breathingGuide: boolean;
  haptics: boolean;
};

export type SettingKey = keyof SettingsState;

/** 시안(Settings_v2)의 초기 상태 */
export const initialSettings: SettingsState = {
  meditationReminder: true,
  breathingGuide: true,
  haptics: false,
};

export type SettingsAction = { type: 'set'; key: SettingKey; value: boolean };

export function settingsReducer(state: SettingsState, action: SettingsAction): SettingsState {
  switch (action.type) {
    case 'set':
      return state[action.key] === action.value ? state : { ...state, [action.key]: action.value };
  }
}

type SettingsContextValue = {
  settings: SettingsState;
  setSetting: (key: SettingKey, value: boolean) => void;
};

const SettingsContext = createContext<SettingsContextValue | null>(null);

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [settings, dispatch] = useReducer(settingsReducer, initialSettings);
  const setSetting = (key: SettingKey, value: boolean) => dispatch({ type: 'set', key, value });
  return <SettingsContext.Provider value={{ settings, setSetting }}>{children}</SettingsContext.Provider>;
}

export function useSettings() {
  const value = useContext(SettingsContext);
  if (!value) throw new Error('useSettings는 SettingsProvider 안에서만 쓸 수 있습니다.');
  return value;
}

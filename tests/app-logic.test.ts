import { describe, expect, it } from 'vitest';
import { TABS, documentTitle, tabForPath } from '../src/routes';
import { initialSettings, settingsReducer } from '../src/state/SettingsContext';

describe('라우팅 (구현 계획 04, 3장)', () => {
  it('하단 내비 순서는 루틴 · 홈 · 설정', () => {
    expect(TABS.map((t) => t.id)).toEqual(['routine', 'home', 'settings']);
  });

  it('주소로 탭을 찾고, 없는 주소는 홈', () => {
    expect(tabForPath('/').id).toBe('home');
    expect(tabForPath('/routine').id).toBe('routine');
    expect(tabForPath('/settings').id).toBe('settings');
    expect(tabForPath('/nope').id).toBe('home');
  });

  it('문서 제목은 "화면 · 서비스 이름"', () => {
    expect(documentTitle(tabForPath('/routine'))).toBe('루틴 · Wave To Meditate');
  });
});

describe('설정 상태 (구현 계획 04, 8장)', () => {
  it('초기값은 시안과 같다 (명상 알림 켬, 호흡 가이드 켬, 햅틱 끔)', () => {
    expect(initialSettings).toEqual({ meditationReminder: true, breathingGuide: true, haptics: false });
  });

  it('한 항목만 바뀌고 나머지는 그대로', () => {
    const next = settingsReducer(initialSettings, { type: 'set', key: 'haptics', value: true });
    expect(next).toEqual({ meditationReminder: true, breathingGuide: true, haptics: true });
  });

  it('같은 값이면 같은 객체를 돌려준다 (불필요한 다시 그리기 없음)', () => {
    expect(settingsReducer(initialSettings, { type: 'set', key: 'breathingGuide', value: true })).toBe(initialSettings);
  });
});

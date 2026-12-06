/** 하단 내비 3탭과 주소 (구현 계획 04, 3장) */
export type TabId = 'routine' | 'home' | 'settings';

export type TabRoute = {
  id: TabId;
  path: string;
  /** 내비 라벨 (활성 탭에서만 화면에 보임, 비활성은 화면 읽기 프로그램용으로만) */
  label: string;
  /** 문서 제목 앞부분 */
  title: string;
};

/** 화면 왼쪽부터 순서대로 */
export const TABS: readonly TabRoute[] = [
  { id: 'routine', path: '/routine', label: '루틴', title: '루틴' },
  { id: 'home', path: '/', label: '홈', title: '홈' },
  { id: 'settings', path: '/settings', label: '설정', title: '설정' },
] as const;

export const SERVICE_NAME = 'Wave To Meditate';

export const documentTitle = (tab: TabRoute) => `${tab.title} · ${SERVICE_NAME}`;

export function tabForPath(pathname: string): TabRoute {
  return TABS.find((tab) => tab.path === pathname) ?? (TABS[1] as TabRoute);
}

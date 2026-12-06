import type { ReactNode } from 'react';
import { NavLink } from 'react-router';
import { TABS, type TabId } from '../../routes';
import { CalendarIcon, HomeIcon, SlidersIcon } from '../Icon';
import navCurveUrl from '../../assets/illustrations/nav-curve.svg';
// 시안은 홈과 루틴·설정의 내비 배경 별 점 위치가 다르다 (2056:1045 / 2056:1197·2058:97)
import navCurveAltUrl from '../../assets/illustrations/nav-curve-alt.svg';
import './BottomNav.css';

const ICONS: Record<TabId, ReactNode> = {
  routine: <CalendarIcon />,
  home: <HomeIcon />,
  settings: <SlidersIcon />,
};

/**
 * Figma Bottom Nav (curved). 가운데가 솟은 곡선 배경 + 3탭.
 * 활성 탭: 청록 아이콘(Icon/Brand/Primary) + 위쪽 점(Status/Active/Primary) + 라벨.
 * 비활성 탭: 회청색 아이콘(Icon/Inverse/Inactive), 라벨은 화면 읽기 프로그램에만.
 * 전환: viewTransition (03 결정 4장). 활성 점은 같은 이름(nav-active-dot)으로 새 위치로 이어진다.
 */
export function BottomNav({ activeTab }: { activeTab: TabId }) {
  return (
    <nav className="bottom-nav" aria-label="주요 메뉴">
      <img className="bottom-nav__curve" src={activeTab === 'home' ? navCurveUrl : navCurveAltUrl} alt="" width={390} height={150} />
      <ul className="bottom-nav__list">
        {TABS.map((tab) => {
          const active = tab.id === activeTab;
          return (
            <li key={tab.id} className="bottom-nav__item" data-tab={tab.id}>
              <NavLink to={tab.path} end viewTransition className="bottom-nav__link" data-active={active}>
                {active && <span className="bottom-nav__dot" aria-hidden="true" />}
                <span className="bottom-nav__icon">{ICONS[tab.id]}</span>
                <span className={active ? 'bottom-nav__label' : 'bottom-nav__label visually-hidden'}>{tab.label}</span>
              </NavLink>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

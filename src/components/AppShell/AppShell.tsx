import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router';
import { documentTitle, tabForPath } from '../../routes';
import { AppHeader } from '../AppHeader/AppHeader';
import { BottomNav } from '../BottomNav/BottomNav';
import forestUrl from '../../assets/illustrations/night-forest.svg';
import meshUrl from '../../assets/illustrations/breath-mesh.svg';
import './AppShell.css';

/**
 * 세 화면 공통 틀 (구현 계획 04, 4장 AppShell).
 * - 배경층: 그라데이션 · 숲 일러스트 · Breath Mesh · Fade. 스크롤해도 움직이지 않는다 (03 결정 3-2)
 * - 헤더(로고 · 종) → 본문(화면) → 하단 내비(고정)
 * 배경층과 내비는 화면 밖(position: fixed)이라 따로 두고, 본문 열만 컨테이너(app)로 쓴다.
 */
export function AppShell() {
  const { pathname } = useLocation();
  const tab = tabForPath(pathname);

  useEffect(() => {
    document.title = documentTitle(tab);
  }, [tab]);

  return (
    <div className="app-root" data-tab={tab.id}>
      <div className="app-backdrop" aria-hidden="true">
        <div className="hero">
          <img className="hero__forest" src={forestUrl} alt="" width={390} height={480} />
          {tab.id !== 'settings' && <img className="hero__mesh" src={meshUrl} alt="" width={390} height={124} />}
          <div className="hero__fade" />
        </div>
      </div>

      <div className="app">
        <AppHeader />
        <main id="main" className="app__main" tabIndex={-1}>
          <Outlet />
        </main>
      </div>

      <BottomNav activeTab={tab.id} />
    </div>
  );
}

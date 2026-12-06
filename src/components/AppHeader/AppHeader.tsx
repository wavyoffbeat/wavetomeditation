import { notReady, useAnnounce } from '../Announcer';
import { BellIcon } from '../Icon';
import { SERVICE_NAME } from '../../routes';
import logoUrl from '../../assets/illustrations/logo-figure.svg';
import './AppHeader.css';

/** 공통 헤더: 로고 + 서비스 이름, 오른쪽 알림(종) 버튼 */
export function AppHeader() {
  const announce = useAnnounce();
  return (
    <header className="app-header">
      <p className="app-header__brand">
        <img className="app-header__logo" src={logoUrl} alt="" width={28} height={33} />
        {SERVICE_NAME}
      </p>
      <button type="button" className="app-header__bell" aria-label="알림" onClick={() => announce(notReady('알림'))}>
        <BellIcon />
      </button>
    </header>
  );
}

import { createBrowserRouter, Navigate } from 'react-router';
import { RouterProvider } from 'react-router/dom';
import { AppShell } from './components/AppShell/AppShell';
import { AnnouncerProvider } from './components/Announcer';
import { HomeScreen } from './screens/Home/HomeScreen';
import { RoutineScreen } from './screens/Routine/RoutineScreen';
import { SettingsScreen } from './screens/Settings/SettingsScreen';
import { SettingsProvider } from './state/SettingsContext';

/**
 * 주소 3개 (구현 계획 04, 3장): / 홈 · /routine 루틴 · /settings 설정. 없는 주소는 홈으로.
 * 배포처에서 없는 주소를 index.html로 돌려보내지 못하면 createHashRouter로 바꾸면 된다.
 * GitHub Pages처럼 하위 경로에 배포하면 Vite의 기준 경로(BASE_URL)를 basename으로 쓴다.
 * GitHub Pages는 없는 주소에 404.html을 보내므로, 배포 때 index.html을 404.html로 복사한다.
 */
const basename = import.meta.env.BASE_URL.replace(/\/$/, '') || '/';

const router = createBrowserRouter([
  {
    element: <AppShell />,
    children: [
      { index: true, element: <HomeScreen /> },
      { path: 'routine', element: <RoutineScreen /> },
      { path: 'settings', element: <SettingsScreen /> },
      { path: '*', element: <Navigate to="/" replace /> },
    ],
  },
], { basename });

export function App() {
  return (
    <SettingsProvider>
      <AnnouncerProvider>
        <RouterProvider router={router} />
      </AnnouncerProvider>
    </SettingsProvider>
  );
}

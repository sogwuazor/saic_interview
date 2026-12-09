import type { ReactNode, JSX } from 'react';
import Reports from '../pages/reports/reports.tsx';
import Search from '../pages/search/search.tsx';
import Alerts from '../pages/alerts/alerts.tsx';
import Dashboard from '../pages/dashboard/Dashboard.tsx';

export interface AppRouteConfig {
  id: string,
  path: string;
  label: string;
  element: ReactNode|JSX.Element;
  icon?: ReactNode|JSX.Element;
}
export const APP_ROUTES: AppRouteConfig[] = [
  {
    id: 'landing',
    path: '/',
    label: 'Landing',
  },
  {
    id: 'dashboard',
    path: '/dashboard',
    icon: 'home',
    label: 'Dashboard',
    element: <Dashboard />
  },
  {
    id: 'reports',
    path: '/reports',
    icon: 'reports',
    label: 'Reports',
    element: <Reports />,
  },
  {
    id: 'search',
    path: '/search',
    icon: 'search',
    label: 'Search',
    element: <Search />,
  },
  {
    id: 'alerts',
    path: '/alerts',
    icon: 'bell',
    label: 'Alerts',
    element: <Alerts />,
  },
];
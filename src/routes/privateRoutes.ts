import { lazy } from 'react';
import { RouteType } from './types';

const privateRoutes: RouteType[] = [
  { path: '/dashboard', element: lazy(() => import('../pages/Dashboard/Dashboard')) },
  { path: '/dashboard/:name', element: lazy(() => import('../pages/Dashboard/Dashboard')) },
  { path: '/account-setup', element: lazy(() => import('../pages/AccountSetup/AccountSetup')) },
  { path: '/account-setup/messege', element: lazy(() => import('../pages/AccountSetup/Components/FinishedInfo')) },
];

export default privateRoutes;

import layouts from './layouts';
import publicRoutes from './publicRoutes';
import privateRoutes from './privateRoutes';
import authRoutes from './authRoutes';
import { RouteType } from './types';

interface LayoutRoute {
  layout: React.FC;
  routes: RouteType[];
}

const routes: LayoutRoute[] = [
  { layout: layouts.auth, routes: authRoutes },
  { layout: layouts.main, routes: publicRoutes },
  { layout: layouts.dashboard, routes: privateRoutes },
];

export default routes;

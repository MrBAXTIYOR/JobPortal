import { lazy } from 'react';
import { RouteType } from './types';

const publicRoutes: RouteType[] = [
  { path: '/', element: lazy(() => import('../pages/Home/Home')) },
  { path: '/about', element: lazy(() => import('../pages/About/About')) },
  { path: '/contact', element: lazy(() => import('../pages/Contact/Contact')) },
  { path: '/faqs', element: lazy(() => import('../pages/Faqs/Faqs')) },
  { path: '/blog', element: lazy(() => import('../pages/Blog/Blog')) },
  { path: '/blog/detail', element: lazy(() => import('../pages/BlogDetail/BlogDetail')) },
  { path: '/find-job', element: lazy(() => import('../pages/FindJob/FindJob')) },
  { path: '/find-job/detail', element: lazy(() => import('../pages/JobDetail/JobDetail')) },
  { path: '/find-employers', element: lazy(() => import('../pages/FindEmployers/FindEmployers')) },
  { path: '/find-employers/detail', element: lazy(() => import('../pages/EmployersDetail/EmployersDetail')) },
];

export default publicRoutes;

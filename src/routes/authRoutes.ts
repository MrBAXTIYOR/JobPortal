import { lazy } from 'react';
import { RouteType } from './types';

const authRoutes: RouteType[] = [
  { path: '/sign-in', element: lazy(() => import('../pages/Auth/SignIn')) },
  { path: '/sign-up', element: lazy(() => import('../pages/Auth/SignUp')) },
  { path: '/email-verification', element: lazy(() => import('../pages/Auth/Verification/EmailVerification')) },
  { path: '/forget-password', element: lazy(() => import('../pages/Auth/ForgetPassword/ForgetPassword')) },
];

export default authRoutes;

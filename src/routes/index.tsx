import { createBrowserRouter } from 'react-router-dom';
import { MainLayout } from '@/layouts/MainLayout';
import { HomePage } from '@/pages/Home';
import { NotFoundPage } from '@/pages/NotFound';
import { WelcomePage } from '@/pages/Auth';

export const ROUTES = {
  WELCOME: '/',
  HOME: '/home',
  DISCOVER: '/discover',
  REELS: '/reels',
  CHAT: '/chat',
  PROFILE: '/profile',
  LOGIN: '/login',
  SIGNUP: '/signup',
  FORGOT_PASSWORD: '/forgot-password',
} as const;

export const router = createBrowserRouter([
  {
    path: ROUTES.WELCOME,
    element: <MainLayout />,
    children: [
      { index: true, element: <WelcomePage /> },
      {
        path: ROUTES.LOGIN,
        element: <WelcomePage initialStep="auth" initialAuthTab="login" />,
      },
      {
        path: ROUTES.SIGNUP,
        element: <WelcomePage initialStep="auth" initialAuthTab="signup" />,
      },
      {
        path: ROUTES.FORGOT_PASSWORD,
        element: <WelcomePage initialStep="forgot" />,
      },
      { path: ROUTES.HOME, element: <HomePage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
]);

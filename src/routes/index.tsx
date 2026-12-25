import { createBrowserRouter } from 'react-router-dom';
import { MainLayout } from '@/layouts/MainLayout';
import { AuthPage } from '@/pages/Auth';
import { HomePage } from '@/pages/Home';
import { NotFoundPage } from '@/pages/NotFound';
import { WelcomePage } from '@/pages/Welcome';

export const ROUTES = {
  WELCOME: '/',
  HOME: '/home',
  DISCOVER: '/discover',
  CHAT: '/chat',
  PROFILE: '/profile',
  LOGIN: '/login',
  SIGNUP: '/signup',
} as const;

export const router = createBrowserRouter([
  {
    path: ROUTES.WELCOME,
    element: <MainLayout />,
    children: [
      { index: true, element: <WelcomePage /> },
      { path: ROUTES.LOGIN, element: <AuthPage mode="login" /> },
      { path: ROUTES.SIGNUP, element: <AuthPage mode="signup" /> },
      { path: ROUTES.HOME, element: <HomePage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
]);

import type { RouteObject } from 'react-router';
import { AppLayout } from '@components';
import { GamePlaceholderPage } from '@/pages/GamePlaceholderPage';
import { HomePage } from '@/pages/HomePage';
import { NotFoundPage } from '@/pages/NotFoundPage';
import { RpsPage } from '@/pages/RpsPage';

export const routes: RouteObject[] = [
  {
    path: '/',
    element: <AppLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'rps/classic', element: <RpsPage mode="classic" /> },
      { path: 'rps/advanced', element: <RpsPage mode="advanced" /> },
      { path: 'hangman', element: <GamePlaceholderPage gameId="hangman" /> },
      { path: 'maze', element: <GamePlaceholderPage gameId="maze" /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
];

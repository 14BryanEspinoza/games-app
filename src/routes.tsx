import type { RouteObject } from 'react-router';
import { AppLayout } from '@components';
import { GamePlaceholderPage } from '@/pages/GamePlaceholderPage';
import { HomePage } from '@/pages/HomePage';
import { NotFoundPage } from '@/pages/NotFoundPage';

export const routes: RouteObject[] = [
  {
    path: '/',
    element: <AppLayout />,
    children: [
      { index: true, element: <HomePage /> },
      {
        path: 'rps/classic',
        element: <GamePlaceholderPage gameId="rps-classic" />,
      },
      {
        path: 'rps/advanced',
        element: <GamePlaceholderPage gameId="rps-advanced" />,
      },
      { path: 'hangman', element: <GamePlaceholderPage gameId="hangman" /> },
      { path: 'maze', element: <GamePlaceholderPage gameId="maze" /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
];

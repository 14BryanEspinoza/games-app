import type { RouteObject } from 'react-router';
import { AppLayout } from '@components/Organisms/AppLayout';
import { DailyPage } from '@/pages/DailyPage';
import { HangmanPage } from '@/pages/HangmanPage';
import { HomePage } from '@/pages/HomePage';
import { MazePage } from '@/pages/MazePage';
import { NotFoundPage } from '@/pages/NotFoundPage';
import { RpsPage } from '@/pages/RpsPage';
import { StatsPage } from '@/pages/StatsPage';

export const routes: RouteObject[] = [
  {
    path: '/',
    element: <AppLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'daily', element: <DailyPage /> },
      { path: 'rps/classic', element: <RpsPage mode="classic" /> },
      { path: 'rps/advanced', element: <RpsPage mode="advanced" /> },
      { path: 'hangman', element: <HangmanPage /> },
      { path: 'maze', element: <MazePage /> },
      { path: 'stats', element: <StatsPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
];

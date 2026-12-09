/* eslint-disable react-refresh/only-export-components -- route table file */
import { lazy } from 'react';
import type { RouteObject } from 'react-router';
import { AppLayout } from '@components/Organisms/AppLayout';
import { HomePage } from '@/pages/HomePage';

const DailyPage = lazy(() =>
  import('@/pages/DailyPage').then((module) => ({
    default: module.DailyPage,
  })),
);
const HangmanPage = lazy(() =>
  import('@/pages/HangmanPage').then((module) => ({
    default: module.HangmanPage,
  })),
);
const MazePage = lazy(() =>
  import('@/pages/MazePage').then((module) => ({
    default: module.MazePage,
  })),
);
const NotFoundPage = lazy(() =>
  import('@/pages/NotFoundPage').then((module) => ({
    default: module.NotFoundPage,
  })),
);
const RpsPage = lazy(() =>
  import('@/pages/RpsPage').then((module) => ({
    default: module.RpsPage,
  })),
);
const StatsPage = lazy(() =>
  import('@/pages/StatsPage').then((module) => ({
    default: module.StatsPage,
  })),
);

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

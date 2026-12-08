import { RouterProvider } from 'react-router';
import { StatsProvider, ThemeProvider } from '@context';
import { router } from '@/router';

export default function App() {
  return (
    <ThemeProvider>
      <StatsProvider>
        <RouterProvider router={router} />
      </StatsProvider>
    </ThemeProvider>
  );
}

import { formatDailyDate } from '@models/daily';

export interface DailyBannerProps {
  date: string;
}

export const DailyBanner = ({ date }: DailyBannerProps) => (
  <div
    aria-label="Reto diario"
    className="rounded-card border border-primary/40 bg-primary/10 px-4 py-3 text-center"
  >
    <p className="text-sm font-semibold text-primary">
      {`Reto diario · ${formatDailyDate(date)}`}
    </p>
    <p className="text-xs text-text-muted">
      El mismo desafío para todos. Vuelve mañana por uno nuevo.
    </p>
  </div>
);

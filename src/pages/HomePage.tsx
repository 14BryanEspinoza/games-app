import { GameCard } from '@components/Molecules/GameCard';
import { useStats } from '@context';
import { GAME_CATALOG } from '@models';
import { Link } from 'react-router';

export const HomePage = () => {
  const { stats } = useStats();

  return (
    <section className="space-y-8">
      <header className="space-y-3 text-center sm:text-left">
        <h1 className="text-3xl font-extrabold text-balance text-text sm:text-4xl">
          Elige tu juego
        </h1>

        <p className="mx-auto max-w-2xl text-sm text-text-muted sm:mx-0 sm:text-base">
          Cuatro minijuegos, una sola app. Todo corre en tu navegador.
        </p>
      </header>

      <Link
        to="/daily"
        className="glass-panel flex flex-col gap-2 rounded-card p-5 transition duration-200 hover:-translate-y-0.5 hover:border-primary hover:shadow-glow sm:flex-row sm:items-center sm:justify-between"
      >
        <div className="space-y-1">
          <h2 className="text-lg font-bold text-text">Reto diario</h2>
          <p className="text-sm text-text-muted">
            El mismo desafío para todos, sembrado por la fecha.
          </p>
        </div>

        <span className="text-sm font-semibold text-primary">
          Jugar el reto →
        </span>
      </Link>

      <div className="grid gap-4 sm:grid-cols-2">
        {GAME_CATALOG.map((game) => (
          <GameCard key={game.id} game={game} stats={stats.games[game.id]} />
        ))}
      </div>
    </section>
  );
};

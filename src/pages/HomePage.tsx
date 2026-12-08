import { GameCard } from '@components';
import { useStats } from '@context';
import { GAME_CATALOG } from '@models';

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

      <div className="grid gap-4 sm:grid-cols-2">
        {GAME_CATALOG.map((game) => (
          <GameCard key={game.id} game={game} stats={stats.games[game.id]} />
        ))}
      </div>
    </section>
  );
};

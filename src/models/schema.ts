import { z } from 'zod';
import type { ArcadeStats, GameStats, StoredStats } from '@models/score';

export const gameStatsSchema = z.object({
  played: z
    .number({ error: 'Las partidas jugadas deben ser un número' })
    .int({ error: 'Las partidas jugadas deben ser un número entero' })
    .min(0, { error: 'Las partidas jugadas no pueden ser negativas' }),
  wins: z
    .number({ error: 'Las victorias deben ser un número' })
    .int({ error: 'Las victorias deben ser un número entero' })
    .min(0, { error: 'Las victorias no pueden ser negativas' }),
  losses: z
    .number({ error: 'Las derrotas deben ser un número' })
    .int({ error: 'Las derrotas deben ser un número entero' })
    .min(0, { error: 'Las derrotas no pueden ser negativas' }),
  draws: z
    .number({ error: 'Los empates deben ser un número' })
    .int({ error: 'Los empates deben ser un número entero' })
    .min(0, { error: 'Los empates no pueden ser negativos' }),
  bestStreak: z
    .number({ error: 'La mejor racha debe ser un número' })
    .int({ error: 'La mejor racha debe ser un número entero' })
    .min(0, { error: 'La mejor racha no puede ser negativa' }),
  currentStreak: z
    .number({ error: 'La racha actual debe ser un número' })
    .int({ error: 'La racha actual debe ser un número entero' })
    .min(0, { error: 'La racha actual no puede ser negativa' }),
  bestScore: z
    .number({ error: 'El mejor puntaje debe ser un número' })
    .int({ error: 'El mejor puntaje debe ser un número entero' })
    .min(0, { error: 'El mejor puntaje no puede ser negativo' })
    .default(0),
}) satisfies z.ZodType<GameStats>;

export const arcadeStatsSchema = z.object({
  games: z.object({
    'rps-classic': gameStatsSchema,
    'rps-advanced': gameStatsSchema,
    hangman: gameStatsSchema,
    maze: gameStatsSchema,
  }),
}) satisfies z.ZodType<ArcadeStats>;

export const storedStatsSchema = z.object({
  version: z.literal(1),
  stats: arcadeStatsSchema,
}) satisfies z.ZodType<StoredStats>;

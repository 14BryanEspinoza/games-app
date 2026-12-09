import { GAME_CATALOG } from '@models/gameCatalog';

export interface PageMeta {
  title: string;
  description: string;
}

export const SITE_NAME = 'Games App';
export const SITE_URL = 'https://games-app-14be.vercel.app';
export const DEFAULT_TITLE = 'Games App — arcade de minijuegos';
export const DEFAULT_DESCRIPTION =
  'Arcade de minijuegos con React 19, TypeScript y Tailwind CSS v4: Piedra, Papel o Tijera, Lagarto y Spock, Ahorcado y Laberinto.';

export const NOT_FOUND_META: PageMeta = {
  title: 'Página no encontrada — Games App',
  description: 'La ruta que buscas no existe en Games App.',
};

export const OG_IMAGE_PATH = '/og-image.png';
export const OG_IMAGE_ALT =
  'Pantalla principal de Games App con las tarjetas de los cuatro minijuegos.';

export interface SocialImage {
  url: string;
  type: 'image/png';
  width: number;
  height: number;
  alt: string;
}

export const OG_IMAGE: SocialImage = {
  url: `${SITE_URL}${OG_IMAGE_PATH}`,
  type: 'image/png',
  width: 1414,
  height: 787,
  alt: OG_IMAGE_ALT,
};

export const ROUTE_META: Readonly<Record<string, PageMeta>> = {
  '/': { title: DEFAULT_TITLE, description: DEFAULT_DESCRIPTION },
  ...Object.fromEntries(
    GAME_CATALOG.map((entry): [string, PageMeta] => [
      entry.path,
      {
        title: `${entry.title} — Games App`,
        description: entry.description,
      },
    ]),
  ),
  '/stats': {
    title: 'Estadísticas — Games App',
    description: 'Tu historial de partidas guardado en este navegador.',
  },
  '/daily': {
    title: 'Reto diario — Games App',
    description:
      'Un desafío distinto cada día, el mismo para todos los jugadores.',
  },
};

export const getPageMeta = (pathname: string): PageMeta =>
  ROUTE_META[pathname] ?? NOT_FOUND_META;

export const absoluteUrl = (pathname: string): string =>
  pathname === '/' ? `${SITE_URL}/` : `${SITE_URL}${pathname}`;

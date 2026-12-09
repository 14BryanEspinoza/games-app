// @vitest-environment node
/// <reference types="node" />
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { GAME_CATALOG } from '@models/gameCatalog';
import {
  absoluteUrl,
  DEFAULT_DESCRIPTION,
  DEFAULT_TITLE,
  getPageMeta,
  NOT_FOUND_META,
  OG_IMAGE,
  ROUTE_META,
  SITE_URL,
} from '@models/site';

describe('site metadata', () => {
  it('resolves every catalog path to a title that contains the catalog title', () => {
    for (const game of GAME_CATALOG) {
      const meta = getPageMeta(game.path);

      expect(meta.title).toContain(game.title);
    }
  });

  it('resolves the home and stats literals', () => {
    expect(getPageMeta('/')).toEqual({
      title: DEFAULT_TITLE,
      description: DEFAULT_DESCRIPTION,
    });
    expect(getPageMeta('/stats')).toEqual({
      title: 'Estadísticas — Games App',
      description: 'Tu historial de partidas guardado en este navegador.',
    });
  });

  it('falls back to the not-found metadata for unknown paths', () => {
    expect(getPageMeta('/no-existe')).toBe(NOT_FOUND_META);
  });

  it('provides a non-empty description for every route', () => {
    for (const meta of Object.values(ROUTE_META)) {
      expect(meta.description.trim().length).toBeGreaterThan(0);
    }
  });
});

describe('site URL', () => {
  it('has no trailing slash', () => {
    expect(SITE_URL.endsWith('/')).toBe(false);
  });

  it('builds absolute URLs for the home and the inner routes', () => {
    expect(absoluteUrl('/')).toBe('https://games-app-14be.vercel.app/');
    expect(absoluteUrl('/stats')).toBe(
      'https://games-app-14be.vercel.app/stats',
    );
  });

  it('keeps the sitemap aligned with every route', () => {
    const sitemap = readFileSync(
      new URL('../../public/sitemap.xml', import.meta.url),
      'utf8',
    );

    for (const pathname of Object.keys(ROUTE_META)) {
      expect(sitemap).toContain(absoluteUrl(pathname));
    }
  });
});

describe('social image', () => {
  it('points at the public asset over the production origin', () => {
    expect(OG_IMAGE.url).toBe('https://games-app-14be.vercel.app/og-image.png');
    expect(OG_IMAGE.type).toBe('image/png');
    expect(OG_IMAGE.alt.trim().length).toBeGreaterThan(0);
  });

  it('declares the real size of the published PNG', () => {
    const png = readFileSync(
      new URL('../../public/og-image.png', import.meta.url),
    );

    expect(png.subarray(1, 4).toString('latin1')).toBe('PNG');
    expect(png.readUInt32BE(16)).toBe(OG_IMAGE.width);
    expect(png.readUInt32BE(20)).toBe(OG_IMAGE.height);
  });
});

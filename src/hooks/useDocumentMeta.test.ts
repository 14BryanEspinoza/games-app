import { cleanup, renderHook } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { getGameEntry } from '@models/gameCatalog';
import { absoluteUrl, NOT_FOUND_META } from '@models/site';
import { useDocumentMeta } from '@hooks/useDocumentMeta';

const DESCRIPTION_SELECTOR = 'meta[name="description"]';
const CANONICAL_SELECTOR = 'link[rel="canonical"]';
const OG_URL_SELECTOR = 'meta[property="og:url"]';
const OG_TITLE_SELECTOR = 'meta[property="og:title"]';
const OG_DESCRIPTION_SELECTOR = 'meta[property="og:description"]';

const hangman = getGameEntry('hangman');

const removeTags = (selector: string) => {
  for (const node of document.head.querySelectorAll(selector)) {
    node.remove();
  }
};

const descriptionMeta = () =>
  document.head.querySelector<HTMLMetaElement>(DESCRIPTION_SELECTOR);

const canonicalLink = () =>
  document.head.querySelector<HTMLLinkElement>(CANONICAL_SELECTOR);

const ogUrlMeta = () =>
  document.head.querySelector<HTMLMetaElement>(OG_URL_SELECTOR);

const ogTitleMeta = () =>
  document.head.querySelector<HTMLMetaElement>(OG_TITLE_SELECTOR);

const ogDescriptionMeta = () =>
  document.head.querySelector<HTMLMetaElement>(OG_DESCRIPTION_SELECTOR);

const seedHead = () => {
  for (const selector of [
    DESCRIPTION_SELECTOR,
    CANONICAL_SELECTOR,
    OG_URL_SELECTOR,
    OG_TITLE_SELECTOR,
    OG_DESCRIPTION_SELECTOR,
  ]) {
    removeTags(selector);
  }

  const description = document.createElement('meta');
  description.name = 'description';
  description.content = 'Descripción inicial.';
  document.head.append(description);

  const canonical = document.createElement('link');
  canonical.rel = 'canonical';
  canonical.href = 'https://example.com/';
  document.head.append(canonical);

  const ogUrl = document.createElement('meta');
  ogUrl.setAttribute('property', 'og:url');
  ogUrl.content = 'https://example.com/';
  document.head.append(ogUrl);

  const ogTitle = document.createElement('meta');
  ogTitle.setAttribute('property', 'og:title');
  ogTitle.content = 'Título inicial';
  document.head.append(ogTitle);

  const ogDescription = document.createElement('meta');
  ogDescription.setAttribute('property', 'og:description');
  ogDescription.content = 'Descripción inicial.';
  document.head.append(ogDescription);
};

beforeEach(() => {
  seedHead();
  document.title = 'Games App — arcade de minijuegos';
});

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  localStorage.clear();
  document.documentElement.removeAttribute('data-theme');
  document.title = '';
  removeTags(DESCRIPTION_SELECTOR);
  removeTags(CANONICAL_SELECTOR);
  removeTags(OG_URL_SELECTOR);
  removeTags(OG_TITLE_SELECTOR);
  removeTags(OG_DESCRIPTION_SELECTOR);
});

describe('useDocumentMeta', () => {
  it('applies the metadata for /hangman', () => {
    renderHook(() => useDocumentMeta('/hangman'));

    expect(document.title).toBe('Ahorcado — Games App');
    expect(descriptionMeta()?.content).toBe(hangman.description);
    expect(canonicalLink()?.getAttribute('href')).toBe(absoluteUrl('/hangman'));
    expect(ogUrlMeta()?.content).toBe(absoluteUrl('/hangman'));
    expect(ogTitleMeta()?.content).toBe('Ahorcado — Games App');
    expect(ogDescriptionMeta()?.content).toBe(hangman.description);
  });

  it('updates the tags in place when the route changes', () => {
    const { rerender } = renderHook(
      ({ pathname }: { pathname: string }) => useDocumentMeta(pathname),
      { initialProps: { pathname: '/hangman' } },
    );

    const description = descriptionMeta();
    const canonical = canonicalLink();
    const ogUrl = ogUrlMeta();

    rerender({ pathname: '/stats' });

    expect(document.title).toBe('Estadísticas — Games App');
    expect(descriptionMeta()).toBe(description);
    expect(descriptionMeta()?.content).toBe(
      'Tu historial de partidas guardado en este navegador.',
    );
    expect(canonicalLink()).toBe(canonical);
    expect(canonicalLink()?.getAttribute('href')).toBe(absoluteUrl('/stats'));
    expect(ogUrlMeta()).toBe(ogUrl);
    expect(ogUrlMeta()?.content).toBe(absoluteUrl('/stats'));
    expect(document.head.querySelectorAll(DESCRIPTION_SELECTOR)).toHaveLength(
      1,
    );
    expect(document.head.querySelectorAll(CANONICAL_SELECTOR)).toHaveLength(1);
    expect(document.head.querySelectorAll(OG_URL_SELECTOR)).toHaveLength(1);
  });

  it('creates a missing description tag once', () => {
    removeTags(DESCRIPTION_SELECTOR);

    const { rerender } = renderHook(
      ({ pathname }: { pathname: string }) => useDocumentMeta(pathname),
      { initialProps: { pathname: '/hangman' } },
    );

    expect(document.head.querySelectorAll(DESCRIPTION_SELECTOR)).toHaveLength(
      1,
    );
    expect(descriptionMeta()?.content).toBe(hangman.description);

    rerender({ pathname: '/stats' });

    expect(document.head.querySelectorAll(DESCRIPTION_SELECTOR)).toHaveLength(
      1,
    );
  });

  it('creates the canonical link and the og:url tag when they are missing', () => {
    removeTags(CANONICAL_SELECTOR);
    removeTags(OG_URL_SELECTOR);

    renderHook(() => useDocumentMeta('/maze'));

    expect(document.head.querySelectorAll(CANONICAL_SELECTOR)).toHaveLength(1);
    expect(canonicalLink()?.getAttribute('href')).toBe(absoluteUrl('/maze'));
    expect(document.head.querySelectorAll(OG_URL_SELECTOR)).toHaveLength(1);
    expect(ogUrlMeta()?.content).toBe(absoluteUrl('/maze'));
  });

  it('uses the not-found metadata for an unknown path', () => {
    renderHook(() => useDocumentMeta('/no-existe'));

    expect(document.title).toBe(NOT_FOUND_META.title);
    expect(descriptionMeta()?.content).toBe(NOT_FOUND_META.description);
    expect(canonicalLink()?.getAttribute('href')).toBe(
      absoluteUrl('/no-existe'),
    );
    expect(ogUrlMeta()?.content).toBe(absoluteUrl('/no-existe'));
  });
});

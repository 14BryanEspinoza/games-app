import { useEffect } from 'react';
import { absoluteUrl, getPageMeta } from '@models/site';

const DESCRIPTION_SELECTOR = 'meta[name="description"]';
const CANONICAL_SELECTOR = 'link[rel="canonical"]';
const OG_URL_SELECTOR = 'meta[property="og:url"]';
const OG_TITLE_SELECTOR = 'meta[property="og:title"]';
const OG_DESCRIPTION_SELECTOR = 'meta[property="og:description"]';

const ensureMeta = (
  selector: string,
  attribute: 'name' | 'property',
  value: string,
): HTMLMetaElement => {
  const existing = document.head.querySelector<HTMLMetaElement>(selector);

  if (existing) return existing;

  const meta = document.createElement('meta');

  meta.setAttribute(attribute, value);
  document.head.append(meta);

  return meta;
};

const ensureCanonical = (): HTMLLinkElement => {
  const existing =
    document.head.querySelector<HTMLLinkElement>(CANONICAL_SELECTOR);

  if (existing) return existing;

  const link = document.createElement('link');

  link.rel = 'canonical';
  document.head.append(link);

  return link;
};

export const useDocumentMeta = (pathname: string): void => {
  useEffect(() => {
    const meta = getPageMeta(pathname);
    const url = absoluteUrl(pathname);

    document.title = meta.title;

    ensureMeta(DESCRIPTION_SELECTOR, 'name', 'description').content =
      meta.description;
    ensureCanonical().href = url;
    ensureMeta(OG_URL_SELECTOR, 'property', 'og:url').content = url;
    ensureMeta(OG_TITLE_SELECTOR, 'property', 'og:title').content = meta.title;
    ensureMeta(OG_DESCRIPTION_SELECTOR, 'property', 'og:description').content =
      meta.description;
  }, [pathname]);
};

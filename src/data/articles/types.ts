import type { ReactNode } from 'react';

export type Article = {
  /** Usato nell'URL: /storie-di-clima/<slug> */
  slug: string;
  /** Data di pubblicazione in formato ISO (AAAA-MM-GG). */
  date: string;
  title: string;
  /** Sommario: compare sotto il titolo e nelle anteprime. */
  summary: string;
  /** Immagine di copertina in public/. */
  image: string;
  author?: string;
  body: ReactNode;
  references?: ReactNode[];
};

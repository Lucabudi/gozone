import { ecoAnsiaCop31 } from './eco-ansia-cop31';
import type { Article } from './types';

export type { Article } from './types';

/** Articoli di "Storie di Clima", dal più recente. Per aggiungerne uno: crea un file in questa cartella e aggiungilo qui. */
export const ARTICLES: Article[] = [ecoAnsiaCop31].sort((a, b) => b.date.localeCompare(a.date));

export const articlePath = (a: Article) => `/storie-di-clima/${a.slug}`;

export const formatArticleDate = (iso: string) =>
  new Date(`${iso}T12:00:00`).toLocaleDateString('it-IT', { day: 'numeric', month: 'long', year: 'numeric' });

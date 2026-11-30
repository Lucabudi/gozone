import { ARTICLES, articlePath, formatArticleDate } from './articles';

export type Story = {
  date: string;
  title: string;
  image: string;
  linkText: string;
  /** Link interno (react-router). */
  to?: string;
  /** Link esterno. */
  href?: string;
};

export const STORIES: Story[] = ARTICLES.map((a) => ({
  date: formatArticleDate(a.date),
  title: a.title,
  image: a.image,
  linkText: "Leggi l'articolo",
  to: articlePath(a),
}));

// TODO: contenuti segnaposto, da sostituire con i progetti reali.
const PLACEHOLDER_IMAGE =
  'https://i.guim.co.uk/img/media/43c52a2b60749e2c3cf28d6988c37a672d80a957/0_0_2500_1500/master/2500.jpg?width=1200&dpr=1&s=none&crop=none';

export const PROJECTS: Story[] = [1, 2, 3, 4].map((n) => ({
  date: `Progetto ${n}`,
  title: '',
  image: PLACEHOLDER_IMAGE,
  linkText: 'Scopri il progetto',
}));

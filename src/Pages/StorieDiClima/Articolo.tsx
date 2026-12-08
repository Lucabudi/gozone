import { ArrowLeft } from 'lucide-react';
import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { HeroSection } from '../../Components/HeroSection';
import { Lead, Prose, Section } from '../../Components/Ui';
import { ARTICLES, formatArticleDate } from '../../data/articles';
import NotFound from '../NotFound';

export default function Articolo() {
  const { slug } = useParams();
  const article = ARTICLES.find((a) => a.slug === slug);

  useEffect(() => {
    if (!article) return;
    const previous = document.title;
    document.title = `${article.title} – Go-Zone`;
    return () => {
      document.title = previous;
    };
  }, [article]);

  if (!article) return <NotFound />;

  return (
    <>
      <HeroSection title="Storie di Clima" image={article.image} />

      <Section size="sm" className="pt-6 md:pt-10">
        <article>
          <Link
            to="/storie-di-clima"
            className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-accent hover:underline"
          >
            <ArrowLeft className="h-4 w-4" />
            Tutte le storie
          </Link>

          <header className="mb-10 border-b border-line pb-8">
            <p className="mb-3 text-xs font-bold tracking-[0.2em] text-accent uppercase">
              <time dateTime={article.date}>{formatArticleDate(article.date)}</time>
              {article.author && <> · {article.author}</>}
            </p>
            <h1 className="font-display text-3xl leading-tight font-semibold text-brand-900 sm:text-4xl md:text-5xl">
              {article.title}
            </h1>
            <Lead className="mt-6">{article.summary}</Lead>
          </header>

          <Prose className="[&_em]:italic">{article.body}</Prose>

          {article.references && article.references.length > 0 && (
            <footer className="mt-14 border-t border-line pt-8">
              <h2 className="mb-4 font-display text-lg font-semibold text-brand-900">Bibliografia</h2>
              <ul className="gap-x-8 text-xs leading-snug text-muted sm:columns-2 [&_a]:break-all [&_a]:text-accent [&_a]:hover:underline">
                {article.references.map((ref, i) => (
                  <li key={i} className="mb-1.5 break-inside-avoid pl-5 -indent-5">
                    {ref}
                  </li>
                ))}
              </ul>
            </footer>
          )}
        </article>
      </Section>
    </>
  );
}

import { ArrowRight } from 'lucide-react';
import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import type { Story } from '../../data/stories';
import { Button } from '../Ui';

const cardClass =
  'group relative block aspect-[4/3] overflow-hidden rounded-2xl shadow-sm focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none sm:aspect-[3/4]';

const linkClass =
  'mt-4 inline-flex w-fit items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm font-medium backdrop-blur-sm transition group-hover:bg-white/25';

/** L'intera card è il link: interno (react-router) o esterno. */
function CardLink({ story, children }: { story: Story; children: ReactNode }) {
  return story.to ? (
    <Link to={story.to} className={cardClass}>
      {children}
    </Link>
  ) : (
    <a href={story.href ?? '#'} className={cardClass}>
      {children}
    </a>
  );
}

export default function ClimateStories({ stories, ctaTo }: { stories: Story[]; ctaTo?: string }) {
  return (
    <>
      <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {stories.map((story, i) => (
          <li key={i}>
            <CardLink story={story}>
              <img
                src={story.image}
                alt=""
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-black/10" />
              <div className="absolute inset-0 flex flex-col justify-end p-5 text-white">
                <p className="text-xs font-semibold tracking-wider text-white/75 uppercase">{story.date}</p>
                {story.title && <h3 className="mt-1 text-lg leading-snug font-semibold">{story.title}</h3>}
                <span className={linkClass}>
                  {story.linkText}
                  <ArrowRight className="h-4 w-4" />
                </span>
              </div>
            </CardLink>
          </li>
        ))}
      </ul>

      {ctaTo && (
        <div className="mt-10 text-center md:mt-12">
          <Button to={ctaTo}>Scopri tutte le storie</Button>
        </div>
      )}
    </>
  );
}

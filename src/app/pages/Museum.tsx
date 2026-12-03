import { lazy, Suspense } from 'react';
import type { Route } from '../lib/router';
import { useLang } from '../lib/lang';
import { Loading } from '../App';

const Explore = lazy(() => import('./Explore'));
const Rooms = lazy(() => import('./Rooms'));
const Collections = lazy(() => import('./Collections'));
const Tours = lazy(() => import('./Tours'));
const FutureGallery = lazy(() => import('./FutureGallery'));
const tabs = [
  { page: 'explore', href: '#/explore', label: 'navExplore' },
  { page: 'rooms', href: '#/rooms', label: 'navRooms' },
  { page: 'collections', href: '#/collections', label: 'navCollections' },
  { page: 'tours', href: '#/tours', label: 'navTours' },
  { page: 'future', href: '#/future', label: 'navFuture' },
] as const;

export default function Museum({ route }: { route: Route }) {
  const { t } = useLang();
  const active = route.page === 'museum' ? 'explore' : route.page;
  return (
    <div className="museum">
      <div className="museum-intro wrap py-8">
        <p className="font-display text-2xl text-navy">{t('navMuseum')}</p>
        <p className="mt-2 max-w-3xl text-muted">{t('museumIntro')}</p>
        <nav className="museum-tabs mt-5 flex gap-2 overflow-x-auto pb-2" aria-label={t('navMuseum')}>
          {tabs.map((tab) => (
            <a key={tab.page} href={tab.href} aria-current={active === tab.page ? 'page' : undefined}
              className={`shrink-0 rounded-full border px-4 py-3 text-sm font-semibold ${active === tab.page ? 'border-navy bg-navy text-ivory' : 'border-navy/20 text-navy hover:bg-paper'}`}>
              {t(tab.label)}
            </a>
          ))}
        </nav>
      </div>
      <Suspense fallback={<Loading />}>
        {route.page === 'rooms' ? <Rooms id={route.id} />
          : route.page === 'collections' ? <Collections id={route.id} />
          : route.page === 'tours' ? <Tours minutes={route.minutes} />
          : route.page === 'future' ? <FutureGallery id={route.id} />
          : <Explore {...(route.page === 'explore' ? route : { q: '', era: '', theme: '', strand: '', view: 'index' as const })} />}
      </Suspense>
    </div>
  );
}

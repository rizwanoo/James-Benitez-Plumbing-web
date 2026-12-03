import {useCallback, useEffect, useState} from 'react';
import {Footer} from './components/Footer';
import {Navbar} from './components/Navbar';
import {PageRoute} from './data/siteData';
import {CommercialPage} from './pages/CommercialPage';
import {HomePage} from './pages/HomePage';
import {TanklessSlabPage} from './pages/TanklessSlabPage';
import {WorkAboutContactPage} from './pages/WorkAboutContactPage';

const ROUTE_META: Record<PageRoute, {title: string; description: string}> = {
  '/': {
    title: 'James Benitez Plumbing | Commercial, Tankless & Slab Leak Specialist — Orange County, CA',
    description:
      'Commercial plumbing, tankless water heater solutions, and specialised slab leak services serving Orange County, California.',
  },
  '/commercial-plumbing': {
    title: 'Commercial Plumbing Orange County | James Benitez Plumbing',
    description:
      'Commercial plumbing installations, copper supply headers, mechanical room manifolds, and rough-in piping across Orange County, CA.',
  },
  '/tankless-slab-leaks': {
    title: 'Tankless & Slab Leak Specialist Orange County | James Benitez Plumbing',
    description:
      'Tankless water heater installations and slab leak detection & above-slab reroute services in Orange County, California.',
  },
  '/our-work-contact': {
    title: 'Our Work, About & Contact | James Benitez Plumbing — Orange County',
    description:
      'Explore plumbing work, Orange County service areas, and request a commercial or residential plumbing quote from James Benitez Plumbing.',
  },
};

function parseRoute(pathname: string): PageRoute {
  const clean = pathname.replace(/\/+$/, '') || '/';
  if (
    clean === '/commercial-plumbing' ||
    clean === '/tankless-slab-leaks' ||
    clean === '/our-work-contact'
  ) {
    return clean;
  }
  return '/';
}

export default function App() {
  const [route, setRoute] = useState<PageRoute>(() => parseRoute(window.location.pathname));

  const scrollToTarget = useCallback((hash?: string) => {
    if (hash) {
      window.requestAnimationFrame(() => {
        const el = document.getElementById(hash);
        if (el) {
          el.scrollIntoView({behavior: 'smooth', block: 'start'});
          return;
        }
        window.scrollTo({top: 0, behavior: 'auto'});
      });
    } else {
      window.scrollTo({top: 0, behavior: 'auto'});
    }
  }, []);

  const navigate = useCallback(
    (nextRoute: PageRoute, hash?: string) => {
      const targetUrl = hash ? `${nextRoute}#${hash}` : nextRoute;
      if (window.location.pathname + window.location.hash !== targetUrl) {
        window.history.pushState({}, '', targetUrl);
      }
      setRoute(nextRoute);
      scrollToTarget(hash);
    },
    [scrollToTarget]
  );

  useEffect(() => {
    const onPopState = () => {
      const next = parseRoute(window.location.pathname);
      setRoute(next);
      const hash = window.location.hash ? window.location.hash.slice(1) : undefined;
      scrollToTarget(hash);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, [scrollToTarget]);

  useEffect(() => {
    const meta = ROUTE_META[route];
    document.title = meta.title;
    const descTag = document.querySelector('meta[name="description"]');
    if (descTag) {
      descTag.setAttribute('content', meta.description);
    }
  }, [route]);

  useEffect(() => {
    if (window.location.hash) {
      scrollToTarget(window.location.hash.slice(1));
    }
  }, [scrollToTarget]);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAF7] text-[#293746]">
      <Navbar currentRoute={route} onNavigate={navigate} />

      <main className="flex-1">
        {route === '/' && <HomePage onNavigate={navigate} />}
        {route === '/commercial-plumbing' && <CommercialPage onNavigate={navigate} />}
        {route === '/tankless-slab-leaks' && <TanklessSlabPage onNavigate={navigate} />}
        {route === '/our-work-contact' && <WorkAboutContactPage />}
      </main>

      <Footer onNavigate={navigate} />
    </div>
  );
}

import { useCallback, useEffect, useState } from 'react';
import { AmbientBackground } from './components/AmbientBackground';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { ServicesPage } from './pages/ServicesPage';
import { WorkPage } from './pages/WorkPage';

interface RouteState {
  pathname: string;
  search: string;
  hash: string;
}

const PAGE_TITLES: Record<string, string> = {
  '/': 'Vector Kina — Digital Studio & Growth Systems in Delhi',
  '/services': 'Services — Vector Kina',
  '/work': 'Work — Vector Kina',
  '/contact': 'Contact — Vector Kina',
};

function readRoute(): RouteState {
  return {
    pathname: normalizePath(window.location.pathname),
    search: window.location.search,
    hash: window.location.hash,
  };
}

function normalizePath(path: string): string {
  const clean = path.replace(/\/+$/, '') || '/';
  if (clean === '/index.html') return '/';
  if (clean === '/services.html') return '/services';
  if (clean === '/work.html') return '/work';
  if (clean === '/contact.html') return '/contact';
  return clean;
}

export default function App() {
  const [route, setRoute] = useState<RouteState>(() => readRoute());

  const scrollToHashOrTop = useCallback((hash: string) => {
    if (hash) {
      const id = hash.replace(/^#/, '');
      window.setTimeout(() => {
        const target = document.getElementById(id);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const navigate = useCallback(
    (href: string) => {
      const url = new URL(href, window.location.origin);
      const next: RouteState = {
        pathname: normalizePath(url.pathname),
        search: url.search,
        hash: url.hash,
      };
      const targetFull = `${next.pathname}${next.search}${next.hash}`;
      window.history.pushState({}, '', targetFull);
      setRoute(next);
      scrollToHashOrTop(next.hash);
    },
    [scrollToHashOrTop]
  );

  useEffect(() => {
    const onPopState = () => {
      const next = readRoute();
      setRoute(next);
      scrollToHashOrTop(next.hash);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, [scrollToHashOrTop]);

  useEffect(() => {
    document.title = PAGE_TITLES[route.pathname] ?? PAGE_TITLES['/'];
  }, [route.pathname]);

  const serviceParam = new URLSearchParams(route.search).get('service') ?? undefined;

  return (
    <div className="relative flex min-h-screen flex-col bg-[#07070A] text-[#F5F5FA]">
      <AmbientBackground />
      <Navbar currentPath={route.pathname} onNavigate={navigate} />

      <main className="relative z-10 flex-1">
        {route.pathname === '/services' && <ServicesPage onNavigate={navigate} />}
        {route.pathname === '/work' && <WorkPage onNavigate={navigate} />}
        {route.pathname === '/contact' && <ContactPage initialServiceSlug={serviceParam} />}
        {route.pathname !== '/services' &&
          route.pathname !== '/work' &&
          route.pathname !== '/contact' && <HomePage onNavigate={navigate} />}
      </main>

      <Footer onNavigate={navigate} />
      <FloatingWhatsApp />
    </div>
  );
}

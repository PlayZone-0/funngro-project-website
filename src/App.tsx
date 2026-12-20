import { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { SeoManager, type PageRoute } from './components/SeoManager';
import { CompanyPage } from './pages/CompanyPage';
import { TeenPage } from './pages/TeenPage';

function resolveRouteFromLocation(): PageRoute {
  if (typeof window === 'undefined') return 'company';
  return window.location.pathname.startsWith('/teen') ? 'teen' : 'company';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>(resolveRouteFromLocation);

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPage(resolveRouteFromLocation());
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleNavigate = (targetPage: PageRoute, hash?: string) => {
    const targetPath = targetPage === 'teen' ? '/teen' : '/company';
    const nextUrl = hash && hash !== '#top' ? `${targetPath}${hash}` : targetPath;

    if (window.location.pathname !== targetPath) {
      window.history.pushState({}, '', nextUrl);
      setCurrentPage(targetPage);
    }

    if (hash && hash !== '#top') {
      const cleanId = hash.replace(/^#/, '');
      window.setTimeout(() => {
        const el = document.getElementById(cleanId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAF9] text-[#0B1215]">
      <SeoManager page={currentPage} />
      <Navbar currentPage={currentPage} onNavigate={handleNavigate} />
      <div className="flex-1">
        {currentPage === 'company' ? (
          <CompanyPage onNavigate={handleNavigate} />
        ) : (
          <TeenPage onNavigate={handleNavigate} />
        )}
      </div>
      <Footer currentPage={currentPage} onNavigate={handleNavigate} />
    </div>
  );
}

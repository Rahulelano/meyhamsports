import { useEffect, useState } from 'react';
import type { Page } from './types';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { FloatingWhatsAppButton } from './components/FloatingWhatsAppButton';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { BranchesPage } from './pages/BranchesPage';
import { SportsPage } from './pages/SportsPage';
import { GalleryPage } from './pages/GalleryPage';
import { EventsPage } from './pages/EventsPage';
import { AchievementsPage } from './pages/AchievementsPage';
import { ContactPage } from './pages/ContactPage';
import { AdminPage } from './pages/AdminPage';
import { useScrollAnimation } from './hooks/useScrollAnimation';

function pageFromPath(pathname: string): Page {
  const clean = pathname.replace(/^\//, '').split('/')[0].toLowerCase();
  if (clean === 'admin') return 'admin';
  if (clean === 'about') return 'about';
  if (clean === 'branches' || clean === 'branch') return 'branches';
  if (clean === 'sports' || clean === 'training' || clean === 'karate') return 'sports';
  if (clean === 'gallery' || clean === 'photos') return 'gallery';
  if (clean === 'events' || clean === 'event') return 'events';
  if (clean === 'achievements') return 'achievements';
  if (clean === 'contact') return 'contact';
  return 'home';
}

function getSportFromUrl(): string | null {
  const path = window.location.pathname.replace(/^\//, '').toLowerCase();
  if (path === 'karate') return 'karate';
  const parts = path.split('/');
  if ((parts[0] === 'sports' || parts[0] === 'training') && parts[1]) {
    return parts[1];
  }
  const params = new URLSearchParams(window.location.search);
  return params.get('sport') || params.get('discipline') || null;
}

export function App() {
  const [currentPage, setCurrentPage] = useState<Page>(() => pageFromPath(window.location.pathname));
  const [selectedSportId, setSelectedSportId] = useState<string | null>(() => getSportFromUrl());

  useScrollAnimation();

  useEffect(() => {
    const handlePopState = (): void => {
      setCurrentPage(pageFromPath(window.location.pathname));
      setSelectedSportId(getSportFromUrl());
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = (nextPage: Page, sportId?: string): void => {
    let route = nextPage === 'home' ? '/' : `/${nextPage}`;
    if (nextPage === 'sports') {
      if (sportId) {
        route = `/sports?sport=${encodeURIComponent(sportId)}`;
        setSelectedSportId(sportId);
      } else {
        setSelectedSportId(null);
      }
    } else {
      setSelectedSportId(null);
    }
    window.history.pushState({}, '', route);
    setCurrentPage(nextPage);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectSport = (sportId: string | null) => {
    setSelectedSportId(sportId);
    const route = sportId ? `/sports?sport=${encodeURIComponent(sportId)}` : '/sports';
    window.history.pushState({}, '', route);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderActivePage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage onNavigate={navigate} />;
      case 'about':
        return <AboutPage onNavigate={navigate} />;
      case 'branches':
        return <BranchesPage onNavigate={navigate} />;
      case 'sports':
      case 'training':
        return (
          <SportsPage
            onNavigate={navigate}
            selectedSportId={selectedSportId}
            onSelectSport={handleSelectSport}
          />
        );
      case 'gallery':
        return <GalleryPage onNavigate={navigate} />;
      case 'events':
        return <EventsPage onNavigate={navigate} />;
      case 'achievements':
        return <AchievementsPage onNavigate={navigate} />;
      case 'contact':
        return <ContactPage onNavigate={navigate} />;
      default:
        return <HomePage onNavigate={navigate} />;
    }
  };

  // When /admin is opened, render ONLY the Admin Panel (no public header, footer, or floating WhatsApp button)
  if (currentPage === 'admin') {
    return <AdminPage onExitAdmin={() => navigate('home')} />;
  }

  return (
    <div className="site-shell">
      <Header currentPage={currentPage} onNavigate={navigate} />
      <main id="main-content">
        {renderActivePage()}
      </main>
      <Footer onNavigate={navigate} />
      <FloatingWhatsAppButton />
    </div>
  );
}

export default App;

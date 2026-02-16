import { useState, useEffect } from 'react';
import { Navigation } from './components/layout/Navigation';
import { Footer } from './components/layout/Footer';
import { HomePage } from './components/HomePage';
import { AboutPage } from './components/AboutPage';
import { ContactPage } from './components/ContactPage';
import { PartnersPage } from './components/PartnersPage';
import { MemorialPage } from './components/MemorialPage';

// Program Pages
import { RamadanFeedingPage } from './components/programs/RamadanFeedingPage';
import { WaterWellPage } from './components/programs/WaterWellPage';
import { EducationPage } from './components/programs/EducationPage';
import { SkillsTrainingPage } from './components/programs/SkillsTrainingPage';
import { OrphanPage } from './components/programs/OrphanPage';
import { MasjidPage } from './components/programs/MasjidPage';

import { useScrollPosition } from './hooks/useScrollPosition';
import { useNavigation } from './hooks/useNavigation';
import { useLenis } from './hooks/useLenis';
import { MainLayout } from './components/layout/MainLayout';

function App() {
  useLenis();
  const { isScrolled } = useScrollPosition(50);
  const { view, navigateTo, scrollToSection, isNavigating } = useNavigation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Close mobile menu when view changes
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [view]);

  const renderPage = () => {
    switch (view) {
      case 'home':
        return <HomePage navigateTo={navigateTo} />;
      case 'about':
        return <AboutPage navigateTo={navigateTo} />;
      case 'partners':
        return <PartnersPage />;
      case 'memorial':
        return <MemorialPage navigateTo={navigateTo} />;
      case 'contact':
        return <ContactPage />;

      // Programs
      case 'ramadan-feeding':
        return <RamadanFeedingPage />;
      case 'water-wells':
        return <WaterWellPage navigateTo={navigateTo} />;
      case 'education':
        return <EducationPage navigateTo={navigateTo} />;
      case 'skills-training':
        return <SkillsTrainingPage navigateTo={navigateTo} />;
      case 'orphan-empowerment':
        return <OrphanPage navigateTo={navigateTo} />;
      case 'masjid-projects':
        return <MasjidPage navigateTo={navigateTo} />;

      default:
        return <HomePage navigateTo={navigateTo} />;
    }
  };

  return (
    <MainLayout
      view={view}
      isScrolled={isScrolled}
      showBackground={view === 'home'}
      onNavigate={navigateTo}
      onSectionScroll={scrollToSection}
      isNavigating={isNavigating}
    >
      <Navigation
        view={view}
        isScrolled={isScrolled}
        onNavigate={navigateTo}
        onSectionScroll={scrollToSection}
        isNavigating={isNavigating}
      />

      <div className={`transition-opacity duration-500 ${isNavigating ? 'opacity-50 pointer-events-none' : 'opacity-100'}`}>
        {renderPage()}
      </div>

      <Footer onNavigate={navigateTo} isNavigating={isNavigating} />
    </MainLayout>
  );
}

export default App;

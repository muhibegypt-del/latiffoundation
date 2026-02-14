import { MainLayout } from './components/layout/MainLayout';
import { HomePage } from './components/HomePage';
import { AboutPage } from './components/AboutPage';
import { RamadanPage } from './components/RamadanPage';
import { ImpactPage } from './components/ImpactPage';
import { WaysToGivePage } from './components/WaysToGivePage';
import { ContactPage } from './components/ContactPage';
import { useScrollPosition } from './hooks/useScrollPosition';
import { useNavigation } from './hooks/useNavigation';
import { useLenis } from './hooks/useLenis';

export default function App() {
  useLenis();
  const { isScrolled } = useScrollPosition(50);
  const { view, navigateTo, scrollToSection, isNavigating } = useNavigation();

  const renderPage = () => {
    switch (view) {
      case 'home':
        return <HomePage navigateTo={navigateTo} />;
      case 'about':
        return <AboutPage />;
      case 'ramadan':
        return <RamadanPage />;
      case 'impact':
        return <ImpactPage />;
      case 'give':
        return <WaysToGivePage navigateTo={navigateTo} />;
      case 'contact':
        return <ContactPage />;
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
      {renderPage()}
    </MainLayout>
  );
}

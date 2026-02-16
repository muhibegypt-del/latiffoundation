import { MainLayout } from './components/layout/MainLayout';
import { HomePage } from './components/HomePage';
import { AboutPage } from './components/AboutPage';
import { RamadanPage } from './components/RamadanPage';
import { useScrollPosition } from './hooks/useScrollPosition';
import { useNavigation } from './hooks/useNavigation';
import { useLenis } from './hooks/useLenis';

export default function App() {
  useLenis();
  const { isScrolled } = useScrollPosition(50);
  const { view, navigateTo, scrollToSection, isNavigating } = useNavigation();

  return (
    <MainLayout
      view={view}
      isScrolled={isScrolled}
      showBackground={view === 'home'}
      onNavigate={navigateTo}
      onSectionScroll={scrollToSection}
      isNavigating={isNavigating}
    >
      {view === 'home' ? (
        <HomePage navigateTo={navigateTo} />
      ) : view === 'about' ? (
        <AboutPage />
      ) : (
        <RamadanPage />
      )}
    </MainLayout>
  );
}

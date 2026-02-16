import { MainLayout } from './components/layout/MainLayout';
import { HomePage } from './components/HomePage';
import { AboutPage } from './components/AboutPage';
import { RamadanPage } from './components/RamadanPage';
import { IslamicEducationTrustPage } from './components/IslamicEducationTrustPage';
import { BaitulKhairPage } from './components/BaitulKhairPage';
import { EbdurahmanFoundationPage } from './components/EbdurahmanFoundationPage';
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
      case 'islamic-education-trust':
        return <IslamicEducationTrustPage />;
      case 'baitul-khair':
        return <BaitulKhairPage />;
      case 'ebdurahman-foundation':
        return <EbdurahmanFoundationPage />;
      default:
        return <HomePage navigateTo={navigateTo} />;
    }
  };

  return (
    <MainLayout
      view={view}
      isScrolled={isScrolled}
      onNavigate={navigateTo}
      onSectionScroll={scrollToSection}
      isNavigating={isNavigating}
    >
      {renderPage()}
    </MainLayout>
  );
}

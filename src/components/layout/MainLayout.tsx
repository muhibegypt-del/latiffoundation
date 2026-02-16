import { ReactNode } from 'react';
import { Navigation } from './Navigation';
import { Footer } from './Footer';
import { MoroccanPatternBackground } from '../shared';
import { View } from '../../hooks/useNavigation';

interface MainLayoutProps {
  children: ReactNode;
  view: View;
  isScrolled: boolean;
  showBackground?: boolean;
  onNavigate: (view: View) => void;
  onSectionScroll: (sectionId: string) => void;
  isNavigating: boolean;
}

export function MainLayout({
  children,
  view,
  isScrolled,
  showBackground = false,
  onNavigate,
  onSectionScroll,
  isNavigating
}: MainLayoutProps) {
  return (
    <div className="min-h-screen bg-stone-50 text-stone-900 font-sans selection:bg-teal-100 selection:text-teal-900 relative">
      {showBackground && <MoroccanPatternBackground />}

      <Navigation
        view={view}
        isScrolled={isScrolled}
        onNavigate={onNavigate}
        onSectionScroll={onSectionScroll}
        isNavigating={isNavigating}
      />

      <main id="main-content" tabIndex={-1} className="outline-none">
        {children}
      </main>

      <Footer onNavigate={onNavigate} isNavigating={isNavigating} />
    </div>
  );
}

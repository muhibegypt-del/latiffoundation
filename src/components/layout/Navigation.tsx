import { useState, useEffect } from 'react';
import { ArrowLeft, Menu, X, ChevronDown } from 'lucide-react'; // Added ChevronDown
import { Logo } from '../atoms/Logo';
import { NavLink, Button } from '../shared';
import { focus } from '../../theme/tokens';
import { View } from '../../hooks/useNavigation';

interface NavigationProps {
  view: View;
  isScrolled: boolean;
  onNavigate: (view: View) => void;
  onSectionScroll: (sectionId: string) => void;
  isNavigating: boolean;
}

export function Navigation({
  view,
  isScrolled,
  onNavigate,
  onSectionScroll,
  isNavigating
}: NavigationProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [view]);

  // Handle generic view change
  const handleViewChange = (newView: View) => {
    onNavigate(newView);
    setMobileMenuOpen(false);
  };

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-teal-950 focus:text-white focus:rounded-md"
      >
        Skip to main content
      </a>

      <nav
        role="navigation"
        aria-label="Main Navigation"
        className={`fixed top-0 left-0 right-0 z-50 w-full transition-all duration-300 ease-in-out border-b ${isScrolled
          ? 'h-16 bg-stone-50/95 backdrop-blur-md shadow-sm border-stone-100'
          : 'h-24 bg-transparent border-transparent'
          }`}
      >
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-24 h-full">

          {/* THE GRID RULER */}
          <div className="grid grid-cols-2 md:grid-cols-12 h-full">

            <div className="md:col-span-3 flex justify-start items-center h-full gap-3">
              {(view !== 'home') && (
                <button
                  onClick={() => handleViewChange('home')}
                  disabled={isNavigating}
                  className={`md:hidden p-2 -ml-2 text-stone-900 hover:bg-stone-100 rounded-md transition-colors ${focus.ring} ${isNavigating ? 'opacity-50 cursor-not-allowed' : ''}`}
                  aria-label="Back to home"
                >
                  <ArrowLeft size={20} strokeWidth={1.5} />
                </button>
              )}
              <Logo onClick={() => handleViewChange('home')} />
            </div>

            {/* 2. NAVIGATION COLUMN (Perfect Center) */}
            <div className="hidden md:flex md:col-span-6 justify-center items-center h-full">
              <div className={`flex items-center gap-8 lg:gap-10 transition-opacity duration-150 ${isNavigating ? 'opacity-50 pointer-events-none' : ''}`}>
                <NavLink href="#" onClick={() => handleViewChange('about')}>About</NavLink>
                <NavLink href="#" onClick={() => handleViewChange('partners')}>Partners</NavLink>
                <NavLink href="#" onClick={() => handleViewChange('memorial')}>Memorial</NavLink>
                <NavLink href="#" onClick={() => handleViewChange('contact')}>Contact</NavLink>
              </div>
            </div>

            {/* 3. ACTIONS COLUMN (Right Aligned) */}
            <div className="flex justify-end items-center md:col-span-3 h-full">
              <div className="hidden md:block">
                <Button
                  variant="primary"
                  className="text-xs font-semibold uppercase tracking-wider px-6 py-2.5"
                  onClick={() => handleViewChange('ramadan-feeding')} // Default donate destination? Or create a generic 'give'? User removed 'ways to give'. Assuming Ramadan is main appeal. Or generic.
                // User removed "Ways to Give" page. "Mock donate buttons on every page"
                // I'll route "Donate Now" to 'ramadan-feeding' for now as it's the main campaign, or I should have kept a generic donation structure?
                // User said "Delete Ways to Give Page". "Delete Impact Page".
                // But "Add a new dedicated page for partners".
                // I'll make the top Donate button go to `ramadan-feeding` for now, or `home`?
                // Providing funds usually happens on program pages now.
                >
                  Donate Now
                </Button>
              </div>

              {/* Mobile Menu Toggle */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className={`md:hidden p-2 -mr-2 text-stone-900 hover:bg-stone-100 rounded-md transition-colors ${focus.ring}`}
                aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              >
                {mobileMenuOpen ? (
                  <X size={24} strokeWidth={1.5} />
                ) : (
                  <Menu size={24} strokeWidth={1.5} />
                )}
              </button>
            </div>

          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 z-40 bg-stone-50 transition-all duration-500 md:hidden ${mobileMenuOpen
          ? 'opacity-100 pointer-events-auto'
          : 'opacity-0 pointer-events-none'
          }`}
      >
        <div className="flex flex-col h-full pt-32 px-6">
          <nav className={`flex flex-col space-y-2 transition-opacity duration-150 ${isNavigating ? 'opacity-50 pointer-events-none' : ''}`}>
            <MobileNavLink onClick={() => handleViewChange('home')} disabled={isNavigating}>Home</MobileNavLink>
            <MobileNavLink onClick={() => handleViewChange('about')} disabled={isNavigating}>About</MobileNavLink>
            <MobileNavLink onClick={() => handleViewChange('partners')} disabled={isNavigating}>Partners</MobileNavLink>
            <MobileNavLink onClick={() => handleViewChange('memorial')} disabled={isNavigating}>Memorial</MobileNavLink>
            <MobileNavLink onClick={() => handleViewChange('contact')} disabled={isNavigating}>Contact</MobileNavLink>
          </nav>
          <div className="mt-auto pb-12">
            <Button variant="primary" className="!w-full !py-4" onClick={() => handleViewChange('ramadan-feeding')}>
              Donate Now
            </Button>
          </div>
        </div>
      </div>
    </>
  );
}

function MobileNavLink({ onClick, children, disabled }: { onClick: () => void; children: React.ReactNode; disabled?: boolean }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`text-left text-3xl font-serif text-stone-800 py-4 border-b border-stone-100 hover:text-teal-900 transition-colors ${focus.ring} ${disabled ? 'cursor-not-allowed opacity-50' : ''}`}
    >
      {children}
    </button>
  );
}
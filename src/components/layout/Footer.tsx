import { Shield } from 'lucide-react';
import { Logo } from '../atoms/Logo';
import { focus } from '../../theme/tokens';
import { View } from '../../hooks/useNavigation';

interface FooterProps {
  onNavigate: (view: View) => void;
  isNavigating: boolean;
}

export function Footer({ onNavigate, isNavigating }: FooterProps) {
  return (
    <footer className="bg-stone-50 pt-20 pb-10 px-6 md:px-10 lg:px-16 border-t border-stone-200 relative z-10">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2 pr-12">
            <div className="mb-8">
              <Logo
                onClick={() => onNavigate('home')}
                size="small"
                ariaLabel="Go to top"
              />
            </div>
            <p className="text-stone-500 max-w-sm leading-relaxed text-sm mb-8">
              Empowering communities through education, healthcare, and
              sustainable development.
            </p>
          </div>

          <FooterColumn title="Programs">
            <FooterLink onClick={() => onNavigate('ramadan-feeding')} disabled={isNavigating}>Ramadan Feeding</FooterLink>
            <FooterLink onClick={() => onNavigate('water-wells')} disabled={isNavigating}>Water Wells</FooterLink>
            <FooterLink onClick={() => onNavigate('education')} disabled={isNavigating}>Education</FooterLink>
            <FooterLink onClick={() => onNavigate('skills-training')} disabled={isNavigating}>Skills Training</FooterLink>
            <FooterLink onClick={() => onNavigate('orphan-empowerment')} disabled={isNavigating}>Orphan Empowerment</FooterLink>
            <FooterLink onClick={() => onNavigate('masjid-projects')} disabled={isNavigating}>Masjid Projects</FooterLink>
          </FooterColumn>

          <FooterColumn title="Organization">
            <FooterLink onClick={() => onNavigate('about')} disabled={isNavigating}>About Us</FooterLink>
            <FooterLink onClick={() => onNavigate('partners')} disabled={isNavigating}>Partners</FooterLink>
            <FooterLink onClick={() => onNavigate('memorial')} disabled={isNavigating}>In Memoriam</FooterLink>
            <FooterLink onClick={() => onNavigate('contact')} disabled={isNavigating}>Contact</FooterLink>
            <li className="text-stone-600 text-sm flex items-center gap-2 mt-4">
              <Shield size={12} className="text-teal-900" />
              CAC: 9295995
            </li>
          </FooterColumn>

          <FooterColumn title="Contact">
            <li className="text-stone-600 text-sm">info@latiffoundation.org</li>
            <li className="text-stone-600 text-sm">Abuja, Nigeria</li>
          </FooterColumn>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-end pt-8 border-t border-stone-200 text-stone-400 text-xs tracking-wide uppercase">
          <p>&copy; {new Date().getFullYear()} The Latif Foundation.</p>
          <p className="mt-2 md:mt-0">Restrained Elegance.</p>
        </div>
      </div>
    </footer>
  );
}

interface FooterColumnProps {
  title: string;
  children: React.ReactNode;
}

function FooterColumn({ title, children }: FooterColumnProps) {
  return (
    <div>
      <h5 className="text-[10px] font-bold tracking-[0.2em] uppercase text-stone-400 mb-8">
        {title}
      </h5>
      <ul className="space-y-4">{children}</ul>
    </div>
  );
}

interface FooterLinkProps {
  onClick: () => void;
  children: React.ReactNode;
  disabled?: boolean;
}

function FooterLink({ onClick, children, disabled }: FooterLinkProps) {
  return (
    <li>
      <button
        onClick={onClick}
        disabled={disabled}
        className={`text-stone-600 hover:text-teal-900 transition-colors text-sm text-left ${focus.ring} ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
      >
        {children}
      </button>
    </li>
  );
}

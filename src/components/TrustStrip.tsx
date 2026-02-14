import { Shield, CheckCircle, Lock, FileText } from 'lucide-react';
import { Reveal } from './shared';

interface TrustStripProps {
  variant?: 'light' | 'dark';
  className?: string;
}

export function TrustStrip({ variant = 'light', className = '' }: TrustStripProps) {
  const isDark = variant === 'dark';

  return (
    <div className={`py-16 ${isDark ? 'bg-stone-900' : 'bg-stone-50'} ${className}`}>
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <Reveal>
          <div className="text-center mb-12">
            <h3 className={`text-xs font-bold tracking-[0.25em] uppercase mb-3 ${isDark ? 'text-stone-400' : 'text-stone-500'}`}>
              Trusted & Transparent
            </h3>
            <p className={`text-sm max-w-2xl mx-auto ${isDark ? 'text-stone-300' : 'text-stone-600'}`}>
              We operate with complete accountability to honor Abdul Latif's legacy with integrity
            </p>
          </div>
        </Reveal>

        <div className="grid md:grid-cols-4 gap-8">
          <Reveal delay={100}>
            <div className="text-center">
              <div className={`w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 ${isDark ? 'bg-teal-900/30 text-teal-400' : 'bg-teal-50 text-teal-800'}`}>
                <Shield size={20} strokeWidth={1.5} />
              </div>
              <h4 className={`font-semibold text-sm mb-2 ${isDark ? 'text-white' : 'text-stone-900'}`}>
                100% Donation Policy
              </h4>
              <p className={`text-xs leading-relaxed ${isDark ? 'text-stone-400' : 'text-stone-500'}`}>
                Every penny goes directly to programs. Admin costs covered separately.
              </p>
            </div>
          </Reveal>

          <Reveal delay={200}>
            <div className="text-center">
              <div className={`w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 ${isDark ? 'bg-teal-900/30 text-teal-400' : 'bg-teal-50 text-teal-800'}`}>
                <CheckCircle size={20} strokeWidth={1.5} />
              </div>
              <h4 className={`font-semibold text-sm mb-2 ${isDark ? 'text-white' : 'text-stone-900'}`}>
                Registered Charity
              </h4>
              <p className={`text-xs leading-relaxed ${isDark ? 'text-stone-400' : 'text-stone-500'}`}>
                Registration No: <span className="font-mono">TLF-NG-2025</span>
              </p>
            </div>
          </Reveal>

          <Reveal delay={300}>
            <div className="text-center">
              <div className={`w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 ${isDark ? 'bg-teal-900/30 text-teal-400' : 'bg-teal-50 text-teal-800'}`}>
                <Lock size={20} strokeWidth={1.5} />
              </div>
              <h4 className={`font-semibold text-sm mb-2 ${isDark ? 'text-white' : 'text-stone-900'}`}>
                Secure Payments
              </h4>
              <p className={`text-xs leading-relaxed ${isDark ? 'text-stone-400' : 'text-stone-500'}`}>
                Bank-level encryption via Square. Your data is safe.
              </p>
            </div>
          </Reveal>

          <Reveal delay={400}>
            <div className="text-center">
              <div className={`w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 ${isDark ? 'bg-teal-900/30 text-teal-400' : 'bg-teal-50 text-teal-800'}`}>
                <FileText size={20} strokeWidth={1.5} />
              </div>
              <h4 className={`font-semibold text-sm mb-2 ${isDark ? 'text-white' : 'text-stone-900'}`}>
                Impact Reports
              </h4>
              <p className={`text-xs leading-relaxed ${isDark ? 'text-stone-400' : 'text-stone-500'}`}>
                Regular updates with photos and verified outcomes.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </div>
  );
}

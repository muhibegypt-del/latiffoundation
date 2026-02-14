import React, { useState, useEffect, useRef, ReactNode } from 'react';
import {
  Heart,
  Share2,
  MapPin,
  ChevronDown,
  ArrowRight,
  ShieldCheck,
  Users,
  Utensils,
  Moon,
  Sun,
  Check,
  RefreshCw
} from 'lucide-react';
import { TrustStrip } from './TrustStrip';

// --- UI Components ---

// 1. Fade-In Animation (Subtle & Professional)
const FadeIn = ({ children, delay = 0, className = "" }: { children: ReactNode, delay?: number, className?: string }) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setIsVisible(true), delay);
          if (ref.current) observer.unobserve(ref.current);
        }
      },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [delay]);

  return (
    <div
      ref={ref}
      className={`transition-all duration-1000 ease-out transform ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      } motion-reduce:opacity-100 motion-reduce:translate-y-0 ${className}`}
    >
      {children}
    </div>
  );
};

// 2. Primary Action Button
const Button = ({ children, variant = "primary", className = "", href, icon: Icon, onClick }: any) => {
  const base = "inline-flex items-center justify-center px-8 py-4 font-medium transition-all duration-300 rounded-full tracking-wide focus:outline-none focus:ring-2 focus:ring-offset-2";
  
  const styles = {
    primary: "bg-emerald-900 text-white hover:bg-emerald-800 shadow-xl shadow-emerald-900/10 hover:shadow-2xl hover:-translate-y-1",
    secondary: "bg-white text-emerald-950 border border-emerald-100 hover:border-emerald-300 hover:bg-emerald-50 shadow-sm",
    outline: "border-2 border-white/30 text-white hover:bg-white hover:text-emerald-900 backdrop-blur-sm"
  };

  const content = (
    <>
      {children}
      {Icon && <Icon size={18} className="ml-2" />}
    </>
  );

  if (href) {
    return (
      <a 
        href={href} 
        target="_blank" 
        rel="noopener noreferrer" 
        className={`${base} ${styles[variant as keyof typeof styles]} ${className}`}
      >
        {content}
      </a>
    );
  }

  return (
    <button onClick={onClick} className={`${base} ${styles[variant as keyof typeof styles]} ${className}`}>
      {content}
    </button>
  );
};

// 3. Progress Component
const CampaignProgress = () => (
  <div className="w-full">
    <div className="flex justify-between items-end mb-3">
      <div>
        <span className="block text-3xl md:text-4xl font-serif text-emerald-950">£30,000</span>
        <span className="text-xs uppercase tracking-widest text-stone-500 font-semibold">Raised of £50,000 Goal</span>
      </div>
      <div className="text-right">
        <span className="inline-block px-3 py-1 bg-emerald-100 text-emerald-800 rounded-full text-xs font-bold">
          60% Complete
        </span>
      </div>
    </div>
    <div className="h-2 w-full bg-stone-200 rounded-full overflow-hidden">
      <div className="h-full bg-emerald-800 w-[60%] rounded-full relative">
        <div className="absolute top-0 left-0 w-full h-full bg-white/20 animate-[shimmer_2s_infinite]"></div>
      </div>
    </div>
  </div>
);

// --- Content Data ---

const IMPACT_TIERS = [
  { amount: "£10", label: "Feed a Family", desc: "Provides hot Iftar meals for one family for a day.", icon: Utensils },
  { amount: "£50", label: "Sponsor a Week", desc: "Ensures a vulnerable household has food for 7 days.", icon: Moon },
  { amount: "£100", label: "Community Iftar", desc: "Feeds 20 people at a local mosque gathering.", icon: Users },
  { amount: "£500", label: "Legacy Fund", desc: "Major contribution to the distribution network.", icon: ShieldCheck },
];

const LOCATIONS = [
  "Lagos (Southwest)", "Kano (Northwest)", "Kaduna (Northwest)", 
  "Maiduguri (Northeast)", "Ibadan (Southwest)", "Zaria (Northwest)"
];

const FAQS = [
  { q: "Is this Zakat eligible?", a: "Yes, this campaign is fully Zakat eligible. We ensure food reaches those who qualify for Zakat distribution." },
  { q: "How do I know the food is delivered?", a: "We value radical transparency. We post updates and photos from distribution centers in Nigeria every Friday during Ramadan." },
  { q: "Is the payment secure?", a: "We use Square for all transactions, ensuring bank-level encryption and security for your donation." },
];

// --- Main Page ---

export function RamadanPage() {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <main id="main-content" className="min-h-screen bg-stone-50 font-sans text-stone-900 selection:bg-emerald-200 selection:text-emerald-950">

      {/* 1. HERO SECTION: Immersive, Emotional, Clear */}
      <section aria-label="Campaign Hero" className="relative h-[90vh] min-h-[600px] flex items-center overflow-hidden">
        {/* Abstract/Placeholder Background - Using a dark, moody overlay for text legibility */}
        <div className="absolute inset-0 z-0">
            <img 
                src="https://images.unsplash.com/photo-1532334812602-53b0183b27b4?q=80&w=1200&auto=format&fit=crop"
                alt="Background"
                className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-emerald-950/95 via-emerald-900/80 to-emerald-900/40"></div>
        </div>

        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12 grid md:grid-cols-2 gap-12 items-center">
          <div className="max-w-2xl">
            <FadeIn>
              <div className="inline-flex items-center space-x-2 text-emerald-300 mb-6 border border-emerald-700/50 rounded-full px-4 py-1.5 bg-emerald-950/30 backdrop-blur-sm">
                <Moon size={14} className="fill-emerald-300" />
                <span className="text-xs font-bold tracking-[0.2em] uppercase">Ramadan 2025</span>
              </div>
              
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif text-white leading-[1.1] mb-8">
                Honor a Legacy.<br />
                <span className="text-emerald-200 italic">Feed the Faithful.</span>
              </h1>
              
              <p className="text-lg md:text-xl text-stone-200 mb-10 leading-relaxed font-light border-l-2 border-emerald-500 pl-6">
                In loving memory of <strong>Abdul Latif Ayodele</strong>. Join us in providing thousands of hot meals to families across Nigeria this Ramadan. A continuous charity that transcends life.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button href="#donate" variant="secondary" className="!bg-white !text-emerald-950 !border-none">
                  Give Sadaqah Jariyah
                </Button>
                <Button variant="outline" onClick={handleShare} icon={Share2}>
                   {copied ? "Link Copied" : "Share Campaign"}
                </Button>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* 2. LIVE IMPACT BAR: Trust & Data */}
      <div className="bg-white border-b border-stone-100 relative z-20 -mt-20 mx-4 md:mx-12 rounded-xl shadow-xl p-8 md:p-12">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
                <h3 className="text-sm font-bold uppercase tracking-widest text-stone-400 mb-4">Live Campaign Impact</h3>
                <CampaignProgress />
            </div>
            <div className="grid grid-cols-3 gap-4 border-t lg:border-t-0 lg:border-l border-stone-100 pt-8 lg:pt-0 lg:pl-12">
                {[
                    { val: "2,500+", label: "Meals Served" },
                    { val: "9", label: "Cities Reached" },
                    { val: "100%", label: "Donation Policy" }
                ].map((stat, idx) => (
                    <div key={idx}>
                        <div className="text-2xl md:text-3xl font-serif text-emerald-900 mb-1">{stat.val}</div>
                        <div className="text-[10px] md:text-xs uppercase tracking-widest text-stone-500">{stat.label}</div>
                    </div>
                ))}
            </div>
        </div>
      </div>

      {/* 3. MISSION SECTION: Editorial Layout */}
      <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
        <FadeIn>
          <div className="grid md:grid-cols-12 gap-12 items-start">
            <div className="md:col-span-4">
               <h2 className="text-3xl md:text-4xl font-serif text-emerald-950 mb-6">Why This Matters</h2>
               <div className="h-1 w-20 bg-emerald-600 mb-6"></div>
               <p className="text-stone-600 leading-relaxed mb-6">
                 Hunger doesn't pause for Ramadan. In fact, for many families in Nigeria, the anxiety of an empty table weighs heaviest when the sun sets.
               </p>
               <p className="text-stone-600 leading-relaxed">
                 We established this fund to turn that anxiety into relief. By partnering with trusted community leaders in <span className="text-emerald-800 font-semibold">Lagos, Kano, and Maiduguri</span>, we ensure your donation transforms directly into hot rice, stew, and dates for those who need it most.
               </p>
            </div>
            
            <div className="md:col-span-8 grid sm:grid-cols-2 gap-6">
                <div className="bg-stone-100 p-8 rounded-2xl">
                    <Sun className="text-emerald-600 mb-4" size={32} />
                    <h3 className="font-serif text-xl text-emerald-950 mb-3">The Spiritual Reward</h3>
                    <p className="text-sm text-stone-600 leading-relaxed">
                        The Prophet (saw) said: "Whoever feeds a fasting person will have a reward like his, without that detracting from the reward of the fasting person in the slightest."
                    </p>
                </div>
                <div className="bg-emerald-900 p-8 rounded-2xl text-stone-100">
                    <Heart className="text-emerald-400 mb-4" size={32} />
                    <h3 className="font-serif text-xl text-white mb-3">The Legacy</h3>
                    <p className="text-sm text-emerald-100/80 leading-relaxed">
                        This is Sadaqah Jariyah for Abdul Latif. Every grain of rice served is a prayer for his peace, and a testament to the life he lived.
                    </p>
                </div>
            </div>
          </div>
        </FadeIn>
      </section>

      {/* 4. DONATION TIERS: Tangible Impact (The Core) */}
      <section id="donate" className="py-24 bg-stone-100 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
            <div className="text-center max-w-3xl mx-auto mb-12">
                <h2 className="text-4xl md:text-5xl font-serif text-emerald-950 mb-6">Choose Your Impact</h2>
                <p className="text-lg text-stone-600 mb-6">Select a donation tier below. 100% of your contribution goes directly to food purchasing and distribution costs.</p>

                <div className="inline-flex items-center gap-3 px-6 py-3 bg-emerald-900 text-white rounded-full">
                  <RefreshCw size={18} />
                  <span className="text-sm font-semibold">Recurring donations multiply your impact year-round</span>
                </div>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                {IMPACT_TIERS.map((tier, idx) => (
                    <FadeIn key={idx} delay={idx * 100}>
                        <a 
                            href="https://checkout.square.site/merchant/3DEDY4EJFT8XE/checkout/NMQELHMQI4OJIS5WF3VOWQIS" 
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group block h-full bg-white p-8 rounded-xl shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-stone-200 hover:border-emerald-500 relative overflow-hidden"
                        >
                            <div className="absolute top-0 right-0 p-16 bg-emerald-50 rounded-full -translate-y-1/2 translate-x-1/2 group-hover:bg-emerald-100 transition-colors"></div>
                            
                            <div className="relative z-10">
                                <div className="w-12 h-12 bg-emerald-100 text-emerald-800 rounded-lg flex items-center justify-center mb-6 group-hover:bg-emerald-800 group-hover:text-white transition-colors">
                                    <tier.icon size={24} />
                                </div>
                                <h3 className="text-3xl font-serif text-emerald-950 mb-2">{tier.amount}</h3>
                                <div className="text-xs font-bold uppercase tracking-widest text-emerald-600 mb-4">{tier.label}</div>
                                <p className="text-sm text-stone-500 mb-8 leading-relaxed">{tier.desc}</p>
                                
                                <div className="flex items-center text-emerald-800 font-medium group-hover:translate-x-2 transition-transform">
                                    Donate Now <ArrowRight size={16} className="ml-2" />
                                </div>
                            </div>
                        </a>
                    </FadeIn>
                ))}
            </div>

            <div className="mt-16">
                <div className="max-w-4xl mx-auto bg-white p-8 rounded-xl border border-stone-200">
                  <div className="text-center mb-6">
                    <h3 className="text-2xl font-serif text-emerald-950 mb-3">Why Give Monthly?</h3>
                    <p className="text-stone-600">Sustained giving creates lasting change beyond Ramadan</p>
                  </div>
                  <div className="grid md:grid-cols-3 gap-6 text-center">
                    <div>
                      <div className="text-3xl font-serif text-emerald-900 mb-2">12x</div>
                      <div className="text-sm text-stone-600">Annual Impact vs One-Time</div>
                    </div>
                    <div>
                      <div className="text-3xl font-serif text-emerald-900 mb-2">Cancel Anytime</div>
                      <div className="text-sm text-stone-600">Full Control, No Commitment</div>
                    </div>
                    <div>
                      <div className="text-3xl font-serif text-emerald-900 mb-2">Sadaqah Jariyah</div>
                      <div className="text-sm text-stone-600">Continuous Charity</div>
                    </div>
                  </div>
                </div>
            </div>

            <div className="mt-8 text-center">
                <p className="text-stone-500 text-sm flex items-center justify-center gap-2">
                    <ShieldCheck size={16} className="text-emerald-600" />
                    Secure payment processing via Square. Bank-level encryption. Instant tax receipt.
                </p>
            </div>
        </div>
      </section>

      <TrustStrip variant="light" />

      {/* 5. LOCATIONS & FAQ: Compact & Clean */}
      <section className="py-24 px-6 md:px-12 max-w-4xl mx-auto">
        <FadeIn>
            <div className="mb-20">
                <h3 className="text-center font-serif text-2xl text-emerald-950 mb-8">Operating In</h3>
                <div className="flex flex-wrap justify-center gap-3">
                    {LOCATIONS.map((loc, i) => (
                        <span key={i} className="px-4 py-2 bg-white border border-stone-200 rounded-full text-sm text-stone-600 flex items-center gap-2">
                            <MapPin size={14} className="text-emerald-600" /> {loc}
                        </span>
                    ))}
                </div>
            </div>

            <div className="border-t border-stone-200 pt-16">
                <h2 className="font-serif text-3xl text-emerald-950 mb-10 text-center">Common Questions</h2>
                <div className="space-y-4">
                    {FAQS.map((faq, idx) => (
                        <div key={idx} className="border border-stone-200 rounded-lg overflow-hidden">
                            <button 
                                onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
                                className="w-full flex items-center justify-between p-6 text-left hover:bg-stone-50 transition-colors"
                            >
                                <span className="font-medium text-emerald-950">{faq.q}</span>
                                <ChevronDown size={20} className={`text-stone-400 transition-transform ${activeFaq === idx ? 'rotate-180' : ''}`} />
                            </button>
                            <div className={`overflow-hidden transition-all duration-300 ${activeFaq === idx ? 'max-h-40' : 'max-h-0'}`}>
                                <div className="p-6 pt-0 text-stone-600 text-sm leading-relaxed">
                                    {faq.a}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </FadeIn>
      </section>

      {/* 6. FOOTER: Minimalist */}
      <footer className="bg-emerald-950 text-emerald-100/60 py-16 px-6 text-center">
        <div className="max-w-md mx-auto">
            <Moon className="mx-auto text-emerald-400 mb-6" size={32} />
            <p className="font-serif text-xl text-emerald-50 mb-8 italic">"The best of you are those who feed others."</p>
            
            <div className="flex justify-center gap-8 text-xs font-bold tracking-widest uppercase mb-12">
                <a href="#" className="hover:text-white transition-colors">Transparency</a>
                <a href="#" className="hover:text-white transition-colors">Contact</a>
                <a href="#" className="hover:text-white transition-colors">Privacy</a>
            </div>
            
            <div className="text-xs text-emerald-900 bg-emerald-900/50 inline-block px-4 py-2 rounded-lg">
                © 2025 Abdul Latif Ayodele Memorial Fund. All rights reserved.
            </div>
        </div>
      </footer>
    </main>
  );
}
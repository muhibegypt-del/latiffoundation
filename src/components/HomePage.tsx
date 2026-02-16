import { ArrowRight, Heart, ArrowUpRight, BookOpen, Droplets, Users, GraduationCap, Wrench, Home, Shield, Handshake } from 'lucide-react';
import { Reveal, Section, Button, StainedGlassOverlay } from './shared';
// Removed BlurImage import as In Memoriam section is removed
import { TrustStrip } from './TrustStrip';
import { View } from '../hooks/useNavigation';
import { usePageTitle } from '../hooks/usePageTitle';

interface HomePageProps {
  navigateTo: (view: View) => void;
}

/* ───────────────────────────────────────────────────
   FOCUS AREA DATA
   ─────────────────────────────────────────────────── */
const focusAreas = [
  {
    title: 'Ramadan Feeding Programs',
    desc: 'Providing nourishing Iftar meals and food parcels to vulnerable families across Nigeria each Ramadan.',
    icon: Heart,
    color: 'bg-rose-50 text-rose-700 group-hover:bg-rose-700 group-hover:text-white',
    link: 'ramadan-feeding' as View,
  },
  {
    title: 'Water Well Initiatives',
    desc: 'Building sustainable boreholes and water wells to bring clean drinking water to underserved rural communities.',
    icon: Droplets,
    color: 'bg-sky-50 text-sky-700 group-hover:bg-sky-700 group-hover:text-white',
    link: 'water-wells' as View,
  },
  {
    title: 'Educational Sponsorships',
    desc: 'Funding scholarships and school supplies so children and youth can access quality education without barriers.',
    icon: GraduationCap,
    color: 'bg-amber-50 text-amber-700 group-hover:bg-amber-700 group-hover:text-white',
    link: 'education' as View,
  },
  {
    title: 'Skills & Vocational Training',
    desc: 'Equipping young people with ICT, tailoring, and other marketable skills for long-term self-reliance.',
    icon: Wrench,
    color: 'bg-emerald-50 text-emerald-700 group-hover:bg-emerald-700 group-hover:text-white',
    link: 'skills-training' as View,
  },
  {
    title: 'Orphan Empowerment',
    desc: 'Supporting orphaned children through mentorship, care packages, and pathways to independence and dignity.',
    icon: Users,
    color: 'bg-purple-50 text-purple-700 group-hover:bg-purple-700 group-hover:text-white',
    link: 'orphan-empowerment' as View,
  },
  {
    title: 'Masjid Projects',
    desc: 'Constructing mosques and community spaces across The Gambia — from foundations to fully fenced complexes.',
    icon: Home,
    color: 'bg-teal-50 text-teal-700 group-hover:bg-teal-700 group-hover:text-white',
    link: 'masjid-projects' as View,
  },
];

/* ───────────────────────────────────────────────────
   PARTNER ORGANIZATIONS
   ─────────────────────────────────────────────────── */
const partners = [
  {
    name: 'Islamic Education Trust',
    abbr: 'IET',
    logo: '/partners/iet-logo.png', // Assuming user might have this, or fallback to text if not loaded?
    // User requested IET logo fix in PartnersPage.tsx.
    // I will use consistent data. The old HomePage had logos. 
    logoUrl: '/partners/baitul-khair.jpg', // Placeholder from before? No, IET was baitul-khair placeholder.
    // I should probably use the same logic as PartnersPage if possible, but HomePage is a summary.
    // For now I'll keep the text-based fallback or the previous placeholder if I don't have the specific IET logo file path confirmed.
    // Use the existing array logic but updated?
    // The previous array used baitul-khair.jpg for IET.
    desc: 'Humanitarian care, Ramadan programs, and community outreach across Nigeria.',
    hasLogo: false, // Force text fallback until we have the logo, or use text for consistency if preferred.
  },
  {
    name: 'Ebadur-Rahman Foundation',
    abbr: 'ERF',
    logo: '/partners/ebadur-rahman.jpg',
    desc: 'Skills & Learning Center in Kano — empowering youth through vocational training.',
    hasLogo: true,
  },
  {
    name: 'Baitul Khair Foundation',
    abbr: 'BKF',
    logo: '/WhatsApp_Image_2026-02-15_at_6.02.21_PM_(1).jpeg',
    desc: 'Masjid construction and community development projects across The Gambia.',
    hasLogo: true,
  },
];

/* ═══════════════════════════════════════════════════
   HOME PAGE COMPONENT
   ═══════════════════════════════════════════════════ */
export const HomePage = ({ navigateTo }: HomePageProps) => {
  usePageTitle('Home');
  return (
    <>
      {/* ── 1. HERO ─────────────────────────────────── */}
      <section id="main-content" className="relative min-h-screen flex items-center pt-32 md:pt-20 overflow-hidden">
        <StainedGlassOverlay />
        <Section className="relative z-10 flex flex-col justify-center h-full">
          <Reveal stagger={150}>
            {/* Institutional eyebrow */}
            <div className="flex items-center gap-3 mb-8">
              <Shield size={16} className="text-teal-800" />
              <span className="text-xs font-bold tracking-[0.2em] uppercase text-stone-500">
                Registered Charity &middot; CAC 9295995
              </span>
            </div>

            <h1 className="text-5xl md:text-7xl lg:text-8xl font-light tracking-tighter leading-[1.05] text-stone-900 mb-12 max-w-5xl">
              Building lasting change in{' '}
              <span className="font-serif text-teal-800/90">Abdul Latif's</span> name.
            </h1>

            <div className="flex flex-col md:flex-row gap-8 md:gap-16 md:items-start max-w-3xl border-l border-teal-900/20 pl-8 md:pl-0 md:border-l-0">
              <div className="w-px h-16 bg-gradient-to-b from-teal-900/40 to-transparent mt-2 shrink-0 hidden md:block"></div>
              <p className="text-lg md:text-xl text-stone-500 leading-relaxed font-light">
                The Latif Foundation partners with trusted organizations across West Africa to deliver
                education, food security, clean water, and sustainable community development — ensuring
                every contribution creates dignified, lasting impact.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-6 mt-16 ml-0 md:ml-[17px]">
              <Button variant="primary" onClick={() => navigateTo('ramadan-feeding')}>
                Donate Now
              </Button>
              <Button variant="ghost" className="group !px-0 !justify-start hover:bg-transparent" onClick={() => navigateTo('about')}>
                Our Story <ArrowRight size={16} className="ml-3 transition-transform duration-500 group-hover:translate-x-2 text-teal-900" />
              </Button>
            </div>
          </Reveal>
        </Section>
      </section>

      {/* ── 2. CREDENTIALS STRIP ────────────────────── */}
      <div className="bg-stone-900 py-5">
        <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-16">
          <Reveal>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-12 text-center">
              <div className="flex items-center gap-2">
                <Shield size={14} className="text-teal-400" />
                <span className="text-stone-300 text-xs tracking-wider uppercase font-medium">
                  CAC Registration: <span className="text-white font-semibold font-mono">9295995</span>
                </span>
              </div>
              <div className="hidden sm:block w-px h-4 bg-stone-700"></div>
              <div className="flex items-center gap-2">
                <Shield size={14} className="text-teal-400" />
                <span className="text-stone-300 text-xs tracking-wider uppercase font-medium">
                  TIN: <span className="text-white font-semibold font-mono">2620319892575</span>
                </span>
              </div>
              <div className="hidden sm:block w-px h-4 bg-stone-700"></div>
              <span className="text-stone-400 text-xs tracking-wider uppercase">
                Registered in Nigeria
              </span>
            </div>
          </Reveal>
        </div>
      </div>

      {/* ── 3. FOCUS AREAS GRID ─────────────────────── */}
      <Section className="bg-white py-24">
        <Reveal className="mb-16" stagger={100}>
          <div className="border-b border-stone-200 pb-8">
            <h2 className="text-4xl md:text-5xl font-light text-stone-900 mb-4 tracking-tight">
              Where We Focus
            </h2>
            <p className="text-stone-500 max-w-xl">
              Six pillars of impact — each designed to address the root causes of hardship and
              build pathways to lasting independence.
            </p>
          </div>
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {focusAreas.map((area, idx) => (
            <Reveal key={idx} delay={idx * 80}>
              <button
                onClick={() => navigateTo(area.link)}
                className="w-full text-left group p-8 bg-stone-50 hover:bg-white border border-transparent hover:border-stone-200 hover:shadow-xl hover:shadow-stone-100/80 transition-all duration-500 rounded-lg h-full"
              >
                <div className={`w-12 h-12 rounded-full flex items-center justify-center mb-6 transition-all duration-500 ${area.color}`}>
                  <area.icon size={20} strokeWidth={1.5} />
                </div>
                <div className="flex justify-between items-start">
                  <h3 className="text-lg font-semibold text-stone-900 mb-3 group-hover:text-teal-800 transition-colors">
                    {area.title}
                  </h3>
                  <ArrowRight size={16} className="text-teal-900 opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all duration-500" />
                </div>
                <p className="text-stone-500 text-sm leading-relaxed">
                  {area.desc}
                </p>
              </button>
            </Reveal>
          ))}
        </div>
      </Section>

      <TrustStrip />

      {/* ── 4. PARTNER ORGANIZATIONS ─────────────────── */}
      <Section className="bg-white py-24 border-t border-stone-100">
        <Reveal className="text-center mb-16" stagger={100}>
          <div className="flex items-center justify-center gap-3 mb-6">
            <Handshake size={18} className="text-teal-800" />
            <span className="text-xs font-bold tracking-[0.2em] uppercase text-stone-500">Our Partners</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-light text-stone-900 mb-4 tracking-tight">
            A Coalition of Trusted Organizations
          </h2>
          <p className="text-stone-500 max-w-2xl mx-auto mb-8">
            We work through established, on-the-ground partners to ensure every project is delivered
            with accountability, local knowledge, and lasting impact.
          </p>
          <Button variant="ghost" className="mx-auto" onClick={() => navigateTo('partners')}>
            View All Partners <ArrowRight size={16} className="ml-2" />
          </Button>
        </Reveal>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {partners.map((partner, idx) => (
            <Reveal key={idx} delay={idx * 150}>
              <div className="group text-center p-8 bg-stone-50 hover:bg-white border border-transparent hover:border-stone-200 hover:shadow-lg transition-all duration-500 rounded-lg h-full flex flex-col items-center">
                {/* Logo */}
                <div className="w-24 h-24 rounded-full bg-white border border-stone-200 flex items-center justify-center mb-6 overflow-hidden shadow-sm group-hover:shadow-md transition-shadow">
                  {partner.hasLogo ? (
                    <img
                      src={partner.logo}
                      alt={`${partner.name} logo`}
                      className="w-full h-full object-cover rounded-full"
                    />
                  ) : (
                    <span className="text-xl font-serif font-bold text-teal-800">{partner.abbr}</span>
                  )}
                </div>
                <h3 className="text-lg font-semibold text-stone-900 mb-2">{partner.name}</h3>
                <p className="text-stone-500 text-sm leading-relaxed">{partner.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>
    </>
  );
};

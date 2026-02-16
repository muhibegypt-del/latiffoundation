import { Handshake } from 'lucide-react';
import { Reveal, Section } from './shared';
import { usePageTitle } from '../hooks/usePageTitle';

const partners = [
    {
        name: 'Islamic Education Trust',
        abbr: 'IET',
        logo: '/partners/baitul-khair.jpg', // Using Baitul Khair logo as requested
        desc: 'Humanitarian care, Ramadan programs, and community outreach across Nigeria.',
        hasLogo: true, // Fixed to true as requested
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

export function PartnersPage() {
    usePageTitle('Our Partners');

    return (
        <main id="main-content" className="min-h-screen pt-32 md:pt-40 pb-24 bg-stone-50">
            <Section className="mb-24">
                <Reveal className="text-center mb-16">
                    <div className="flex items-center justify-center gap-3 mb-6">
                        <Handshake size={24} className="text-teal-800" />
                        <span className="text-xs font-bold tracking-[0.2em] uppercase text-stone-500">Global Network</span>
                    </div>
                    <h1 className="text-4xl md:text-5xl font-light text-stone-900 mb-6 tracking-tight font-serif">
                        A Coalition of Trusted Organizations
                    </h1>
                    <p className="text-xl text-stone-600 max-w-2xl mx-auto leading-relaxed font-light">
                        We work through established, on-the-ground partners to ensure every project is delivered
                        with accountability, local knowledge, and lasting impact.
                    </p>
                </Reveal>

                <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto px-4">
                    {partners.map((partner, idx) => (
                        <Reveal key={idx} delay={idx * 150}>
                            <div className="group text-center p-8 bg-white border border-stone-200 hover:border-teal-200 hover:shadow-xl transition-all duration-500 rounded-2xl h-full flex flex-col items-center">
                                {/* Logo */}
                                <div className="w-32 h-32 rounded-full bg-stone-50 border border-stone-100 flex items-center justify-center mb-8 overflow-hidden shadow-sm group-hover:shadow-md transition-shadow">
                                    {partner.hasLogo ? (
                                        <img
                                            src={partner.logo}
                                            alt={`${partner.name} logo`}
                                            className="w-full h-full object-cover"
                                        />
                                    ) : (
                                        <span className="text-2xl font-serif font-bold text-teal-800">{partner.abbr}</span>
                                    )}
                                </div>
                                <h3 className="text-xl font-bold text-stone-900 mb-3">{partner.name}</h3>
                                <p className="text-stone-500 text-sm leading-relaxed">{partner.desc}</p>
                            </div>
                        </Reveal>
                    ))}
                </div>
            </Section>
        </main>
    );
}

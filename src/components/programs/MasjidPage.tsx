import { Home, ArrowRight, CheckCircle2 } from 'lucide-react';
import { Reveal, Section, Button } from '../shared';
import { usePageTitle } from '../../hooks/usePageTitle';
import { View } from '../../hooks/useNavigation';

interface ProgramPageProps {
    navigateTo: (view: View) => void;
}

export function MasjidPage({ navigateTo }: ProgramPageProps) {
    usePageTitle('Masjid Projects');

    const tiers = [
        {
            name: 'Standard Masjid',
            price: '£12,000',
            size: '10m x 10m',
            features: ['Daily Prayers', 'Community Use', 'Local Construction'],
            color: 'bg-stone-100 border-stone-200'
        },
        {
            name: 'Top Standard Masjid',
            price: '£15,000',
            size: '10m x 10m',
            features: ['Enhanced Finishing', 'Higher Quality Materials', 'Improved Durability'],
            color: 'bg-teal-50 border-teal-200'
        },
        {
            name: 'Full Masjid Complex',
            price: '£25,000',
            size: '10m x 12m',
            features: [
                'Dedicated Women\'s Area',
                'Toilets & Wudu Area',
                'Borehole & Plumbing',
                'Fully Fenced Compound'
            ],
            color: 'bg-teal-900 text-white border-teal-900',
            isPremium: true
        }
    ];

    return (
        <main id="main-content" className="min-h-screen pt-32 md:pt-40 pb-24 bg-stone-50">
            <Section className="mb-24">
                <Reveal>
                    <div className="max-w-4xl mx-auto text-center">
                        <span className="inline-block py-1 px-3 rounded-full bg-teal-100 text-teal-800 text-xs font-bold tracking-wider mb-6">
                            SADAQAH JARIYAH
                        </span>
                        <h1 className="text-4xl md:text-6xl font-light text-stone-900 mb-8 tracking-tight font-serif">
                            Build a House in Jannah
                        </h1>
                        <p className="text-xl text-stone-600 leading-relaxed font-light mb-12">
                            Constructing mosques and community hubs in The Gambia to serve as spiritual and social centers for generations.
                        </p>
                    </div>

                    <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8 mb-16 px-4">
                        {tiers.map((tier, idx) => (
                            <div key={idx} className={`p-8 rounded-2xl border flex flex-col ${tier.color} ${tier.isPremium ? 'shadow-xl scale-105' : 'shadow-sm'}`}>
                                <h3 className={`text-xl font-bold mb-2 ${tier.isPremium ? 'text-teal-100' : 'text-stone-900'}`}>{tier.name}</h3>
                                <div className={`text-3xl font-serif mb-6 ${tier.isPremium ? 'text-white' : 'text-teal-900'}`}>{tier.price}</div>

                                <div className="space-y-4 mb-8 flex-grow">
                                    <div className={`flex items-center gap-3 text-sm font-medium ${tier.isPremium ? 'text-teal-200' : 'text-stone-500'}`}>
                                        <span>Size: {tier.size}</span>
                                    </div>
                                    <ul className="space-y-3">
                                        {tier.features.map((feat, fIdx) => (
                                            <li key={fIdx} className={`flex items-start gap-3 text-sm ${tier.isPremium ? 'text-teal-50' : 'text-stone-600'}`}>
                                                <CheckCircle2 size={16} className={`shrink-0 mt-0.5 ${tier.isPremium ? 'text-teal-400' : 'text-teal-600'}`} />
                                                <span>{feat}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                <Button variant={tier.isPremium ? 'secondary' : 'primary'} onClick={() => navigateTo('give' as View)} className="w-full justify-center">
                                    Sponsor This Project
                                </Button>
                            </div>
                        ))}
                    </div>

                    <div className="max-w-3xl mx-auto prose prose-stone prose-lg text-stone-600 text-center">
                        <p>
                            We partner with the <strong>Alhaji Kinteh Foundation</strong> on the ground in The Gambia to ensure end-to-end project management,
                            from land surveys to construction and handover videos.
                        </p>
                        <p>
                            Every masjid is a complete community project, providing not just a prayer space but a center for education and gathering.
                        </p>
                    </div>
                </Reveal>
            </Section>
        </main>
    );
}

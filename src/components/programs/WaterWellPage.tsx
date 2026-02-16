import { Droplets, ArrowRight } from 'lucide-react';
import { Reveal, Section, Button } from '../shared';
import { usePageTitle } from '../../hooks/usePageTitle';
import { View } from '../../hooks/useNavigation';

interface ProgramPageProps {
    navigateTo: (view: View) => void;
}

export function WaterWellPage({ navigateTo }: ProgramPageProps) {
    usePageTitle('Water Well Initiatives');

    return (
        <main id="main-content" className="min-h-screen pt-32 md:pt-40 pb-24 bg-stone-50">
            <Section className="mb-24">
                <Reveal>
                    <div className="max-w-4xl mx-auto text-center">
                        <span className="inline-block py-1 px-3 rounded-full bg-sky-100 text-sky-800 text-xs font-bold tracking-wider mb-6">
                            CLEAN WATER ACCESS
                        </span>
                        <h1 className="text-4xl md:text-6xl font-light text-stone-900 mb-8 tracking-tight font-serif">
                            Water is Life
                        </h1>
                        <p className="text-xl text-stone-600 leading-relaxed font-light mb-12">
                            Building sustainable boreholes and water wells to bring clean drinking water to underserved rural communities across Nigeria.
                        </p>
                    </div>

                    <div className="relative aspect-video rounded-2xl overflow-hidden shadow-2xl mb-16">
                        <img
                            src="/images/impact/water-project.jpg"
                            alt="Water Well Project"
                            className="object-cover w-full h-full"
                        />
                        <div className="absolute inset-0 bg-stone-900/10"></div>
                    </div>

                    <div className="max-w-3xl mx-auto prose prose-stone prose-lg text-stone-600">
                        <p>
                            Access to clean water is a fundamental human right, yet millions in rural Nigeria still rely on unsafe sources.
                            Our Water Well Initiatives focus on constructing durable, solar-powered boreholes that provide reliable access
                            to clean water for entire villages.
                        </p>
                        <p>
                            By reducing waterborne diseases and the time women and children spend fetching water, we empower communities
                            to focus on education, health, and economic growth.
                        </p>
                    </div>

                    <div className="mt-16 text-center">
                        <Button variant="primary" onClick={() => navigateTo('give' as View)}>
                            Support Water Projects <ArrowRight className="ml-2" size={18} />
                        </Button>
                        <p className="mt-4 text-xs text-stone-400 uppercase tracking-widest">100% Donation Policy</p>
                    </div>
                </Reveal>
            </Section>
        </main>
    );
}

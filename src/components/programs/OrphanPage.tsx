import { Users, ArrowRight } from 'lucide-react';
import { Reveal, Section, Button } from '../shared';
import { usePageTitle } from '../../hooks/usePageTitle';
import { View } from '../../hooks/useNavigation';

interface ProgramPageProps {
    navigateTo: (view: View) => void;
}

export function OrphanPage({ navigateTo }: ProgramPageProps) {
    usePageTitle('Orphan Empowerment');

    return (
        <main id="main-content" className="min-h-screen pt-32 md:pt-40 pb-24 bg-stone-50">
            <Section className="mb-24">
                <Reveal>
                    <div className="max-w-4xl mx-auto text-center">
                        <span className="inline-block py-1 px-3 rounded-full bg-purple-100 text-purple-800 text-xs font-bold tracking-wider mb-6">
                            CARE & DIGNITY
                        </span>
                        <h1 className="text-4xl md:text-6xl font-light text-stone-900 mb-8 tracking-tight font-serif">
                            Orphan Empowerment
                        </h1>
                        <p className="text-xl text-stone-600 leading-relaxed font-light mb-12">
                            Supporting orphaned children through comprehensive care, mentorship, and pathways to independence.
                        </p>
                    </div>

                    <div className="max-w-3xl mx-auto prose prose-stone prose-lg text-stone-600">
                        <p>
                            Caring for orphans is a central tenet of our faith and humanity. The Latif Foundation goes beyond basic handouts
                            to provide <strong>Empowerment</strong>.
                        </p>
                        <p>
                            We partner with local organizations to ensure that orphaned children not only receive food and shelter but also
                            emotional support, education, and mentorship. By investing in their futures, we help raise a generation of
                            dignified, capable leaders.
                        </p>
                    </div>

                    <div className="mt-16 text-center">
                        <Button variant="primary" onClick={() => navigateTo('give' as View)}>
                            Support An Orphan <ArrowRight className="ml-2" size={18} />
                        </Button>
                        <p className="mt-4 text-xs text-stone-400 uppercase tracking-widest">100% Donation Policy</p>
                    </div>
                </Reveal>
            </Section>
        </main>
    );
}

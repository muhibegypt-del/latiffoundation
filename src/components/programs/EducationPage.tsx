import { GraduationCap, ArrowRight } from 'lucide-react';
import { Reveal, Section, Button } from '../shared';
import { usePageTitle } from '../../hooks/usePageTitle';
import { View } from '../../hooks/useNavigation';

interface ProgramPageProps {
    navigateTo: (view: View) => void;
}

export function EducationPage({ navigateTo }: ProgramPageProps) {
    usePageTitle('Educational Sponsorships');

    return (
        <main id="main-content" className="min-h-screen pt-32 md:pt-40 pb-24 bg-stone-50">
            <Section className="mb-24">
                <Reveal>
                    <div className="max-w-4xl mx-auto text-center">
                        <span className="inline-block py-1 px-3 rounded-full bg-amber-100 text-amber-800 text-xs font-bold tracking-wider mb-6">
                            EDUCATION FIRST
                        </span>
                        <h1 className="text-4xl md:text-6xl font-light text-stone-900 mb-8 tracking-tight font-serif">
                            Empowering Through Knowledge
                        </h1>
                        <p className="text-xl text-stone-600 leading-relaxed font-light mb-12">
                            Funding scholarships and school supplies so children and youth can access quality education without barriers.
                        </p>
                    </div>

                    <div className="max-w-3xl mx-auto prose prose-stone prose-lg text-stone-600">
                        <p>
                            Education is the most powerful tool for breaking the cycle of poverty. The Latif Foundation provides
                            comprehensive scholarships that cover tuition, uniforms, books, and exam fees for bright but underprivileged students.
                        </p>
                        <p>
                            We believe every child deserves the chance to learn, dream, and achieve their full potential, regardless of their financial background.
                        </p>
                    </div>

                    <div className="mt-16 text-center">
                        <Button variant="primary" onClick={() => navigateTo('give' as View)}>
                            Sponsor a Student <ArrowRight className="ml-2" size={18} />
                        </Button>
                        <p className="mt-4 text-xs text-stone-400 uppercase tracking-widest">100% Donation Policy</p>
                    </div>
                </Reveal>
            </Section>
        </main>
    );
}

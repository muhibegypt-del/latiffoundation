import { Wrench, ArrowRight } from 'lucide-react';
import { Reveal, Section, Button } from '../shared';
import { usePageTitle } from '../../hooks/usePageTitle';
import { View } from '../../hooks/useNavigation';

interface ProgramPageProps {
    navigateTo: (view: View) => void;
}

export function SkillsTrainingPage({ navigateTo }: ProgramPageProps) {
    usePageTitle('Skills & Vocational Training');

    return (
        <main id="main-content" className="min-h-screen pt-32 md:pt-40 pb-24 bg-stone-50">
            <Section className="mb-24">
                <Reveal>
                    <div className="max-w-4xl mx-auto text-center">
                        <span className="inline-block py-1 px-3 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold tracking-wider mb-6">
                            SUSTAINABLE Livelihoods
                        </span>
                        <h1 className="text-4xl md:text-6xl font-light text-stone-900 mb-8 tracking-tight font-serif">
                            Skills for Life
                        </h1>
                        <p className="text-xl text-stone-600 leading-relaxed font-light mb-12">
                            Equipping young people with marketable skills for long-term self-reliance and economic independence.
                        </p>
                    </div>

                    <div className="max-w-3xl mx-auto prose prose-stone prose-lg text-stone-600">
                        <p>
                            In partnership with the <strong>Ebadur-Rahman Foundation</strong>, we support a Skills & Learning Center in Kano
                            that offers vocational training in:
                        </p>
                        <ul className="list-disc pl-6 space-y-2 mb-6">
                            <li>ICT and Digital Skills</li>
                            <li>Tailoring and Fashion Design</li>
                            <li>Shoe Making and Leather Works</li>
                            <li>English Language Proficiency</li>
                        </ul>
                        <p>
                            Our goal is to move beneficiaries from dependency to dignity, enabling them to earn a living and support their families.
                        </p>
                    </div>

                    <div className="mt-16 text-center">
                        <Button variant="primary" onClick={() => navigateTo('give' as View)}>
                            Support Vocational Training <ArrowRight className="ml-2" size={18} />
                        </Button>
                        <p className="mt-4 text-xs text-stone-400 uppercase tracking-widest">100% Donation Policy</p>
                    </div>
                </Reveal>
            </Section>
        </main>
    );
}

import { Reveal, Section } from './shared';
import { BlurImage } from './BlurImage';
import { usePageTitle } from '../hooks/usePageTitle';
import { Button } from './shared';
import { ArrowRight } from 'lucide-react';
import { View } from '../../hooks/useNavigation';

interface MemorialPageProps {
    navigateTo: (view: View) => void;
}

export function MemorialPage({ navigateTo }: MemorialPageProps) {
    usePageTitle('In Memoriam');

    return (
        <main id="main-content" className="min-h-screen pt-32 md:pt-40 pb-24 bg-white">
            <Section id="legacy" className="text-stone-900 overflow-hidden relative">
                {/* Background: Dot Grid Texture */}
                <div
                    className="absolute inset-0 opacity-[0.05]"
                    style={{
                        backgroundImage: 'radial-gradient(circle at 1px 1px, rgb(28 25 23) 1px, transparent 0)',
                        backgroundSize: '32px 32px',
                    }}
                ></div>

                <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-12 gap-12 lg:gap-24 items-center relative z-10">
                    {/* Content Column */}
                    <div className="lg:col-span-6 order-2 lg:order-1">
                        <Reveal stagger={120}>
                            <div className="flex items-center gap-4 mb-8">
                                <span className="h-px w-8 bg-teal-900"></span>
                                <span className="text-teal-900 font-bold tracking-widest uppercase text-xs">In Memoriam</span>
                            </div>

                            <h1 className="text-5xl md:text-6xl lg:text-7xl font-light mb-10 tracking-tight text-stone-900 leading-[1.1]">
                                Abdul Latif Ayodele
                                <span className="block text-2xl md:text-3xl text-stone-400 font-serif mt-4">1989 &mdash; 2025</span>
                            </h1>

                            <div className="space-y-8 text-stone-600 leading-loose text-lg font-light">
                                <p className="font-medium text-teal-800 text-xl">
                                    Bridging the gap between generosity and genuine impact.
                                </p>
                                <p>
                                    In loving memory of our devoted brother and seeker of serenity. From boyhood hustle to spiritual
                                    awakening, he forged self-reliance and holistic balance through the trials of life.
                                </p>
                                <p>
                                    Championing struggle's dignity, loyal brotherhood, and expansive love, he taught that true health
                                    harmonizes body, mind, and soul in devotion to the Divine.
                                </p>
                                <p className="italic text-stone-500">
                                    We are dedicated to honoring a life of service through sustainable, community-focused charity.
                                </p>
                            </div>

                            <div className="mt-12 pt-12 border-t border-stone-200">
                                <p className="font-serif text-2xl text-teal-900 leading-snug mb-8">
                                    "His legacy endures in us. Rest in peace, Latif, your light guides our path."
                                </p>

                                <Button variant="ghost" className="group !px-0 !justify-start hover:bg-transparent" onClick={() => navigateTo('about' as View)}>
                                    Read Our Full Story <ArrowRight size={16} className="ml-3 transition-transform duration-500 group-hover:translate-x-2 text-teal-900" />
                                </Button>
                            </div>
                        </Reveal>
                    </div>

                    {/* Image Column */}
                    <div className="lg:col-span-6 order-1 lg:order-2 flex justify-center lg:justify-end">
                        <Reveal delay={200} className="relative">
                            <div className="relative w-full max-w-md aspect-[4/5] bg-white p-6 shadow-2xl shadow-stone-200 rotate-1">
                                <BlurImage
                                    src="https://i.ibb.co/kVJyP4rg/Gemini-Generated-Image-m2af0im2af0im2af-1.png"
                                    alt="Portrait of Abdul Latif"
                                    className="w-full h-full bg-stone-100"
                                    imgClassName="w-full h-full object-cover object-top filter grayscale-[0.2] hover:grayscale-0 transition-all duration-1000 ease-in-out"
                                />
                            </div>
                        </Reveal>
                    </div>
                </div>
            </Section>
        </main>
    );
}

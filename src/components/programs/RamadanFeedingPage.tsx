import { useState } from 'react';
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
    RefreshCw
} from 'lucide-react';
import { Reveal, Section, Button } from '../shared';
import { usePageTitle } from '../../hooks/usePageTitle';
import { TrustStrip } from '../TrustStrip';

// --- Content Data ---

const IMPACT_TIERS = [
    { amount: "£10", label: "Feed a Family", desc: "Provides hot Iftar meals for one family for a day.", icon: Utensils },
    { amount: "£50", label: "Sponsor a Week", desc: "Ensures a vulnerable household has food for 7 days.", icon: Moon },
    { amount: "£100", label: "Community Iftar", desc: "Feeds 20 people at a local mosque gathering.", icon: Users },
    { amount: "£500", label: "Legacy Fund", desc: "Major contribution to the distribution network.", icon: ShieldCheck },
];

const LOCATIONS = [
    "Lagos", "Kano", "Kaduna",
    "Maiduguri", "Ibadan", "Zaria"
];

const FAQS = [
    { q: "Is this Zakat eligible?", a: "Yes, this campaign is fully Zakat eligible. We ensure food reaches those who qualify for Zakat distribution." },
    { q: "How do I know the food is delivered?", a: "We value radical transparency. We post updates and photos from distribution centers in Nigeria every Friday during Ramadan." },
    { q: "Is the payment secure?", a: "We use Square for all transactions, ensuring bank-level encryption and security for your donation." },
];

export function RamadanFeedingPage() {
    usePageTitle('Ramadan Feeding Program');
    const [activeFaq, setActiveFaq] = useState<number | null>(null);
    const [copied, setCopied] = useState(false);

    const handleShare = () => {
        navigator.clipboard.writeText(window.location.href);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <main id="main-content" className="min-h-screen pt-32 md:pt-40 pb-24 bg-stone-50">

            {/* 1. HERO SECTION */}
            <Section className="bg-stone-50">
                <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
                    <Reveal>
                        <div className="inline-flex items-center space-x-2 text-teal-800 mb-6 border border-teal-200 rounded-full px-4 py-1.5 bg-teal-50">
                            <Moon size={14} className="fill-teal-600 text-teal-600" />
                            <span className="text-xs font-bold tracking-[0.2em] uppercase">Ramadan 2025</span>
                        </div>

                        <h1 className="text-5xl md:text-6xl lg:text-7xl font-light font-serif text-teal-900 leading-[1.1] mb-8 tracking-tight">
                            Honor a Legacy.<br />
                            <span className="italic text-stone-400">Feed the Faithful.</span>
                        </h1>

                        <p className="text-lg md:text-xl text-stone-600 mb-10 leading-relaxed font-light border-l-2 border-teal-500 pl-6">
                            In loving memory of <strong>Abdul Latif Ayodele</strong>. Join us in providing thousands of hot meals to families across Nigeria this Ramadan. A continuous charity that transcends life.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4">
                            <Button href="#donate" variant="primary" className="!px-8 !py-4 text-lg">
                                Give Sadaqah Jariyah <ArrowRight size={18} className="ml-2" />
                            </Button>
                            <Button variant="outline" onClick={handleShare} className="!px-8 !py-4 text-lg !border-stone-300">
                                <Share2 size={18} className="mr-2" /> {copied ? "Link Copied" : "Share Campaign"}
                            </Button>
                        </div>
                    </Reveal>

                    {/* Hero Image/Abstract Visual */}
                    <Reveal delay={200} className="relative h-[500px] rounded-2xl overflow-hidden shadow-2xl">
                        <img
                            src="/images/impact/food-distribution.jpg"
                            alt="Ramadan Distribution"
                            className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-teal-900/80 to-transparent"></div>
                        <div className="absolute bottom-0 left-0 p-8 text-white">
                            <div className="text-3xl font-serif mb-2">£30,000</div>
                            <div className="text-xs uppercase tracking-widest opacity-80 mb-4">Raised of £50,000 Goal</div>
                            <div className="h-2 w-full bg-white/20 rounded-full overflow-hidden">
                                <div className="h-full bg-teal-400 w-[60%]"></div>
                            </div>
                        </div>
                    </Reveal>
                </div>
            </Section>

            {/* 2. STATS BAR */}
            <Section className="py-12 bg-white border-y border-stone-100">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-x divide-stone-100">
                    {[
                        { val: "2,500+", label: "Meals Served" },
                        { val: "9", label: "Cities Reached" },
                        { val: "100%", label: "Donation Policy" },
                        { val: "24/7", label: "Team Support" }
                    ].map((stat, idx) => (
                        <Reveal key={idx} delay={idx * 50}>
                            <div className="px-4">
                                <div className="text-3xl font-serif text-teal-900 mb-1">{stat.val}</div>
                                <div className="text-xs uppercase tracking-widest text-stone-500">{stat.label}</div>
                            </div>
                        </Reveal>
                    ))}
                </div>
            </Section>

            {/* 3. MISSION SECTION */}
            <Section className="bg-stone-50 py-24">
                <div className="grid md:grid-cols-12 gap-12 items-start max-w-6xl mx-auto">
                    <div className="md:col-span-12 lg:col-span-4">
                        <Reveal>
                            <h2 className="text-3xl md:text-4xl font-serif text-stone-900 mb-6">Why This Matters</h2>
                            <div className="h-1 w-20 bg-teal-600 mb-6"></div>
                            <p className="text-stone-600 leading-relaxed mb-6">
                                Hunger doesn't pause for Ramadan. In fact, for many families in Nigeria, the anxiety of an empty table weighs heaviest when the sun sets.
                            </p>
                            <p className="text-stone-600 leading-relaxed">
                                We established this fund to turn that anxiety into relief. Partnering with trusted community leaders in <span className="text-teal-800 font-semibold">Lagos, Kano, and Maiduguri</span>, we ensure your donation transforms directly into relief.
                            </p>
                        </Reveal>
                    </div>

                    <div className="md:col-span-12 lg:col-span-8 grid sm:grid-cols-2 gap-6">
                        <Reveal delay={100}>
                            <div className="bg-white p-8 rounded-xl shadow-sm border border-stone-100 h-full">
                                <Sun className="text-teal-600 mb-4" size={32} />
                                <h3 className="font-serif text-xl text-stone-900 mb-3">The Spiritual Reward</h3>
                                <p className="text-sm text-stone-600 leading-relaxed">
                                    The Prophet (saw) said: "Whoever feeds a fasting person will have a reward like his, without that detracting from the reward of the fasting person in the slightest."
                                </p>
                            </div>
                        </Reveal>
                        <Reveal delay={200}>
                            <div className="bg-teal-900 p-8 rounded-xl text-stone-100 h-full">
                                <Heart className="text-teal-400 mb-4" size={32} />
                                <h3 className="font-serif text-xl text-white mb-3">The Legacy</h3>
                                <p className="text-sm text-teal-100/80 leading-relaxed">
                                    This is Sadaqah Jariyah for Abdul Latif. Every grain of rice served is a prayer for his peace, and a testament to the life he lived.
                                </p>
                            </div>
                        </Reveal>
                    </div>
                </div>
            </Section>

            {/* 4. DONATION TIERS */}
            <Section id="donate" className="bg-white py-24 border-y border-stone-100">
                <Reveal className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-serif text-stone-900 mb-6">Choose Your Impact</h2>
                    <p className="text-lg text-stone-600 max-w-2xl mx-auto mb-8">
                        Select a donation tier below. 100% of your contribution goes directly to food purchasing and distribution.
                    </p>
                    <div className="inline-flex items-center gap-3 px-6 py-2 bg-teal-50 text-teal-800 rounded-full border border-teal-100">
                        <RefreshCw size={16} />
                        <span className="text-sm font-semibold">Consider a recurring donation to multiply impact</span>
                    </div>
                </Reveal>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto px-6">
                    {IMPACT_TIERS.map((tier, idx) => (
                        <Reveal key={idx} delay={idx * 100} className="h-full">
                            <a
                                href="#" // Placeholder link
                                className="group block h-full bg-white p-8 rounded-xl shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-stone-200 hover:border-teal-500 relative overflow-hidden flex flex-col"
                            >
                                <div className="w-12 h-12 bg-teal-50 text-teal-800 rounded-lg flex items-center justify-center mb-6 group-hover:bg-teal-900 group-hover:text-white transition-colors">
                                    <tier.icon size={24} strokeWidth={1.5} />
                                </div>
                                <h3 className="text-3xl font-serif text-stone-900 mb-2">{tier.amount}</h3>
                                <div className="text-xs font-bold uppercase tracking-widest text-teal-600 mb-4">{tier.label}</div>
                                <p className="text-sm text-stone-500 mb-8 leading-relaxed flex-grow">{tier.desc}</p>

                                <div className="flex items-center text-teal-800 font-medium group-hover:translate-x-2 transition-transform mt-auto">
                                    Donate Now <ArrowRight size={16} className="ml-2" />
                                </div>
                            </a>
                        </Reveal>
                    ))}
                </div>

                <Reveal className="mt-16 text-center">
                    <div className="flex justify-center items-center gap-2 text-stone-400 text-sm">
                        <ShieldCheck size={16} />
                        <span>Secure payment processing via Square. Instant tax receipt.</span>
                    </div>
                </Reveal>
            </Section>

            <TrustStrip variant="light" />

            {/* 5. LOCATIONS & FAQ */}
            <Section className="bg-stone-50 py-24">
                <div className="max-w-4xl mx-auto">
                    <Reveal className="mb-20 text-center">
                        <h3 className="font-serif text-2xl text-stone-900 mb-8">Operating In</h3>
                        <div className="flex flex-wrap justify-center gap-3">
                            {LOCATIONS.map((loc, i) => (
                                <span key={i} className="px-4 py-2 bg-white border border-stone-200 rounded-full text-sm text-stone-600 flex items-center gap-2">
                                    <MapPin size={14} className="text-teal-600" /> {loc}
                                </span>
                            ))}
                        </div>
                    </Reveal>

                    <Reveal>
                        <h2 className="font-serif text-3xl text-stone-900 mb-10 text-center">Common Questions</h2>
                        <div className="space-y-4">
                            {FAQS.map((faq, idx) => (
                                <div key={idx} className="bg-white border border-stone-200 rounded-lg overflow-hidden">
                                    <button
                                        onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
                                        className="w-full flex items-center justify-between p-6 text-left hover:bg-stone-50 transition-colors"
                                    >
                                        <span className="font-medium text-stone-900">{faq.q}</span>
                                        <ChevronDown size={20} className={`text-stone-400 transition-transform ${activeFaq === idx ? 'rotate-180' : ''}`} />
                                    </button>
                                    <div className={`overflow-hidden transition-all duration-300 ${activeFaq === idx ? 'max-h-40' : 'max-h-0'}`}>
                                        <div className="p-6 pt-0 text-stone-600 text-sm leading-relaxed border-t border-stone-100 mt-2">
                                            {faq.a}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </Reveal>
                </div>
            </Section>
        </main>
    );
}

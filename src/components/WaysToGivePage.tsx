import { Heart, RefreshCw, Gift, PiggyBank, ArrowRight, Check } from 'lucide-react';
import { Reveal, Section, Button } from './shared';
import { TrustStrip } from './TrustStrip';

interface WaysToGivePageProps {
  navigateTo: (view: string) => void;
}

export function WaysToGivePage({ navigateTo }: WaysToGivePageProps) {
  return (
    <main id="main-content" className="min-h-screen pt-32 md:pt-40 pb-24">
      <Section className="bg-white">
        <Reveal className="text-center mb-20">
          <h1 className="text-4xl md:text-6xl font-light text-stone-900 mb-6 tracking-tight">
            Ways to Give
          </h1>
          <p className="text-xl text-stone-500 max-w-3xl mx-auto leading-relaxed">
            Your generosity transforms lives. Choose the giving method that works best for you.
          </p>
        </Reveal>

        <div className="grid md:grid-cols-2 gap-8 mb-24 max-w-5xl mx-auto">
          <Reveal delay={100}>
            <div className="bg-teal-900 text-white p-10 rounded-xl relative overflow-hidden group hover:shadow-2xl transition-all duration-300">
              <div className="absolute top-0 right-0 w-40 h-40 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2"></div>
              <div className="relative z-10">
                <div className="w-14 h-14 rounded-full bg-white/10 flex items-center justify-center mb-6">
                  <Heart size={24} strokeWidth={1.5} />
                </div>
                <h2 className="text-3xl font-serif mb-4">One-Time Gift</h2>
                <p className="text-teal-100 leading-relaxed mb-8">
                  Make an immediate impact with a single contribution. Perfect for supporting specific campaigns
                  like our Ramadan food distribution.
                </p>
                <ul className="space-y-3 mb-8">
                  {[
                    'Choose your amount',
                    'Support specific programs',
                    'Instant tax receipt',
                    '100% goes to programs'
                  ].map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-3 text-teal-50">
                      <Check size={16} className="text-teal-300 shrink-0" />
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button
                  variant="secondary"
                  className="w-full !bg-white !text-teal-900"
                  onClick={() => navigateTo('ramadan')}
                >
                  Give One-Time <ArrowRight size={16} className="ml-2" />
                </Button>
              </div>
            </div>
          </Reveal>

          <Reveal delay={200}>
            <div className="bg-stone-50 border-2 border-teal-900 p-10 rounded-xl relative overflow-hidden group hover:shadow-2xl transition-all duration-300">
              <div className="absolute top-4 right-4">
                <span className="inline-block px-3 py-1 bg-teal-900 text-white rounded-full text-xs font-bold">
                  MOST IMPACT
                </span>
              </div>
              <div className="w-14 h-14 rounded-full bg-teal-50 text-teal-900 flex items-center justify-center mb-6">
                <RefreshCw size={24} strokeWidth={1.5} />
              </div>
              <h2 className="text-3xl font-serif text-stone-900 mb-4">Monthly Giving</h2>
              <p className="text-stone-600 leading-relaxed mb-8">
                Become a sustaining partner. Monthly donations help us plan long-term programs and provide
                predictable support year-round.
              </p>
              <ul className="space-y-3 mb-8">
                {[
                  'Automatic monthly payments',
                  'Cancel or adjust anytime',
                  'Exclusive impact updates',
                  'Maximum sustained impact'
                ].map((feature, idx) => (
                  <li key={idx} className="flex items-center gap-3 text-stone-700">
                    <Check size={16} className="text-teal-900 shrink-0" />
                    <span className="text-sm">{feature}</span>
                  </li>
                ))}
              </ul>
              <Button
                variant="primary"
                className="w-full"
                onClick={() => navigateTo('ramadan')}
              >
                Become a Sustainer <ArrowRight size={16} className="ml-2" />
              </Button>
            </div>
          </Reveal>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          <Reveal delay={300}>
            <div className="bg-white border border-stone-200 p-8 rounded-lg hover:border-teal-900 transition-colors">
              <div className="w-12 h-12 rounded-full bg-stone-50 text-stone-900 flex items-center justify-center mb-6">
                <Gift size={20} strokeWidth={1.5} />
              </div>
              <h3 className="text-2xl font-serif text-stone-900 mb-3">Legacy Giving</h3>
              <p className="text-stone-600 leading-relaxed mb-6">
                Include The Latif Foundation in your estate planning. Leave a lasting legacy that continues
                Abdul Latif's mission for generations.
              </p>
              <Button variant="ghost" className="!text-teal-900 !px-0">
                Learn About Bequests <ArrowRight size={16} className="ml-2" />
              </Button>
            </div>
          </Reveal>

          <Reveal delay={400}>
            <div className="bg-white border border-stone-200 p-8 rounded-lg hover:border-teal-900 transition-colors">
              <div className="w-12 h-12 rounded-full bg-stone-50 text-stone-900 flex items-center justify-center mb-6">
                <PiggyBank size={20} strokeWidth={1.5} />
              </div>
              <h3 className="text-2xl font-serif text-stone-900 mb-3">Zakat & Sadaqah</h3>
              <p className="text-stone-600 leading-relaxed mb-6">
                All our programs are Zakat eligible. Your obligatory and voluntary giving directly supports
                those who qualify under Islamic law.
              </p>
              <Button variant="ghost" className="!text-teal-900 !px-0">
                Calculate Your Zakat <ArrowRight size={16} className="ml-2" />
              </Button>
            </div>
          </Reveal>
        </div>
      </Section>

      <Section className="bg-stone-50 py-20">
        <Reveal>
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-light text-stone-900 mb-8 tracking-tight text-center">
              Your Giving Questions Answered
            </h2>
            <div className="space-y-6">
              {[
                {
                  q: 'Can I choose which program my donation supports?',
                  a: 'Yes. When you donate, you can designate your gift for specific programs like Ramadan food distribution, education scholarships, or water projects. Alternatively, unrestricted gifts allow us to direct funds where the need is greatest.'
                },
                {
                  q: 'How do I set up recurring donations?',
                  a: 'When you make a donation through Square, select the "Make this a monthly donation" option. You can adjust or cancel your recurring gift at any time by contacting us at info@latiffoundation.org.'
                },
                {
                  q: 'Is my donation tax-deductible?',
                  a: 'Yes, if you pay taxes in a jurisdiction that recognizes charitable deductions. You will receive an instant receipt for your records. Please consult your tax advisor for specific guidance.'
                },
                {
                  q: 'Does 100% of my donation go to programs?',
                  a: 'Yes. We have a 100% donation policy. All contributions go directly to program costs. Administrative expenses are covered separately through dedicated operational funding.'
                }
              ].map((faq, idx) => (
                <Reveal key={idx} delay={idx * 100}>
                  <div className="bg-white p-6 rounded-lg border border-stone-200">
                    <h3 className="font-semibold text-stone-900 mb-3">{faq.q}</h3>
                    <p className="text-sm text-stone-600 leading-relaxed">{faq.a}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </Reveal>
      </Section>

      <TrustStrip variant="light" />
    </main>
  );
}

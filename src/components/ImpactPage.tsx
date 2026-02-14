import { ArrowRight, Download, Users, Heart, MapPin, TrendingUp } from 'lucide-react';
import { Reveal, Section, Button } from './shared';
import { TrustStrip } from './TrustStrip';

export function ImpactPage() {
  return (
    <main id="main-content" className="min-h-screen pt-32 md:pt-40 pb-24">
      <Section className="bg-white">
        <Reveal className="text-center mb-20">
          <h1 className="text-4xl md:text-6xl font-light text-stone-900 mb-6 tracking-tight">
            Our Impact
          </h1>
          <p className="text-xl text-stone-500 max-w-3xl mx-auto leading-relaxed">
            Every contribution creates lasting change. Here's how your support transforms lives in Abdul Latif's name.
          </p>
        </Reveal>

        <div className="grid md:grid-cols-4 gap-8 mb-24">
          {[
            { number: '2,500+', label: 'Meals Served', icon: Heart, period: 'Ramadan 2025' },
            { number: '850+', label: 'Families Supported', icon: Users, period: 'This Year' },
            { number: '9', label: 'Nigerian Cities', icon: MapPin, period: 'Active Locations' },
            { number: '100%', label: 'Goes to Programs', icon: TrendingUp, period: 'Zero Admin Fees' }
          ].map((stat, idx) => (
            <Reveal key={idx} delay={idx * 100}>
              <div className="text-center p-8 bg-stone-50 rounded-lg border border-stone-100">
                <div className="w-12 h-12 rounded-full bg-teal-900 text-white flex items-center justify-center mx-auto mb-4">
                  <stat.icon size={20} strokeWidth={1.5} />
                </div>
                <div className="text-4xl font-serif text-teal-900 mb-2">{stat.number}</div>
                <div className="text-sm font-semibold text-stone-900 mb-1">{stat.label}</div>
                <div className="text-xs text-stone-500">{stat.period}</div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="border-t border-stone-200 pt-20">
            <div className="grid lg:grid-cols-2 gap-16 items-start">
              <div>
                <h2 className="text-3xl font-serif text-stone-900 mb-6">Ramadan 2025 Campaign</h2>
                <p className="text-stone-600 leading-loose mb-6">
                  Our flagship initiative this Ramadan reached <strong>2,500+ individuals</strong> across 9 Nigerian cities
                  including Lagos, Kano, Kaduna, and Maiduguri. Through partnerships with local mosques and community
                  leaders, we ensured hot meals reached those who needed them most during Iftar.
                </p>
                <p className="text-stone-600 leading-loose mb-6">
                  Each meal included rice, protein, vegetables, and dates. We prioritized vulnerable households,
                  orphans, widows, and displaced families affected by regional challenges.
                </p>
                <Button variant="ghost" className="!text-teal-900 !px-0">
                  View Full Campaign Report <ArrowRight size={16} className="ml-2" />
                </Button>
              </div>
              <div className="bg-stone-100 p-8 rounded-lg">
                <h3 className="text-lg font-semibold text-stone-900 mb-4">Campaign Breakdown</h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center pb-3 border-b border-stone-200">
                    <span className="text-stone-600">Food & Ingredients</span>
                    <span className="font-semibold text-stone-900">£18,000</span>
                  </div>
                  <div className="flex justify-between items-center pb-3 border-b border-stone-200">
                    <span className="text-stone-600">Distribution & Logistics</span>
                    <span className="font-semibold text-stone-900">£8,500</span>
                  </div>
                  <div className="flex justify-between items-center pb-3 border-b border-stone-200">
                    <span className="text-stone-600">Local Partner Support</span>
                    <span className="font-semibold text-stone-900">£3,500</span>
                  </div>
                  <div className="flex justify-between items-center pt-2">
                    <span className="font-semibold text-stone-900">Total Raised</span>
                    <span className="text-2xl font-serif text-teal-900">£30,000</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </Section>

      <Section className="bg-stone-50 py-20">
        <Reveal className="mb-16">
          <h2 className="text-3xl md:text-4xl font-light text-stone-900 mb-4 tracking-tight text-center">
            Stories from the Field
          </h2>
          <p className="text-stone-500 text-center max-w-2xl mx-auto">
            Real impact, real people. These stories represent the thousands touched by your generosity.
          </p>
        </Reveal>

        <div className="grid md:grid-cols-2 gap-12">
          <Reveal delay={100}>
            <div className="bg-white p-8 rounded-lg border border-stone-200">
              <div className="mb-6">
                <span className="inline-block px-3 py-1 bg-teal-50 text-teal-800 rounded-full text-xs font-bold mb-4">
                  LAGOS, NIGERIA
                </span>
                <h3 className="text-2xl font-serif text-stone-900 mb-3">
                  A Mother's Relief
                </h3>
              </div>
              <p className="text-stone-600 leading-loose mb-4">
                "As a widow caring for four children, the burden of providing Iftar felt impossible. When the
                foundation delivered meals to our neighborhood mosque, I saw my children's faces light up.
                This is more than food—it's dignity and hope."
              </p>
              <p className="text-sm text-stone-500 italic">— Aisha M., Ikeja District</p>
            </div>
          </Reveal>

          <Reveal delay={200}>
            <div className="bg-white p-8 rounded-lg border border-stone-200">
              <div className="mb-6">
                <span className="inline-block px-3 py-1 bg-teal-50 text-teal-800 rounded-full text-xs font-bold mb-4">
                  KANO, NIGERIA
                </span>
                <h3 className="text-2xl font-serif text-stone-900 mb-3">
                  Community Unity
                </h3>
              </div>
              <p className="text-stone-600 leading-loose mb-4">
                "The Latif Foundation brought our community together. We gathered each evening for Iftar,
                sharing meals and prayers. They didn't just feed our bodies—they nourished our community spirit.
                May Allah reward all involved."
              </p>
              <p className="text-sm text-stone-500 italic">— Imam Ibrahim K., Sabon Gari</p>
            </div>
          </Reveal>
        </div>
      </Section>

      <Section className="bg-white py-20">
        <Reveal className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-light text-stone-900 mb-6 tracking-tight">
            Transparency & Accountability
          </h2>
          <p className="text-stone-500 max-w-2xl mx-auto">
            We honor Abdul Latif's integrity by operating with complete transparency. Every penny is tracked,
            every decision documented.
          </p>
        </Reveal>

        <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          <Reveal delay={100}>
            <div className="text-center p-6 border border-stone-200 rounded-lg hover:border-teal-900 transition-colors group cursor-pointer">
              <div className="w-16 h-16 rounded-full bg-stone-50 group-hover:bg-teal-50 flex items-center justify-center mx-auto mb-4 transition-colors">
                <Download size={24} className="text-stone-500 group-hover:text-teal-900 transition-colors" strokeWidth={1.5} />
              </div>
              <h3 className="font-semibold text-stone-900 mb-2">2025 Financial Report</h3>
              <p className="text-xs text-stone-500 mb-4">Complete breakdown of income & expenses</p>
              <span className="text-xs text-teal-900 font-bold uppercase tracking-widest">Download PDF</span>
            </div>
          </Reveal>

          <Reveal delay={200}>
            <div className="text-center p-6 border border-stone-200 rounded-lg hover:border-teal-900 transition-colors group cursor-pointer">
              <div className="w-16 h-16 rounded-full bg-stone-50 group-hover:bg-teal-50 flex items-center justify-center mx-auto mb-4 transition-colors">
                <Download size={24} className="text-stone-500 group-hover:text-teal-900 transition-colors" strokeWidth={1.5} />
              </div>
              <h3 className="font-semibold text-stone-900 mb-2">Ramadan Impact Report</h3>
              <p className="text-xs text-stone-500 mb-4">Photos, metrics & beneficiary testimonials</p>
              <span className="text-xs text-teal-900 font-bold uppercase tracking-widest">Download PDF</span>
            </div>
          </Reveal>

          <Reveal delay={300}>
            <div className="text-center p-6 border border-stone-200 rounded-lg hover:border-teal-900 transition-colors group cursor-pointer">
              <div className="w-16 h-16 rounded-full bg-stone-50 group-hover:bg-teal-50 flex items-center justify-center mx-auto mb-4 transition-colors">
                <Download size={24} className="text-stone-500 group-hover:text-teal-900 transition-colors" strokeWidth={1.5} />
              </div>
              <h3 className="font-semibold text-stone-900 mb-2">Governance Documents</h3>
              <p className="text-xs text-stone-500 mb-4">Registration, policies & bylaws</p>
              <span className="text-xs text-teal-900 font-bold uppercase tracking-widest">Download PDF</span>
            </div>
          </Reveal>
        </div>
      </Section>

      <TrustStrip variant="light" />
    </main>
  );
}

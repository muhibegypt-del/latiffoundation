import { Reveal, Section, StainedGlassOverlay, ZelligeSeparator, Button } from './shared';
import { BlurImage } from './BlurImage';
import { Heart, Shield, Users, ArrowRight } from 'lucide-react';
import { View } from '../hooks/useNavigation';
import { usePageTitle } from '../hooks/usePageTitle';

interface AboutPageProps {
  navigateTo: (page: View) => void;
}

export const AboutPage = ({ navigateTo }: AboutPageProps) => {
  usePageTitle('About Us');

  return (
    <main id="main-content" className="min-h-screen pt-32 md:pt-40 pb-24 relative overflow-hidden">
      <StainedGlassOverlay className="opacity-30" />

      {/* 1. Mission / The Guide */}
      <Section className="relative z-10 mb-24">
        <div className="max-w-4xl mx-auto text-center">
          <Reveal stagger={100}>
            <span className="inline-block px-3 py-1 mb-6 text-xs font-bold tracking-[0.25em] uppercase text-teal-800 bg-teal-50 rounded-full border border-teal-100">
              Our Mission
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-light text-stone-900 mb-8 leading-[1.1] tracking-tight">
              Bridging the gap between <span className="font-serif italic text-teal-800">generosity</span> and genuine impact.
            </h1>
            <p className="text-xl text-stone-600 font-light leading-relaxed mb-10 max-w-2xl mx-auto">
              We empower communities across West Africa by delivering education, food security, and sustainable development with complete integrity.
            </p>
          </Reveal>
        </div>
      </Section>

      {/* 2. The Origin Story */}
      <Section className="relative z-10 mb-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <Reveal delay={200}>
            <div className="relative group">
              <div className="absolute inset-0 bg-teal-900/5 rounded-2xl transform rotate-3 transition-transform duration-700 group-hover:rotate-6"></div>
              <BlurImage
                src="/gemini_generated_image_s4c484s4c484s4c4_(1).png"
                alt="Abdul Latif Ayodele"
                className="relative rounded-2xl shadow-2xl shadow-stone-200"
                imgClassName="w-full h-auto object-cover aspect-[4/5]"
              />
            </div>
          </Reveal>

          <Reveal stagger={150}>
            <h2 className="text-[10px] font-bold tracking-[0.25em] uppercase text-stone-400 mb-6 flex items-center gap-4">
              The Origin
              <span className="h-px w-8 bg-stone-200"></span>
            </h2>
            <h3 className="text-3xl md:text-4xl font-serif text-teal-900 mb-8 leading-tight">
              Honoring a life of service.
            </h3>
            <div className="space-y-6 text-lg text-stone-600 font-light leading-relaxed">
              <p>
                Our foundation was born from the legacy of <strong>Abdul Latif Ayodele</strong> (1989–2025), a pure-hearted soul who believed in lifting others as he climbed.
              </p>
              <p>
                He taught us that true wealth is not what you keep, but what you give. Although he has passed, his vision for a world where dignity and opportunity are accessible to all lives on through us.
              </p>
              <p>
                This is not just a charity; it is an ongoing <em>Sadaqah Jariyah</em>—a continuous charity dedicated to finishing the good work he started.
              </p>
            </div>
          </Reveal>
        </div>
      </Section>

      <ZelligeSeparator className="mb-24 opacity-50" />

      {/* 3. Leadership & Governance */}
      <Section className="relative z-10 mb-24 bg-stone-50/50 py-20 rounded-3xl border border-stone-100">
        <Reveal stagger={150}>
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-sm font-bold tracking-widest uppercase text-teal-800 mb-4">Leadership</h2>
            <h3 className="text-3xl md:text-4xl font-light text-stone-900 mb-8">
              Guided by Integrity
            </h3>
            <p className="text-lg text-stone-600 leading-relaxed mb-10">
              The Latif Foundation is led by <strong>Shaykh Mustafa Briggs</strong> and a dedicated board of trustees. We are committed to upholding the highest standards of Islamic ethics and transparency, ensuring that every decision is made with the weight of responsibility (Amanah) in mind.
            </p>
          </div>
        </Reveal>
      </Section>

      {/* 4. Values / The Guide's Plan */}
      <Section className="relative z-10">
        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              icon: Shield,
              title: "100% Donation Policy",
              desc: "Every single penny you donate goes directly to the cause. Our administrative costs are covered privately by trustees."
            },
            {
              icon: Heart,
              title: "Dignity First",
              desc: "We don't just give handouts; we build partnerships. Our beneficiaries are treated with the respect and honor they deserve."
            },
            {
              icon: Users,
              title: "Sustainable Impact",
              desc: "From water wells to education, we focus on projects that provide long-term benefits, not just short-term relief."
            }
          ].map((val, idx) => (
            <Reveal key={idx} delay={idx * 100}>
              <div className="bg-white p-8 rounded-xl shadow-sm border border-stone-100 hover:shadow-md transition-all duration-300 h-full">
                <div className="w-12 h-12 bg-teal-50 rounded-full flex items-center justify-center text-teal-800 mb-6">
                  <val.icon size={24} strokeWidth={1.5} />
                </div>
                <h4 className="text-xl font-serif text-stone-900 mb-4">{val.title}</h4>
                <p className="text-stone-500 leading-relaxed text-sm">
                  {val.desc}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={400}>
          <div className="mt-16 text-center">
            <Button
              variant="primary"
              onClick={() => navigateTo('impact')}
              className="inline-flex items-center gap-2"
            >
              See Our Impact <ArrowRight size={16} />
            </Button>
          </div>
        </Reveal>
      </Section>

    </main>
  );
};

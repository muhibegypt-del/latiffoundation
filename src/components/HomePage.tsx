import { ArrowRight, Heart, ArrowUpRight, BookOpen, Droplets, Users, Share2 } from 'lucide-react';
import { Reveal, Section, Button, StainedGlassOverlay } from './shared';
import { BlurImage } from './BlurImage';
import { TrustStrip } from './TrustStrip';

interface HomePageProps {
  navigateTo: (view: string) => void;
}

export const HomePage = ({ navigateTo }: HomePageProps) => (
  <>
    <section id="main-content" className="relative min-h-screen flex items-center pt-32 md:pt-20 overflow-hidden">
      <StainedGlassOverlay />
      <Section className="relative z-10 flex flex-col justify-center h-full">
        <Reveal stagger={150}>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-light tracking-tighter leading-[1.05] text-stone-900 mb-12 max-w-5xl">
            Honoring a life of <span className="font-serif text-teal-800/90">sincerity,</span> dignity, and <span className="font-serif text-teal-800/90">compassion.</span>
          </h1>
          <div className="flex flex-col md:flex-row gap-8 md:gap-16 md:items-start max-w-3xl border-l border-teal-900/20 pl-8 md:pl-0 md:border-l-0">
            <div className="w-px h-16 bg-gradient-to-b from-teal-900/40 to-transparent mt-2 shrink-0 hidden md:block"></div>
            <p className="text-lg md:text-xl text-stone-500 leading-relaxed font-light">
              The Latif Foundation acts as a steward of Abdul Latif Ayodele, a continuous offering to the world, dedicated to his name so that light may reach him in the afterlife.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-6 mt-16 ml-0 md:ml-[17px]">
            <Button variant="primary" onClick={() => navigateTo('about')}>
              Our Mission
            </Button>
            <Button variant="ghost" className="group !px-0 !justify-start hover:bg-transparent" onClick={() => {
              const el = document.getElementById('legacy');
              if(el) el.scrollIntoView({ behavior: 'smooth' });
            }}>
              Read His Story <ArrowRight size={16} className="ml-3 transition-transform duration-500 group-hover:translate-x-2 text-teal-900" />
            </Button>
          </div>
        </Reveal>
      </Section>
    </section>

    <Section className="bg-white py-24">
      <Reveal className="text-center mb-16" stagger={100}>
        <h2 className="text-4xl md:text-5xl font-light text-stone-900 mb-4 tracking-tight">Three Ways to Make an Impact</h2>
        <p className="text-stone-500 max-w-2xl mx-auto">Join us in honoring Abdul Latif's legacy through action</p>
      </Reveal>

      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        <Reveal delay={100}>
          <div className="group text-center p-8 bg-stone-50 hover:bg-teal-50 transition-all duration-300 rounded-lg">
            <div className="w-16 h-16 rounded-full bg-teal-900 text-white flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
              <Heart size={28} strokeWidth={1.5} />
            </div>
            <h3 className="text-2xl font-serif text-stone-900 mb-3">Donate</h3>
            <p className="text-stone-600 leading-relaxed mb-6 text-sm">
              Support our programs with a one-time or recurring contribution. Every amount makes a difference.
            </p>
            <Button
              variant="ghost"
              className="!text-teal-900 !px-0 group-hover:gap-3 transition-all"
              onClick={() => navigateTo('ramadan')}
            >
              Give Now <ArrowRight size={16} className="ml-2" />
            </Button>
          </div>
        </Reveal>

        <Reveal delay={200}>
          <div className="group text-center p-8 bg-stone-50 hover:bg-teal-50 transition-all duration-300 rounded-lg">
            <div className="w-16 h-16 rounded-full bg-teal-900 text-white flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
              <Users size={28} strokeWidth={1.5} />
            </div>
            <h3 className="text-2xl font-serif text-stone-900 mb-3">Volunteer</h3>
            <p className="text-stone-600 leading-relaxed mb-6 text-sm">
              Share your time, skills, or expertise. Help us distribute aid, mentor youth, or support programs.
            </p>
            <Button
              variant="ghost"
              className="!text-teal-900 !px-0 group-hover:gap-3 transition-all"
              onClick={() => {
                const el = document.getElementById('contact');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              Get Involved <ArrowRight size={16} className="ml-2" />
            </Button>
          </div>
        </Reveal>

        <Reveal delay={300}>
          <div className="group text-center p-8 bg-stone-50 hover:bg-teal-50 transition-all duration-300 rounded-lg">
            <div className="w-16 h-16 rounded-full bg-teal-900 text-white flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
              <Share2 size={28} strokeWidth={1.5} />
            </div>
            <h3 className="text-2xl font-serif text-stone-900 mb-3">Spread the Word</h3>
            <p className="text-stone-600 leading-relaxed mb-6 text-sm">
              Share our mission with your network. Help us reach more people who can benefit or contribute.
            </p>
            <Button
              variant="ghost"
              className="!text-teal-900 !px-0 group-hover:gap-3 transition-all"
              onClick={() => {
                if (navigator.share) {
                  navigator.share({
                    title: 'The Latif Foundation',
                    text: 'Join me in supporting The Latif Foundation',
                    url: window.location.href
                  });
                }
              }}
            >
              Share Mission <ArrowRight size={16} className="ml-2" />
            </Button>
          </div>
        </Reveal>
      </div>
    </Section>

    <TrustStrip />

    <Section id="projects" className="bg-stone-50/50">
      <Reveal className="mb-16" stagger={100}>
        <div className="border-b border-stone-200 pb-8">
          <h2 className="text-4xl md:text-5xl font-light text-stone-900 mb-4 tracking-tight">Ongoing Initiatives</h2>
          <p className="text-stone-500 max-w-md">Sustainable projects designed to create lasting change.</p>
        </div>
      </Reveal>

      <div className="grid md:grid-cols-3 gap-8">
        {[
          {
            title: "1000 Families Ramadan Campaign",
            category: "Ramadan Appeal",
            desc: "Donate toward our 1000 family campaign to provide essential sustenance and support during the holy month.",
            icon: Heart,
            status: "active",
            action: () => navigateTo('ramadan')
          },
          {
            title: "The Ayodele Scholarship",
            category: "Education",
            desc: "Expanding our scholarship program to support students in Kenya. Coming Soon.",
            icon: BookOpen,
            status: "coming_soon",
            action: null
          },
          {
            title: "Clean Water Initiative",
            category: "Kenya Infrastructure",
            desc: "Building sustainable water wells to provide clean drinking water to rural communities. Coming Soon.",
            icon: Droplets,
            status: "coming_soon",
            action: null
          }
        ].map((project, idx) => (
          <Reveal key={idx} delay={idx * 150}>
            <div
              onClick={project.action || undefined}
              className={`group block h-full bg-white p-8 transition-all duration-500 ease-out relative overflow-hidden border border-transparent ${
              project.status === 'active'
                ? 'hover:shadow-2xl hover:shadow-teal-900/5 cursor-pointer hover:border-teal-900/10'
                : 'opacity-80'
            }`}>
              {project.status === 'active' && (
                <div className="absolute top-8 right-8 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <ArrowUpRight size={20} className="text-teal-900" />
                </div>
              )}

              <div className={`w-12 h-12 rounded-full flex items-center justify-center mb-8 transition-colors duration-500 ${
                project.status === 'active'
                  ? 'bg-stone-50 text-teal-900 group-hover:bg-teal-950 group-hover:text-stone-50'
                  : 'bg-stone-100 text-stone-400'
              }`}>
                <project.icon size={20} strokeWidth={1.5} />
              </div>

              <div className="flex justify-between items-start mb-4">
                <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-stone-400 block">{project.category}</span>
                {project.status === 'coming_soon' && (
                  <span className="text-[9px] font-bold tracking-widest uppercase text-stone-500 bg-stone-100 px-2 py-1 rounded-sm">Coming Soon</span>
                )}
              </div>

              <h3 className={`text-2xl font-serif mb-4 transition-colors ${
                project.status === 'active' ? 'text-stone-900 group-hover:text-teal-800' : 'text-stone-400'
              }`}>
                {project.title}
              </h3>
              <p className="text-stone-500 leading-relaxed text-sm">
                {project.desc}
              </p>

              {project.status === 'active' && (
                  <div className="mt-8 pt-6 border-t border-stone-100 flex items-center text-teal-900 font-medium text-xs tracking-widest uppercase opacity-0 group-hover:opacity-100 transition-all transform translate-y-2 group-hover:translate-y-0">
                    View Campaign <ArrowRight size={14} className="ml-2" />
                  </div>
              )}
            </div>
          </Reveal>
        ))}
      </div>
    </Section>

    {/* --- IMPROVED IN MEMORIAM SECTION --- */}
    <Section id="legacy" className="bg-white text-stone-900 overflow-hidden relative py-32 lg:py-40">
      {/* Background: Dot Grid Texture */}
      <div className="absolute inset-0 opacity-[0.05]"
           style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, rgb(28 25 23) 1px, transparent 0)', backgroundSize: '32px 32px' }}>
      </div>

      <div className="grid lg:grid-cols-12 gap-12 lg:gap-24 items-center relative z-10">
        
        {/* Content Column */}
        <div className="lg:col-span-6 order-2 lg:order-1">
          <Reveal stagger={120}>
            <div className="flex items-center gap-4 mb-8">
              <span className="h-px w-8 bg-teal-900"></span>
              <span className="text-teal-900 font-bold tracking-widest uppercase text-xs">In Memoriam</span>
            </div>

            <h2 className="text-4xl md:text-5xl lg:text-6xl font-light mb-10 tracking-tight text-stone-900 leading-[1.1]">
              Abdul Latif Ayodele
              <span className="block text-xl md:text-2xl text-stone-400 font-serif mt-2">1989 &mdash; 2025</span>
            </h2>

            <div className="space-y-6 text-stone-600 leading-loose text-lg font-light">
              <p>
                In loving memory of our devoted brother and seeker of serenity. From boyhood hustle to spiritual awakening, he forged self-reliance and holistic balance through the trials of life.
              </p>
              <p>
                Championing struggle's dignity, loyal brotherhood, and expansive love, he taught that true health harmonizes body, mind, and soul in devotion to the Divine.
              </p>
            </div>

            <div className="mt-12 pt-12 border-t border-stone-200">
              <p className="font-serif text-2xl text-teal-900 leading-snug">
                "His legacy endures in us. Rest in peace, Latif, your light guides our path."
              </p>
            </div>
          </Reveal>
        </div>

        {/* Image Column - Clean, Rectangular, Dignified */}
        <div className="lg:col-span-6 order-1 lg:order-2 flex justify-center lg:justify-end">
          <Reveal delay={200} className="relative">
            <div className="relative w-full max-w-sm aspect-[4/5] bg-white p-4 shadow-2xl shadow-stone-200">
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
  </>
);


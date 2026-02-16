import { ArrowRight, Heart, Droplets, BookOpen, Wrench, Users, Sprout, UtensilsCrossed, ArrowUpRight } from 'lucide-react';
import { Reveal, Section, Button, StainedGlassOverlay } from './shared';

interface HomePageProps {
  navigateTo: (view: string) => void;
}

const PARTNERS = [
  {
    name: "Islamic Education Trust",
    description: "Decades of service in Islamic education and community development across Northern Nigeria.",
  },
  {
    name: "Baitul Khair",
    description: "Trusted grassroots organisation delivering direct relief and welfare to vulnerable communities.",
  },
  {
    name: "Ebdurahman Foundation",
    description: "Dedicated to empowerment and sustainable development in underserved regions.",
  },
];

const FOCUS_AREAS = [
  {
    title: "Ramadan Feeding Programmes",
    summary: "Providing hot meals and essential food packs to vulnerable families throughout the holy month.",
    icon: UtensilsCrossed,
    active: true,
    view: 'ramadan',
  },
  {
    title: "Water Well Initiatives",
    summary: "Building sustainable water wells to provide clean drinking water to rural communities.",
    icon: Droplets,
    active: false,
    view: null,
  },
  {
    title: "Educational Sponsorships",
    summary: "Funding scholarships and learning resources for students who lack access to quality education.",
    icon: BookOpen,
    active: false,
    view: null,
  },
  {
    title: "Skills and Vocational Training",
    summary: "Equipping young people with practical skills to build dignified, self sufficient livelihoods.",
    icon: Wrench,
    active: false,
    view: null,
  },
  {
    title: "Orphan Empowerment Projects",
    summary: "Holistic support for orphaned children, covering welfare, mentorship, and long term care.",
    icon: Users,
    active: false,
    view: null,
  },
  {
    title: "Long Term Sustainable Development",
    summary: "Strategic investments in community infrastructure that create lasting, generational change.",
    icon: Sprout,
    active: false,
    view: null,
  },
];

export const HomePage = ({ navigateTo }: HomePageProps) => (
  <>
    {/* ============================== */}
    {/* SECTION 1: HERO (Above the Fold) */}
    {/* ============================== */}
    <section className="relative min-h-screen flex items-center pt-32 md:pt-20 overflow-hidden">
      <StainedGlassOverlay />
      <Section className="relative z-10 flex flex-col justify-center h-full">
        <Reveal stagger={150}>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-light tracking-tighter leading-[1.05] text-stone-900 mb-8 max-w-5xl">
            The Latif <span className="font-serif text-teal-800/90">Foundation</span>
          </h1>
          <p className="text-2xl md:text-3xl lg:text-4xl font-light text-stone-600 mb-6 max-w-3xl tracking-tight leading-snug">
            Transforming short term relief into long term dignity.
          </p>
          <div className="flex flex-col md:flex-row gap-8 md:gap-16 md:items-start max-w-3xl border-l border-teal-900/20 pl-8 md:pl-0 md:border-l-0">
            <div className="w-px h-16 bg-gradient-to-b from-teal-900/40 to-transparent mt-2 shrink-0 hidden md:block"></div>
            <p className="text-lg md:text-xl text-stone-500 leading-relaxed font-light">
              Established in honour of our beloved brother, Abdul Lateef.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-6 mt-16 ml-0 md:ml-[17px]">
            <Button variant="primary" onClick={() => navigateTo('ramadan')}>
              Donate Now
            </Button>
            <Button variant="ghost" className="group !px-0 !justify-start hover:bg-transparent" onClick={() => {
              const el = document.getElementById('coalition');
              if(el) el.scrollIntoView({ behavior: 'smooth' });
            }}>
              Learn About Our Coalition <ArrowRight size={16} className="ml-3 transition-transform duration-500 group-hover:translate-x-2 text-teal-900" />
            </Button>
          </div>
        </Reveal>
      </Section>
    </section>

    {/* ============================== */}
    {/* SECTION 2: THE INSPIRATION (Origin Story) */}
    {/* ============================== */}
    <Section id="inspiration" className="bg-white">
      <Reveal className="mb-12">
        <div className="flex items-center gap-4 mb-8">
          <span className="h-px w-8 bg-teal-900"></span>
          <span className="text-teal-900 font-bold tracking-widest uppercase text-xs">The Inspiration</span>
        </div>
      </Reveal>

      <div className="grid md:grid-cols-2 gap-12 lg:gap-20 mb-16 lg:mb-24">
        <Reveal delay={100}>
          <div className="space-y-6 text-stone-600 leading-loose text-lg font-light">
            <p>
              His name reflects one of the Beautiful Names of Allah, Al Latif, The Subtle, The Gentle, The Most Kind, whose care and mercy reach His creation in ways unseen yet deeply felt.
            </p>
            <p>
              Abdul Lateef embodied that quality. He supported people quietly. He gave without seeking recognition. He uplifted others in subtle, dignified ways. Much of his charity was known only to those directly impacted by it.
            </p>
          </div>
        </Reveal>

        <Reveal delay={200}>
          <div className="space-y-6 text-stone-600 leading-loose text-lg font-light">
            <p>
              He deeply understood the importance of sadaqah jariyah, ongoing charity carried out on behalf of those who have passed.
            </p>
            <p>
              From the moment we heard the news of his passing, that became our priority.
            </p>
          </div>
        </Reveal>
      </div>

      {/* Blockquote */}
      <Reveal delay={300}>
        <blockquote className="border-l-4 border-teal-900/30 pl-8 md:pl-12 py-6 my-8">
          <p className="text-2xl md:text-3xl lg:text-4xl font-serif text-teal-900 leading-snug max-w-4xl">
            "When his own time came, we should not focus on tears, but instead do as much good for him as possible."
          </p>
        </blockquote>
      </Reveal>
    </Section>

    {/* ============================== */}
    {/* SECTION 3: THE COALITION MODEL & PARTNERS */}
    {/* ============================== */}
    <Section id="coalition" className="bg-stone-50/50">
      <Reveal className="mb-16" stagger={100}>
        <div className="border-b border-stone-200 pb-8">
          <h2 className="text-4xl md:text-5xl font-light text-stone-900 mb-4 tracking-tight">Our Coalition Model</h2>
        </div>
      </Reveal>

      <Reveal delay={100}>
        <div className="max-w-4xl mb-16 lg:mb-20">
          <p className="text-stone-600 leading-loose text-lg font-light mb-6">
            The Latif Foundation operates as a coalition. We partner with trusted grassroots organisations that have already been serving their communities for years, sometimes decades.
          </p>
          <p className="text-stone-600 leading-loose text-lg font-light mb-6">
            Rather than duplicating their efforts, we strengthen them. We expand their reach. We provide funding, structure, visibility, and long term strategic support.
          </p>
          <p className="text-stone-600 leading-loose text-lg font-light">
            By empowering organisations already embedded within their communities, we maximise impact while maintaining integrity and accountability.
          </p>
        </div>
      </Reveal>

      {/* Partner Showcase */}
      <Reveal delay={200}>
        <div className="mb-8">
          <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-stone-400 block mb-8">Our Partners</span>
        </div>
      </Reveal>

      <div className="grid md:grid-cols-3 gap-8">
        {PARTNERS.map((partner, idx) => (
          <Reveal key={idx} delay={250 + idx * 100}>
            <div className="group block h-full bg-white p-8 transition-all duration-500 ease-out border border-stone-100 hover:border-teal-900/10 hover:shadow-xl hover:shadow-teal-900/5">
              <div className="w-12 h-12 rounded-full flex items-center justify-center mb-8 bg-stone-50 text-teal-900 group-hover:bg-teal-950 group-hover:text-stone-50 transition-colors duration-500">
                <Heart size={20} strokeWidth={1.5} />
              </div>
              <h3 className="text-xl font-serif text-stone-900 mb-4 group-hover:text-teal-800 transition-colors">
                {partner.name}
              </h3>
              <p className="text-stone-500 leading-relaxed text-sm">
                {partner.description}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>

    {/* ============================== */}
    {/* SECTION 4: AREAS OF FOCUS (Interactive Grid) */}
    {/* ============================== */}
    <Section id="focus" className="bg-white">
      <Reveal className="mb-16" stagger={100}>
        <div className="border-b border-stone-200 pb-8">
          <h2 className="text-4xl md:text-5xl font-light text-stone-900 mb-4 tracking-tight">Our Focus</h2>
        </div>
      </Reveal>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {FOCUS_AREAS.map((area, idx) => (
          <Reveal key={idx} delay={idx * 100}>
            <div
              onClick={area.active && area.view ? () => navigateTo(area.view!) : undefined}
              className={`group block h-full bg-stone-50 p-8 transition-all duration-500 ease-out relative overflow-hidden border border-transparent ${
                area.active
                  ? 'hover:shadow-2xl hover:shadow-teal-900/5 cursor-pointer hover:border-teal-900/10 hover:bg-white'
                  : ''
              }`}
            >
              {/* Arrow indicator for clickable cards */}
              {area.active && (
                <div className="absolute top-8 right-8 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <ArrowUpRight size={20} className="text-teal-900" />
                </div>
              )}

              {/* Coming Soon badge for inactive cards */}
              {!area.active && (
                <div className="absolute top-8 right-8">
                  <span className="text-[9px] font-bold tracking-widest uppercase text-stone-500 bg-stone-100 px-2 py-1 rounded-sm">Coming Soon</span>
                </div>
              )}

              <div className={`w-12 h-12 rounded-full flex items-center justify-center mb-8 transition-colors duration-500 ${
                area.active
                  ? 'bg-white text-teal-900 group-hover:bg-teal-950 group-hover:text-stone-50'
                  : 'bg-stone-100 text-stone-400'
              }`}>
                <area.icon size={20} strokeWidth={1.5} />
              </div>

              <h3 className={`text-xl font-serif mb-4 transition-colors ${
                area.active ? 'text-stone-900 group-hover:text-teal-800' : 'text-stone-600'
              }`}>
                {area.title}
              </h3>
              <p className={`leading-relaxed text-sm mb-6 ${area.active ? 'text-stone-500' : 'text-stone-400'}`}>
                {area.summary}
              </p>

              {/* Learn More indicator */}
              {area.active && (
                <div className="flex items-center text-teal-900 font-medium text-xs tracking-widest uppercase opacity-0 group-hover:opacity-100 transition-all transform translate-y-2 group-hover:translate-y-0">
                  Learn More <ArrowRight size={14} className="ml-2" />
                </div>
              )}
            </div>
          </Reveal>
        ))}
      </div>
    </Section>

    {/* ============================== */}
    {/* SECTION 5: THE LEGACY & CLOSING */}
    {/* ============================== */}
    <Section id="legacy" className="bg-stone-50/50 py-32 lg:py-40">
      <Reveal>
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-2xl md:text-3xl lg:text-4xl font-light text-stone-900 leading-snug mb-12 tracking-tight">
            Through this foundation, Abdul Lateef's legacy continues. Quiet kindness, strategic impact, and sustainable charity.
          </p>
          <p className="text-lg md:text-xl font-serif text-stone-500 italic leading-relaxed max-w-2xl mx-auto">
            May Allah accept it from him and from all of us, and make it a source of continuous reward for him in his grave and in the Hereafter.
          </p>
        </div>
      </Reveal>
    </Section>
  </>
);

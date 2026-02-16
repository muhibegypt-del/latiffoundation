import { ArrowRight, Droplets, BookOpen, Wrench, Users, Sprout, UtensilsCrossed, ArrowUpRight } from 'lucide-react';
import { Reveal, Section, Button, StainedGlassOverlay, MoroccanPatternBackground } from './shared';

interface HomePageProps {
  navigateTo: (view: string) => void;
}

const PARTNERS = [
  {
    name: "Baitul Khair",
    description: "Founded by two sisters who began serving from their kitchen. Now operating 10 feeding points across Kano, Kaduna, and Zaria.",
    logo: "/WhatsApp_Image_2026-02-15_at_6.02.21_PM_(1).jpeg",
  },
  {
    name: "Islamic Education Trust",
    description: "Founded in 1969 by Shaykh Ahmed Lemu and Aisha Lemu. Over five decades of promoting Islamic knowledge, training teachers, and supporting vulnerable communities across Nigeria.",
    logo: "/WhatsApp_Image_2026-02-15_at_6.09.35_PM_(1).jpeg",
  },
  {
    name: "Ebdurahman Foundation",
    description: "A skills and learning center in Kano empowering orphans and vulnerable youth through vocational training and enterprise development.",
    logo: "/WhatsApp_Image_2026-02-15_at_6.08.00_PM_(1).jpeg",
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
    active: true,
    view: 'water-well',
  },
  {
    title: "Educational Sponsorships",
    summary: "Funding scholarships and learning resources for students who lack access to quality education.",
    icon: BookOpen,
    active: true,
    view: 'educational-sponsorships',
  },
  {
    title: "Skills and Vocational Training",
    summary: "Equipping young people with practical skills to build dignified, self sufficient livelihoods.",
    icon: Wrench,
    active: true,
    view: 'skills-training',
  },
  {
    title: "Orphan Empowerment Projects",
    summary: "Holistic support for orphaned children, covering welfare, mentorship, and long term care.",
    icon: Users,
    active: true,
    view: 'orphan-empowerment',
  },
  {
    title: "Long Term Sustainable Development",
    summary: "Strategic investments in community infrastructure that create lasting, generational change.",
    icon: Sprout,
    active: true,
    view: 'sustainable-development',
  },
];

export const HomePage = ({ navigateTo }: HomePageProps) => (
  <>
    {/* ============================== */}
    {/* SECTION 1: HERO (Above the Fold) */}
    {/* Pattern is scoped to this section only */}
    {/* ============================== */}
    <section className="relative min-h-screen flex items-center pt-32 md:pt-20 overflow-hidden">
      <MoroccanPatternBackground />
      <StainedGlassOverlay />
      <Section className="relative z-10 flex flex-col justify-center h-full">
        <Reveal stagger={150}>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-light tracking-tighter leading-[1.05] text-stone-900 mb-8 max-w-5xl">
            The Latif <span className="font-serif text-teal-900">Foundation</span>
          </h1>
          <p className="text-2xl md:text-3xl lg:text-4xl font-light text-stone-700 mb-6 max-w-3xl tracking-tight leading-snug">
            Transforming short term relief into long term dignity.
          </p>
          <div className="max-w-3xl">
            <div className="flex items-start gap-4">
              <div className="w-px h-12 bg-teal-900/40 mt-1 shrink-0 hidden md:block" aria-hidden="true"></div>
              <p className="text-lg md:text-xl text-stone-600 leading-relaxed">
                Established in honour of our beloved brother, Abdul Lateef.
              </p>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row gap-6 mt-16">
            <Button variant="primary" onClick={() => navigateTo('ramadan')}>
              Donate Now
            </Button>
            <Button variant="ghost" className="group !px-0 !justify-start hover:!bg-transparent" onClick={() => {
              const el = document.getElementById('coalition');
              if(el) el.scrollIntoView({ behavior: 'smooth' });
            }}>
              Learn About Our Coalition <ArrowRight size={16} className="ml-3 transition-transform duration-500 group-hover:translate-x-2 text-teal-900" aria-hidden="true" />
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
          <span className="h-px w-8 bg-teal-900" aria-hidden="true"></span>
          <h2 className="text-teal-900 font-bold tracking-widest uppercase text-xs">The Inspiration</h2>
        </div>
      </Reveal>

      <div className="grid md:grid-cols-2 gap-12 lg:gap-20 mb-16 lg:mb-24">
        <Reveal delay={100}>
          <div className="space-y-6 text-stone-700 leading-loose text-lg max-w-prose">
            <p>
              His name reflects one of the Beautiful Names of Allah, Al Latif, The Subtle, The Gentle, The Most Kind, whose care and mercy reach His creation in ways unseen yet deeply felt.
            </p>
            <p>
              Abdul Lateef embodied that quality. He supported people quietly. He gave without seeking recognition. He uplifted others in subtle, dignified ways. Much of his charity was known only to those directly impacted by it.
            </p>
          </div>
        </Reveal>

        <Reveal delay={200}>
          <div className="space-y-6 text-stone-700 leading-loose text-lg max-w-prose">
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
        <blockquote className="border-l-4 border-teal-900/40 pl-8 md:pl-12 py-6 my-8">
          <p className="text-2xl md:text-3xl lg:text-4xl font-serif text-teal-900 leading-snug max-w-4xl">
            "When his own time came, we should not focus on tears, but instead do as much good for him as possible."
          </p>
        </blockquote>
      </Reveal>
    </Section>

    {/* ============================== */}
    {/* SECTION 3: THE COALITION MODEL & PARTNERS */}
    {/* ============================== */}
    <Section id="coalition" className="bg-stone-50">
      <Reveal className="mb-16" stagger={100}>
        <div className="border-b border-stone-200 pb-8">
          <h2 className="text-4xl md:text-5xl font-light text-stone-900 mb-4 tracking-tight">Our Coalition Model</h2>
        </div>
      </Reveal>

      <Reveal delay={100}>
        <div className="max-w-4xl mb-16 lg:mb-20">
          <p className="text-stone-700 leading-loose text-lg mb-6">
            The Latif Foundation operates as a coalition. We partner with trusted grassroots organisations that have already been serving their communities for years, sometimes decades.
          </p>
          <p className="text-stone-700 leading-loose text-lg mb-6">
            Rather than duplicating their efforts, we strengthen them. We expand their reach. We provide funding, structure, visibility, and long term strategic support.
          </p>
          <p className="text-stone-700 leading-loose text-lg">
            By empowering organisations already embedded within their communities, we maximise impact while maintaining integrity and accountability.
          </p>
        </div>
      </Reveal>

      {/* Partner Showcase */}
      <Reveal delay={200}>
        <div className="mb-8">
          <h3 className="text-xs font-bold tracking-[0.2em] uppercase text-stone-500 block mb-8">Our Partners</h3>
        </div>
      </Reveal>

      <div className="grid md:grid-cols-3 gap-8 lg:gap-10" role="list" aria-label="Coalition partners">
        {PARTNERS.map((partner, idx) => (
          <Reveal key={idx} delay={250 + idx * 100}>
            <article
              onClick={() => navigateTo(partner.name.toLowerCase().replace(/\s+/g, '-'))}
              className="group cursor-pointer block h-full bg-white p-10 lg:p-12 transition-all duration-500 ease-out border border-stone-200 hover:border-teal-900/30 hover:shadow-2xl hover:shadow-teal-900/10 hover:-translate-y-2 active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-900 focus-visible:ring-offset-2 rounded-sm"
              role="listitem"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  navigateTo(partner.name.toLowerCase().replace(/\s+/g, '-'));
                }
              }}
            >
              <div className="relative mb-10">
                <div className="w-32 h-32 mx-auto flex items-center justify-center transition-all duration-500 group-hover:scale-110" aria-hidden="true">
                  <img src={partner.logo} alt={`${partner.name} logo`} className="w-full h-full object-contain drop-shadow-sm" />
                </div>
                <div className="absolute top-0 right-0 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-2 -translate-y-2 group-hover:translate-x-0 group-hover:translate-y-0" aria-hidden="true">
                  <ArrowUpRight size={22} className="text-teal-900" strokeWidth={1.5} />
                </div>
              </div>
              <div className="text-center">
                <h4 className="text-xl lg:text-2xl font-serif text-stone-900 mb-5 group-hover:text-teal-900 transition-colors leading-tight">
                  {partner.name}
                </h4>
                <p className="text-stone-600 leading-relaxed text-base mb-8">
                  {partner.description}
                </p>
                <div className="inline-flex items-center text-teal-900 font-medium text-xs tracking-wide uppercase opacity-0 group-hover:opacity-100 transition-all transform translate-y-2 group-hover:translate-y-0" aria-hidden="true">
                  Learn More <ArrowRight size={14} className="ml-2" />
                </div>
              </div>
            </article>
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

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8" role="list" aria-label="Areas of focus">
        {FOCUS_AREAS.map((area, idx) => {
          const isClickable = area.active && area.view;
          const CardIcon = area.icon;

          return (
            <Reveal key={idx} delay={idx * 100}>
              <div
                role={isClickable ? "button" : "listitem"}
                tabIndex={isClickable ? 0 : undefined}
                onClick={isClickable ? () => navigateTo(area.view!) : undefined}
                onKeyDown={isClickable ? (e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    navigateTo(area.view!);
                  }
                } : undefined}
                aria-label={isClickable ? `${area.title}. Click to learn more.` : undefined}
                className={`group block h-full bg-stone-50 p-8 lg:p-10 transition-all duration-500 ease-out relative overflow-hidden border border-stone-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-900 focus-visible:ring-offset-2 ${
                  isClickable
                    ? 'hover:shadow-2xl hover:shadow-teal-900/10 hover:-translate-y-1 active:translate-y-0 cursor-pointer hover:border-teal-900/20 hover:bg-white'
                    : ''
                }`}
              >
                {/* Arrow indicator for clickable cards */}
                {isClickable && (
                  <div className="absolute top-8 right-8 opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-all duration-300" aria-hidden="true">
                    <ArrowUpRight size={20} className="text-teal-900" />
                  </div>
                )}

                {/* Coming Soon badge for inactive cards */}
                {!area.active && (
                  <div className="absolute top-8 right-8">
                    <span className="text-[10px] font-bold tracking-widest uppercase text-stone-400 bg-stone-200/80 px-3 py-1.5 rounded-sm">Coming Soon</span>
                  </div>
                )}

                <div className={`w-14 h-14 rounded-full flex items-center justify-center mb-8 transition-all duration-500 ${
                  isClickable
                    ? 'bg-white text-teal-900 group-hover:bg-teal-950 group-hover:text-stone-50 group-hover:scale-110'
                    : 'bg-stone-100 text-stone-400'
                }`} aria-hidden="true">
                  <CardIcon size={22} strokeWidth={1.5} />
                </div>

                <h3 className={`text-xl lg:text-2xl font-serif mb-4 leading-tight transition-colors ${
                  isClickable ? 'text-stone-900 group-hover:text-teal-900' : 'text-stone-700'
                }`}>
                  {area.title}
                </h3>
                <p className={`leading-relaxed text-base mb-6 ${isClickable ? 'text-stone-600' : 'text-stone-500'}`}>
                  {area.summary}
                </p>

                {/* Learn More indicator */}
                {isClickable && (
                  <div className="flex items-center text-teal-900 font-medium text-xs tracking-wide uppercase opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-all transform translate-y-2 group-hover:translate-y-0 group-focus-visible:translate-y-0" aria-hidden="true">
                    Learn More <ArrowRight size={14} className="ml-2" />
                  </div>
                )}
              </div>
            </Reveal>
          );
        })}
      </div>
    </Section>

    {/* ============================== */}
    {/* SECTION 5: THE LEGACY & CLOSING */}
    {/* ============================== */}
    <section id="legacy" className="w-full px-6 md:px-10 lg:px-16 py-32 lg:py-40 bg-stone-50">
      <Reveal>
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-2xl md:text-3xl lg:text-4xl font-light text-stone-900 leading-snug mb-12 tracking-tight">
            Through this foundation, Abdul Lateef's legacy continues. Quiet kindness, strategic impact, and sustainable charity.
          </p>
          <p className="text-lg md:text-xl font-serif text-stone-600 italic leading-relaxed max-w-2xl mx-auto">
            May Allah accept it from him and from all of us, and make it a source of continuous reward for him in his grave and in the Hereafter.
          </p>
        </div>
      </Reveal>
    </section>
  </>
);

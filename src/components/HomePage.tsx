import { Droplets, BookOpen, Wrench, Users, Sprout, ArrowUpRight } from 'lucide-react';
import { Reveal, Section, Button } from './shared';

interface HomePageProps {
  navigateTo: (view: string) => void;
}

const PARTNERS = [
  {
    name: "Islamic Education Trust",
    description: "Founded in 1969 by Shaykh Ahmed Lemu and Aisha Lemu. Over five decades of promoting Islamic knowledge, training teachers, and supporting vulnerable communities across Nigeria.",
    logo: "/WhatsApp_Image_2026-02-15_at_6.09.35_PM_(1).jpeg",
  },
  {
    name: "Baitul Khair",
    description: "Founded by two sisters who began serving from their kitchen. Now operating 10 feeding points across Kano, Kaduna, and Zaria.",
    logo: "/WhatsApp_Image_2026-02-15_at_6.02.21_PM_(1).jpeg",
  },
  {
    name: "Ebdurahman Foundation",
    description: "A skills and learning center in Kano empowering orphans and vulnerable youth through vocational training and enterprise development.",
    logo: "/WhatsApp_Image_2026-02-15_at_6.08.00_PM_(1).jpeg",
  },
];

const FOCUS_AREAS = [
  {
    title: "Water Well Initiatives",
    summary: "Building sustainable water wells to provide clean drinking water to rural communities.",
    icon: Droplets,
  },
  {
    title: "Educational Sponsorships",
    summary: "Funding scholarships and learning resources for students who lack access to quality education.",
    icon: BookOpen,
  },
  {
    title: "Skills and Vocational Training",
    summary: "Equipping young people with practical skills to build dignified, self sufficient livelihoods.",
    icon: Wrench,
  },
  {
    title: "Orphan Empowerment Projects",
    summary: "Holistic support for orphaned children, covering welfare, mentorship, and long term care.",
    icon: Users,
  },
  {
    title: "Long Term Sustainable Development",
    summary: "Strategic investments in community infrastructure that create lasting, generational change.",
    icon: Sprout,
  },
];

// Refined brand mark — slim, classical tree-of-life echoing the foundation logo.
const BrandMark = ({ className = "", size = 40 }: { className?: string; size?: number }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <g stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" fill="none">
      <path d="M32 54V30" strokeWidth="1.25" />
      <path d="M32 30c-6-2-10-7-10-13" strokeWidth="1" />
      <path d="M32 30c6-2 10-7 10-13" strokeWidth="1" />
      <path d="M32 36c-5-1-9-4-10-9" strokeWidth="1" opacity="0.7" />
      <path d="M32 36c5-1 9-4 10-9" strokeWidth="1" opacity="0.7" />
      <path d="M22 17a4 4 0 1 1 0-1" strokeWidth="1" />
      <path d="M42 17a4 4 0 1 0 0-1" strokeWidth="1" />
      <path d="M32 12a4 4 0 1 1 0-1" strokeWidth="1" />
      <path d="M24 54h16" strokeWidth="1.25" />
    </g>
  </svg>
);

export const HomePage = ({ navigateTo }: HomePageProps) => (
  <div className="bg-foundation-light text-foundation-dark font-sans selection:bg-foundation-primary selection:text-white">
    {/* ============================== */}
    {/* SECTION 1: HERO — A dedication page */}
    {/* ============================== */}
    <section className="relative min-h-screen flex items-center justify-center bg-foundation-light overflow-hidden">
      <div className="relative z-10 w-full max-w-2xl mx-auto px-6 md:px-10 py-32 md:py-40 text-center">
        {/* Publisher imprint — foundation name as the smaller frame around the dedication */}
        <div className="flex flex-col items-center gap-3 mb-20 md:mb-24">
          <BrandMark className="text-foundation-primary" size={36} />
          <p className="text-[10px] md:text-[11px] font-semibold tracking-[0.4em] uppercase text-foundation-primary">
            The Latif Foundation
          </p>
        </div>

        {/* Italic small dedication kicker */}
        <p className="font-serif italic text-foundation-muted text-base md:text-lg mb-8">
          In loving memory of
        </p>

        {/* THE NAME — the centerpiece */}
        <h1 className="font-serif text-foundation-dark leading-[1.05] text-[2.75rem] md:text-6xl lg:text-7xl tracking-tight">
          Abdul Lateef
          <span className="block italic font-normal mt-1">Ayodele</span>
        </h1>

        {/* Hairline ornament */}
        <div className="flex items-center justify-center gap-3 mt-12 mb-12" aria-hidden="true">
          <span className="h-px w-16 bg-foundation-primary/40" />
          <span className="w-1 h-1 rotate-45 bg-foundation-primary/60" />
          <span className="h-px w-16 bg-foundation-primary/40" />
        </div>

        {/* Mission line — quiet, single sentence */}
        <p className="font-serif text-foundation-dark text-xl md:text-2xl leading-relaxed font-light max-w-xl mx-auto">
          A coalition for <em className="text-foundation-primary not-italic font-normal">sadaqah jariyah</em> —
          continuing his quiet legacy of kindness through enduring works of charity.
        </p>

        {/* Single restrained CTA — text link, not a button. Memorials don't shout. */}
        <div className="mt-16">
          <button
            onClick={() => {
              const el = document.getElementById('inspiration');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
            className="group inline-flex items-center gap-3 text-foundation-primary text-xs font-semibold tracking-[0.25em] uppercase border-b border-foundation-primary/30 hover:border-foundation-primary pb-1 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foundation-primary focus-visible:ring-offset-4 focus-visible:ring-offset-foundation-light"
          >
            <span>Read his story</span>
            <span className="transition-transform group-hover:translate-x-1" aria-hidden="true">→</span>
          </button>
        </div>
      </div>
    </section>

    {/* ============================== */}
    {/* SECTION 2: THE INSPIRATION (with portrait) */}
    {/* ============================== */}
    <Section id="inspiration" className="bg-white py-section-lg">
      <div className="grid lg:grid-cols-12 gap-16 lg:gap-20 items-start">
        <div className="lg:col-span-5">
          <Reveal direction="right">
            <figure className="relative max-w-[360px] mx-auto lg:mx-0 lg:sticky lg:top-32">
              <div className="absolute -inset-3 border border-foundation-secondary/40 rounded-sm" aria-hidden="true" />
              <div className="relative aspect-[4/5] overflow-hidden rounded-sm bg-foundation-sand">
                <img
                  src="/abdul-lateef.jpg"
                  alt="Portrait of Abdul Lateef Ayodele"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <figcaption className="mt-6 text-center lg:text-left">
                <p className="font-serif text-foundation-dark text-xl">Abdul Lateef Ayodele</p>
                <p className="text-foundation-muted text-[11px] tracking-[0.25em] uppercase mt-2">In Loving Memory</p>
              </figcaption>
            </figure>
          </Reveal>
        </div>

        <div className="lg:col-span-7">
          <Reveal direction="up">
            <div className="flex items-center gap-4 mb-8">
              <span className="h-px w-10 bg-foundation-secondary" aria-hidden="true" />
              <h2 className="text-foundation-secondary font-bold tracking-[0.25em] uppercase text-xs">
                The Inspiration
              </h2>
            </div>

            <h3 className="text-4xl md:text-5xl font-serif text-foundation-dark mb-12 leading-[1.1]">
              A name that means <span className="italic text-foundation-primary">The Gentle</span>.
            </h3>

            <div className="space-y-6 text-foundation-muted leading-loose text-lg">
              <p>
                His name reflects one of the Beautiful Names of Allah — <em>Al Latif</em>, The Subtle, The Gentle,
                The Most Kind — whose care reaches His creation in ways unseen yet deeply felt.
              </p>
              <p>
                Abdul Lateef embodied that quality. He supported people quietly. He gave without seeking recognition.
                He uplifted others in subtle, dignified ways. Much of his charity was known only to those directly impacted by it.
              </p>
              <p>
                He deeply understood the importance of sadaqah jariyah — ongoing charity carried out on behalf of
                those who have passed. From the moment we heard the news of his passing, that became our priority.
              </p>
            </div>

            <blockquote className="mt-12 border-l-2 border-foundation-primary pl-8 py-2">
              <p className="text-2xl md:text-3xl font-serif text-foundation-dark italic leading-snug">
                "When his own time came, we should not focus on tears, but instead do as much good for him as possible."
              </p>
            </blockquote>
          </Reveal>
        </div>
      </div>
    </Section>

    {/* ============================== */}
    {/* SECTION 3: THE COALITION MODEL */}
    {/* ============================== */}
    <Section id="coalition" className="bg-foundation-sand py-section-lg">
      <Reveal className="mb-20" direction="up">
        <div className="flex items-center gap-4 mb-6">
          <span className="h-px w-10 bg-foundation-primary" aria-hidden="true" />
          <h2 className="text-foundation-primary font-bold tracking-[0.25em] uppercase text-xs">Our Model</h2>
        </div>
        <h3 className="text-4xl md:text-5xl lg:text-6xl font-serif text-foundation-dark mb-10 max-w-4xl leading-[1.1]">
          A coalition, not a competitor.
        </h3>
        <div className="grid md:grid-cols-2 gap-12 max-w-5xl">
          <p className="text-foundation-muted leading-relaxed text-lg">
            The Latif Foundation partners with trusted grassroots organisations that have already been serving
            their communities for years — sometimes decades.
          </p>
          <p className="text-foundation-muted leading-relaxed text-lg">
            Rather than duplicating their efforts, we strengthen them. We expand their reach with funding,
            structure, visibility, and long-term strategic support.
          </p>
        </div>
      </Reveal>

      <div className="mb-10">
        <h3 className="text-xs font-bold tracking-[0.25em] uppercase text-foundation-secondary">Our Partners</h3>
      </div>

      <div className="grid md:grid-cols-3 gap-6 items-stretch" role="list">
        {PARTNERS.map((partner, idx) => (
          <Reveal key={idx} delay={idx * 100} direction="up" className="h-full flex">
            <article
              role="listitem"
              onClick={() => navigateTo(partner.name.toLowerCase().replace(/\s+/g, '-'))}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  navigateTo(partner.name.toLowerCase().replace(/\s+/g, '-'));
                }
              }}
              tabIndex={0}
              className="group cursor-pointer flex flex-col w-full bg-white p-10 transition-all duration-500 hover:shadow-lg hover:-translate-y-0.5 rounded-sm border border-stone-200/70 hover:border-foundation-secondary/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foundation-primary"
            >
              <div className="relative mb-8 flex items-start justify-between">
                <div className="w-16 h-16 flex items-center justify-start mix-blend-multiply">
                  <img
                    src={partner.logo}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    className="max-w-full max-h-full object-contain filter grayscale opacity-70 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700"
                  />
                </div>
                <ArrowUpRight
                  size={20}
                  className="text-foundation-primary opacity-0 group-hover:opacity-100 transition-all duration-300 -translate-x-1 group-hover:translate-x-0"
                  strokeWidth={1.25}
                />
              </div>
              <h4 className="text-xl font-serif text-foundation-dark mb-3 group-hover:text-foundation-primary transition-colors">
                {partner.name}
              </h4>
              <p className="text-foundation-muted leading-relaxed text-sm flex-grow">
                {partner.description}
              </p>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>

    {/* ============================== */}
    {/* SECTION 4: AREAS OF FOCUS */}
    {/* ============================== */}
    <Section id="focus" className="bg-white py-section-lg">
      <Reveal className="mb-16" direction="up">
        <div className="flex items-center gap-4 mb-6">
          <span className="h-px w-10 bg-foundation-primary" aria-hidden="true" />
          <h2 className="text-foundation-primary font-bold tracking-[0.25em] uppercase text-xs">Focus Areas</h2>
        </div>
        <h3 className="text-4xl md:text-5xl lg:text-6xl font-serif text-foundation-dark mb-6 max-w-3xl leading-[1.1]">
          Where our work lives.
        </h3>
        <p className="text-foundation-muted text-lg max-w-2xl leading-relaxed">
          Targeted initiatives to build dignified, self-sufficient communities.
        </p>
      </Reveal>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 items-stretch">
        {FOCUS_AREAS.map((area, idx) => {
          const CardIcon = area.icon;
          return (
            <Reveal key={idx} delay={idx * 60} direction="up" className="h-full flex">
              <div className="w-full bg-foundation-light p-10 flex flex-col rounded-sm border border-stone-100 group transition-all duration-500 hover:shadow-md hover:border-foundation-primary/20">
                <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center mb-8 text-foundation-primary shadow-sm border border-stone-100">
                  <CardIcon size={20} strokeWidth={1.5} />
                </div>
                <h4 className="text-xl font-serif mb-3 text-foundation-dark group-hover:text-foundation-primary transition-colors">
                  {area.title}
                </h4>
                <p className="text-foundation-muted leading-relaxed text-sm flex-grow">
                  {area.summary}
                </p>
              </div>
            </Reveal>
          );
        })}
      </div>
    </Section>

    {/* ============================== */}
    {/* SECTION 5: ACTIVE CAMPAIGNS */}
    {/* ============================== */}
    <Section id="fundraisers" className="bg-foundation-sand py-section-lg">
      <Reveal direction="up">
        <div className="flex items-center gap-4 mb-6">
          <span className="h-px w-10 bg-foundation-primary" aria-hidden="true" />
          <h2 className="text-foundation-primary font-bold tracking-[0.25em] uppercase text-xs">Active Campaigns</h2>
        </div>

        <div className="max-w-3xl">
          <h3 className="text-4xl md:text-5xl font-serif text-foundation-dark mb-6 leading-[1.15]">
            Preparing what comes next.
          </h3>
          <p className="text-foundation-muted text-lg leading-relaxed">
            We are between campaigns at the moment, carefully shaping our next round of initiatives in
            collaboration with our partners. Please return soon, or learn more about our ongoing work above.
          </p>
        </div>
      </Reveal>
    </Section>

    {/* ============================== */}
    {/* SECTION 6: THE LEGACY */}
    {/* ============================== */}
    <section className="w-full px-6 md:px-10 py-section-lg bg-foundation-dark text-center relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(163,177,138,0.10),transparent_70%)]" aria-hidden="true" />
      <Reveal direction="up">
        <div className="max-w-4xl mx-auto relative z-10">
          <div className="flex justify-center mb-10">
            <BrandMark className="text-foundation-secondary" size={48} />
          </div>
          <p className="text-2xl md:text-4xl lg:text-5xl font-serif text-white leading-[1.2] mb-12">
            Through this foundation, Abdul Lateef's legacy continues —
            <span className="italic text-foundation-secondary"> quiet kindness, strategic impact, sustainable charity.</span>
          </p>
          <div className="w-16 h-px bg-foundation-secondary/40 mx-auto mb-10" aria-hidden="true" />
          <p className="text-base md:text-lg font-light text-stone-400 italic max-w-2xl mx-auto leading-relaxed">
            May Allah accept it from him and from all of us, and make it a source of continuous reward
            for him in his grave and in the Hereafter.
          </p>
        </div>
      </Reveal>
    </section>
  </div>
);

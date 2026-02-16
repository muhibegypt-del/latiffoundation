import { Section, Reveal } from './shared';

export const EbdurahmanFoundationPage = () => (
  <>
    <section className="relative min-h-[60vh] flex items-center pt-32 md:pt-24 bg-gradient-to-br from-teal-50/30 via-stone-50 to-stone-100">
      <Section className="relative z-10 flex flex-col justify-center h-full">
        <Reveal stagger={150}>
          <div className="flex items-center gap-4 mb-6">
            <span className="h-px w-8 bg-teal-900" aria-hidden="true"></span>
            <span className="text-teal-900 font-bold tracking-widest uppercase text-xs">Coalition Partner</span>
          </div>
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif text-stone-900 mb-8 max-w-4xl leading-tight">
            Ebdurahman Foundation
          </h1>
          <p className="text-xl md:text-2xl lg:text-3xl font-light text-stone-700 mb-6 max-w-3xl leading-relaxed">
            Empowering communities through sustainable development and transformative initiatives.
          </p>
          <div className="max-w-3xl">
            <p className="text-lg md:text-xl text-stone-600 leading-relaxed">
              Dedicated to creating lasting change in underserved regions, the Ebdurahman Foundation focuses on holistic empowerment programs that address immediate needs while building capacity for future self sufficiency.
            </p>
          </div>
        </Reveal>
      </Section>
    </section>

    <Section className="bg-white">
      <Reveal>
        <div className="mb-16">
          <h2 className="text-3xl md:text-4xl font-light text-stone-900 mb-8 tracking-tight">Building Sustainable Futures</h2>
          <div className="max-w-4xl">
            <p className="text-stone-700 leading-loose text-lg mb-6">
              The Ebdurahman Foundation brings a comprehensive approach to community development, combining immediate relief with strategic long term programs that empower individuals and strengthen entire communities.
            </p>
            <p className="text-stone-700 leading-loose text-lg">
              Our partnership enables the expansion of their sustainable development initiatives, reaching more communities and creating more opportunities for those striving toward independence and dignity.
            </p>
          </div>
        </div>
      </Reveal>

      <Reveal delay={200}>
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <div className="group relative overflow-hidden bg-stone-100 aspect-[4/3] flex items-center justify-center border border-stone-200 hover:border-teal-900/20 transition-all duration-300">
            <div className="absolute inset-0 bg-gradient-to-br from-teal-900/5 to-stone-900/5"></div>
            <span className="relative z-10 text-stone-400 font-medium text-sm tracking-widest uppercase">Image Placeholder</span>
          </div>

          <div className="group relative overflow-hidden bg-stone-100 aspect-[4/3] flex items-center justify-center border border-stone-200 hover:border-teal-900/20 transition-all duration-300">
            <div className="absolute inset-0 bg-gradient-to-br from-amber-900/5 to-teal-900/5"></div>
            <span className="relative z-10 text-stone-400 font-medium text-sm tracking-widest uppercase">Image Placeholder</span>
          </div>
        </div>
      </Reveal>
    </Section>

    <Section className="bg-stone-50">
      <Reveal>
        <div className="max-w-3xl mx-auto text-center">
          <blockquote className="text-2xl md:text-3xl font-serif text-teal-900 leading-snug mb-8 italic">
            "Sustainable development is not just about resources, it's about unlocking potential and building capacity."
          </blockquote>
          <p className="text-stone-600 text-lg leading-relaxed">
            Through the Ebdurahman Foundation, we invest in programs that create lasting transformation, ensuring communities have the tools, knowledge, and support to thrive for generations to come.
          </p>
        </div>
      </Reveal>
    </Section>
  </>
);

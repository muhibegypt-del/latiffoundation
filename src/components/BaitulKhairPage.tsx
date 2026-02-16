import { Section, Reveal } from './shared';

export const BaitulKhairPage = () => (
  <>
    <section className="relative min-h-[60vh] flex items-center pt-32 md:pt-24 bg-gradient-to-br from-stone-50 via-amber-50/20 to-stone-100">
      <Section className="relative z-10 flex flex-col justify-center h-full">
        <Reveal stagger={150}>
          <div className="flex items-center gap-4 mb-6">
            <span className="h-px w-8 bg-teal-900" aria-hidden="true"></span>
            <span className="text-teal-900 font-bold tracking-widest uppercase text-xs">Coalition Partner</span>
          </div>
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif text-stone-900 mb-8 max-w-4xl leading-tight">
            Baitul Khair
          </h1>
          <p className="text-xl md:text-2xl lg:text-3xl font-light text-stone-700 mb-6 max-w-3xl leading-relaxed">
            Delivering direct relief and welfare to vulnerable communities with compassion and integrity.
          </p>
          <div className="max-w-3xl">
            <p className="text-lg md:text-xl text-stone-600 leading-relaxed">
              As a trusted grassroots organisation, Baitul Khair has built deep relationships within the communities they serve, ensuring that every contribution reaches those who need it most with dignity and respect.
            </p>
          </div>
        </Reveal>
      </Section>
    </section>

    <Section className="bg-white">
      <Reveal>
        <div className="mb-16">
          <h2 className="text-3xl md:text-4xl font-light text-stone-900 mb-8 tracking-tight">Our Partnership</h2>
          <div className="max-w-4xl">
            <p className="text-stone-700 leading-loose text-lg mb-6">
              Baitul Khair operates at the heart of vulnerable communities, providing immediate relief while building pathways toward long term stability. Their grassroots approach ensures transparency, accountability, and genuine impact.
            </p>
            <p className="text-stone-700 leading-loose text-lg">
              Through our partnership, we amplify their reach, enabling them to serve more families, provide more meals, and create more opportunities for those facing hardship.
            </p>
          </div>
        </div>
      </Reveal>

      <Reveal delay={200}>
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <div className="group relative overflow-hidden bg-stone-100 aspect-[4/3] flex items-center justify-center border border-stone-200 hover:border-teal-900/20 transition-all duration-300">
            <div className="absolute inset-0 bg-gradient-to-br from-amber-900/5 to-stone-900/5"></div>
            <span className="relative z-10 text-stone-400 font-medium text-sm tracking-widest uppercase">Image Placeholder</span>
          </div>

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
            "True welfare is not just about meeting immediate needs, but restoring hope and dignity to those we serve."
          </blockquote>
          <p className="text-stone-600 text-lg leading-relaxed">
            With Baitul Khair, we ensure that relief reaches the most vulnerable with compassion, efficiency, and respect, creating a foundation for sustainable change.
          </p>
        </div>
      </Reveal>
    </Section>
  </>
);

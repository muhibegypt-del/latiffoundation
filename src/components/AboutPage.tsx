import { Reveal, Section, ZelligeSeparator } from './shared';
import { BlurImage } from './BlurImage';

export const AboutPage = () => (
  <div className="min-h-screen pt-32 md:pt-40 pb-24">
    <Section className="bg-white relative">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        <div className="lg:col-span-3">
          <Reveal>
            <h1 className="text-xs font-bold tracking-[0.25em] uppercase text-stone-500 mb-6 flex items-center gap-4">
              Who We Are
              <span className="h-px w-8 bg-stone-300" aria-hidden="true"></span>
            </h1>
          </Reveal>
        </div>
        <div className="lg:col-span-9">
          <Reveal stagger={150}>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-light text-stone-900 mb-12 leading-tight tracking-tight">
              Abdul Lateef taught us the true meaning of sincerity through his daily life.
            </h2>
          </Reveal>
          <Reveal delay={200}>
            <BlurImage
              src="/gemini_generated_image_s4c484s4c484s4c4_(1).png"
              alt="A portrait in memory of Abdul Lateef, whose quiet generosity inspires the foundation's mission"
              className="mb-12 rounded-lg"
              imgClassName="w-full h-auto object-cover"
            />
          </Reveal>
          <Reveal delay={300} stagger={120}>
            <p className="text-stone-700 leading-loose text-lg max-w-4xl mb-8">
              He was a pure hearted soul who loved serving others and believed in the power of lifting people up as he climbed. Although he has passed, a circle of his closest friends led by Shaykh Mustafa Briggs has committed to keeping his values alive.
            </p>
            <p className="text-stone-700 leading-loose text-lg max-w-4xl mb-8">
              We established The Latif Foundation as an ongoing sadaqah jariyah to carry forward the good he intended to do. We focus on impactful interventions in education, healthcare access, and community development across Africa. Our work continues throughout the year with sustainable projects that run during Ramadan, Eid, and beyond.
            </p>
            <p className="text-stone-700 leading-loose text-lg max-w-4xl mb-8">
              We operate as a coalition, partnering with trusted grassroots organisations to ensure your donations reach those in need with complete transparency and minimal overheads. Our approach prioritises the dignity of those we serve by building genuine partnerships. Every project stands as a tribute to the memory of our dearest brother.
            </p>
            <ZelligeSeparator />
          </Reveal>
        </div>
      </div>
    </Section>
  </div>
);
